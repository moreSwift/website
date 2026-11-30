import { getAllPosts } from '$lib/blog/server';
import { tagLabel } from '$lib/blog/format';
import { site } from '$lib/site';

export const prerender = true;

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function pubDate(date: string): string {
	return new Date(`${date}T09:00:00Z`).toUTCString();
}

export function GET() {
	const posts = getAllPosts();
	const items = posts
		.map((post) => {
			const url = `${site.url}/blog/${post.slug}`;
			const categories = post.tags
				.map((tag) => `<category>${escapeXml(tagLabel(tag))}</category>`)
				.join('');
			return `<item>
	<title>${escapeXml(post.title)}</title>
	<link>${escapeXml(url)}</link>
	<guid isPermaLink="true">${escapeXml(url)}</guid>
	<pubDate>${pubDate(post.date)}</pubDate>
	<description>${escapeXml(post.description)}</description>
	${categories}
</item>`;
		})
		.join('\n');

	const lastBuildDate = posts[0] ? pubDate(posts[0].date) : new Date().toUTCString();

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
	<title>moreSwift blog</title>
	<link>${site.url}/blog</link>
	<description>${escapeXml(site.description)}</description>
	<language>en-au</language>
	<lastBuildDate>${lastBuildDate}</lastBuildDate>
	<atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

	return new Response(xml, {
		headers: {
			'content-type': 'application/rss+xml; charset=utf-8',
		'content-disposition': 'inline'
		}
	});
}
