import hljs from 'highlight.js';
import { Marked } from 'marked';
import { gfmHeadingId } from 'marked-gfm-heading-id';
import { markedHighlight } from 'marked-highlight';
import { promises } from 'node:fs';
import { join } from 'node:path';
import yaml from 'yaml';

interface Post {
	slug: string;
	author: string;
	date: string;
	title: string;
	overview: string;
	markdown: string;
}

function splitOnce(hay: string, needle: string): string[] | undefined {
	let index = hay.indexOf(needle);
	if (index === -1) {
		return undefined;
	}
	return [hay.slice(0, index), hay.slice(index + needle.length)];
}

async function loadPost(path: string): Promise<Post> {
	let pathParts = path.split('/');
	let slug = pathParts[pathParts.length - 1].split('.')[0];

	let content = await promises.readFile(path, 'utf8');
	let parts = splitOnce(content, '\n---\n');
	if (parts === undefined) {
		throw 'Post must begin with YAML metadata followed by a --- terminator on its own line';
	}

	let yamlMetadata = parts[0];
	let markdown = parts[1];

	let { title, author, date, overview } = yaml.parse(yamlMetadata);
	if (title === undefined || author === undefined || date === undefined || overview === undefined) {
		throw 'Post metadata missing title, author, date or overview';
	}

	if (
		typeof title !== 'string' ||
		typeof author !== 'string' ||
		typeof date !== 'string' ||
		typeof overview !== 'string'
	) {
		throw 'title, author, date and overview metadata fields must be strings';
	}

	return { slug, title, author, date, overview, markdown };
}

export function getPostsDirectory(): string {
	return join(import.meta.dirname, '../content/posts');
}

export async function getPosts(): Promise<Post[]> {
	const postsDirectory = getPostsDirectory();
	const files = await Array.fromAsync(promises.glob(join(postsDirectory, '*.md')));
	let posts = [];
	for (const file of files) {
		posts.push(await loadPost(file));
	}
	return posts;
}

export async function getPost(slug: string): Promise<Post> {
	const postsDirectory = getPostsDirectory();
	const file = join(postsDirectory, `${slug}.md`);
	return await loadPost(file);
}

export async function renderMarkdown(markdown: string): Promise<string> {
	const marked = new Marked(
		markedHighlight({
			emptyLangClass: 'hljs',
			langPrefix: 'hljs language-',
			highlight(code, lang, _info) {
				const language = hljs.getLanguage(lang) ? lang : 'plaintext';
				return hljs.highlight(code, { language }).value;
			}
		}),
		gfmHeadingId()
	);
	return await marked.parse(markdown, { async: true });
}
