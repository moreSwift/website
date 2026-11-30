import { getAllPosts, getAllTags } from '$lib/blog/server';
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

export function GET() {
	const entries = [
		{ path: '/', priority: '1.0' },
		{ path: '/for-companies', priority: '0.9' },
		{ path: '/blog', priority: '0.8' },
		...getAllPosts().map((post) => ({
			path: `/blog/${post.slug}`,
			lastmod: post.updated ?? post.date,
			priority: '0.7'
		})),
		...getAllTags().map((tag) => ({
			path: `/blog/tag/${tag.slug}`,
			priority: '0.5'
		}))
	];

	const urls = entries
		.map(
			(entry) => `<url>
	<loc>${escapeXml(`${site.url}${entry.path}`)}</loc>
	${'lastmod' in entry && entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}
	<priority>${entry.priority}</priority>
</url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'content-type': 'application/xml; charset=utf-8'
		}
	});
}
