import { dev } from '$app/environment';
import { getAllPosts, getAllTags, toSummary } from '$lib/blog/server';

export const prerender = true;

export function load() {
	const includeDrafts = dev;
	return {
		posts: getAllPosts({ includeDrafts }).map(toSummary),
		tags: getAllTags({ includeDrafts })
	};
}
