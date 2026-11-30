import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';
import {
	getAdjacentPosts,
	getAllPostSlugs,
	getPost,
	renderMarkdown,
	toSummary
} from '$lib/blog/server';

export const prerender = true;

export function entries() {
	return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function load({ params }: { params: { slug: string } }) {
	const post = getPost(params.slug, { includeDrafts: dev });
	if (!post) throw error(404, 'Post not found');

	const html = await renderMarkdown(post.body);
	const adjacent = getAdjacentPosts(params.slug, { includeDrafts: dev });

	return {
		post: toSummary(post),
		html,
		prev: adjacent.prev,
		next: adjacent.next
	};
}
