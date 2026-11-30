export type Post = {
	slug: string;
	title: string;
	description: string;
	date: string;
	updated?: string;
	tags: string[];
	author: string;
	draft: boolean;
	image: string;
	canonical: string;
	readingTime: number;
	body: string;
};

export type PostSummary = Omit<Post, 'body'>;

export type Tag = {
	slug: string;
	name: string;
	count: number;
};

export type TagWithPosts = Tag & {
	posts: PostSummary[];
};
