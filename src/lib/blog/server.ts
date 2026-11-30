import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import { createHighlighter, type Highlighter } from 'shiki';
import { site } from '$lib/site';
import { tagSlug, tagLabel } from './format';
import type { Post, PostSummary, Tag, TagWithPosts } from './types';

const rawPosts = import.meta.glob('/src/content/blog/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
}) as Record<string, string>;

const SHIKI_LANGS = [
	'swift',
	'bash',
	'shell',
	'toml',
	'json',
	'diff',
	'javascript',
	'typescript',
	'html',
	'css',
	'markdown',
	'yaml',
	'powershell'
] as const;

function slugFromPath(file: string): string {
	const base = file.split('/').pop()?.replace(/\.md$/, '') ?? file;
	return base.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

function dateString(value: unknown, file: string): string {
	if (value instanceof Date && !Number.isNaN(value.getTime())) {
		return value.toISOString().slice(0, 10);
	}
	if (typeof value === 'string' && value.trim()) {
		const parsed = new Date(value);
		if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
	}
	throw new Error(`Missing or invalid date in ${file}`);
}

function normalizeTags(value: unknown): string[] {
	const values = Array.isArray(value) ? value : typeof value === 'string' ? value.split(',') : [];
	return [...new Set(values.map((tag) => tagSlug(String(tag))).filter(Boolean))];
}

function estimateReadingTime(markdown: string): number {
	const words = markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/[#>*_`~-]/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 220));
}

function parsePost(file: string, raw: string): Post {
	const { data, content } = matter(raw);
	const slug = slugFromPath(file);
	const title = String(data.title ?? '').trim();
	const description = String(data.description ?? '').trim();

	if (!title) throw new Error(`Missing title in ${file}`);
	if (!description) throw new Error(`Missing description in ${file}`);

	return {
		slug,
		title,
		description,
		date: dateString(data.date, file),
		updated: data.updated ? dateString(data.updated, file) : undefined,
		tags: normalizeTags(data.tags),
		author: String(data.author ?? 'Rohan van Klinken'),
		draft: data.draft === true || String(data.draft).toLowerCase() === 'true',
		image: String(data.image ?? '/og.png'),
		canonical: String(data.canonical ?? `${site.url}/blog/${slug}`),
		readingTime: estimateReadingTime(content),
		body: content
	};
}

const posts = Object.entries(rawPosts).map(([file, raw]) => parsePost(file, raw));

function sortPosts(items: Post[]): Post[] {
	return [...items].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getAllPosts({ includeDrafts = false }: { includeDrafts?: boolean } = {}): Post[] {
	return sortPosts(posts.filter((post) => includeDrafts || !post.draft));
}

export function getAllPostSlugs(): string[] {
	return getAllPosts().map((post) => post.slug);
}

export function getPost(
	slug: string,
	{ includeDrafts = false }: { includeDrafts?: boolean } = {}
): Post | null {
	const post = posts.find((candidate) => candidate.slug === slug) ?? null;
	if (!post) return null;
	if (post.draft && !includeDrafts) return null;
	return post;
}

export function toSummary(post: Post): PostSummary {
	const { body: _body, ...summary } = post;
	return summary;
}

export function getAllTags({ includeDrafts = false }: { includeDrafts?: boolean } = {}): Tag[] {
	const counts = new Map<string, number>();
	for (const post of getAllPosts({ includeDrafts })) {
		for (const tag of post.tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}

	return [...counts.entries()]
		.map(([slug, count]) => ({ slug, name: tagLabel(slug), count }))
		.sort((a, b) => a.name.localeCompare(b.name));
}

export function getTag(
	slug: string,
	{ includeDrafts = false }: { includeDrafts?: boolean } = {}
): TagWithPosts | null {
	const tagPosts = getAllPosts({ includeDrafts }).filter((post) => post.tags.includes(slug));
	if (tagPosts.length === 0) return null;
	return {
		slug,
		name: tagLabel(slug),
		count: tagPosts.length,
		posts: tagPosts.map(toSummary)
	};
}

export function getAdjacentPosts(
	slug: string,
	{ includeDrafts = false }: { includeDrafts?: boolean } = {}
): { prev: PostSummary | null; next: PostSummary | null } {
	const sorted = getAllPosts({ includeDrafts });
	const index = sorted.findIndex((post) => post.slug === slug);
	if (index === -1) return { prev: null, next: null };
	return {
		prev: sorted[index + 1] ? toSummary(sorted[index + 1]) : null,
		next: sorted[index - 1] ? toSummary(sorted[index - 1]) : null
	};
}

type MarkdownItInstance = InstanceType<typeof MarkdownIt>;

let highlighterPromise: Promise<Highlighter> | null = null;
let markdownPromise: Promise<MarkdownItInstance> | null = null;

async function getMarkdownRenderer(): Promise<MarkdownItInstance> {
	if (!markdownPromise) {
		markdownPromise = (async () => {
			highlighterPromise ??= createHighlighter({
				themes: ['github-dark'],
				langs: [...SHIKI_LANGS]
			});
			const highlighter = await highlighterPromise;
			const md = new MarkdownIt({
				html: true,
				linkify: true,
				typographer: true
			});

			md.options.highlight = (code, lang) => {
				const requested = (lang || 'text').split(/\s+/)[0];
				const language = highlighter.getLoadedLanguages().includes(requested) ? requested : 'text';
				try {
					return highlighter.codeToHtml(code, {
						lang: language as never,
						theme: 'github-dark'
					});
				} catch {
					return '';
				}
			};

			const defaultLinkOpen =
				md.renderer.rules.link_open ??
				((tokens: any, idx: number, options: any, _env: any, self: any) =>
					self.renderToken(tokens, idx, options));

			md.renderer.rules.link_open = (tokens: any, idx: number, options: any) => {
				const href = tokens[idx].attrGet('href') ?? '';
				if (/^https?:\/\//i.test(href)) {
					tokens[idx].attrSet('target', '_blank');
					tokens[idx].attrSet('rel', 'noreferrer');
				}
				return defaultLinkOpen(tokens, idx, options, {}, md.renderer);
			};

			md.renderer.rules.table_open = (tokens: any, idx: number, options: any) =>
				`<div class="table-scroll">${md.renderer.renderToken(tokens, idx, options)}`;
			md.renderer.rules.table_close = (tokens: any, idx: number, options: any) =>
				`${md.renderer.renderToken(tokens, idx, options)}</div>`;

			return md;
		})();
	}
	return markdownPromise;
}

export async function renderMarkdown(markdown: string): Promise<string> {
	const md = await getMarkdownRenderer();
	// The page renders the title separately; drop a leading H1 from the body.
	const body = markdown.replace(/^\s*#\s+.*(?:\r?\n)+/, '');
	return md.render(body);
}
