import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getPost, renderMarkdown } from '$lib/blog';

export const load: PageServerLoad = async ({ params }) => {
	let post;
	let html;
	try {
		post = await getPost(params.slug);
		html = await renderMarkdown(post.markdown);
	} catch (exception) {
		error(500, { message: `Failed to render blog post: ${exception}` });
	}

	return { post, html };
};
