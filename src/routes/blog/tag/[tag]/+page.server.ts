import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';
import { getAllTags, getTag } from '$lib/blog/server';

export const prerender = true;

export function entries() {
	return getAllTags().map((tag) => ({ tag: tag.slug }));
}

export function load({ params }: { params: { tag: string } }) {
	const tag = getTag(params.tag, { includeDrafts: dev });
	if (!tag) throw error(404, 'Tag not found');

	return {
		tag: { slug: tag.slug, name: tag.name, count: tag.count },
		posts: tag.posts
	};
}
