<script lang="ts">
	import type { PageData } from './$types';
	type Props = {
		data: PageData;
	};
	const { data }: Props = $props();
	const post = $derived(data.post);
</script>

<svelte:head>
	<link rel="stylesheet" href="/css/hljs-gruvbox-dark-pale.css" />
	<meta name="description" content={post.overview} />
	<title>{post.title}</title>
</svelte:head>

<article>
	<h1>{post.title}</h1>
	<div class="author">by {post.author} (<i>on {post.date}</i>)</div>
	<div class="content">
		{@html data.html}
	</div>
</article>

<style>
	h1 {
		margin-top: 0;
		margin-bottom: 0;
	}

	article {
		margin-top: 2rem;
	}

	.content :global {
		h1,
		h2,
		h3,
		h4,
		h5,
		h6 {
			margin-top: 1rem;
			margin-bottom: 0;
		}

		p {
			margin-top: 0.5rem;
			margin-bottom: 0.5rem;
		}

		code {
			border-radius: 0.5rem;
		}
	}

	@media screen and (max-width: 600px) {
		article {
			margin-top: 1rem;
		}
	}
</style>
