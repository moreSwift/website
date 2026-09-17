import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getPosts } from '$lib/blog';

export const load: PageServerLoad = async () => {
	let posts;
	try {
		posts = await getPosts();
	} catch (exception) {
		error(500, { message: `Failed to render blog post: ${exception}` });
	}

	return {
		posts
	};
};
