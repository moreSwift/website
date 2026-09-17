<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	let posts = $derived(data.posts);
</script>

<svelte:head>
	<title>moreSwift Blog</title>
</svelte:head>

<section id="overview">
	<h2>moreSwift blog</h2>
	<p>
		The moreSwift blog hosts articles from our core contributors about moreSwift's work and adjacent
		topics. We may even host some guest posts eventually!
	</p>
</section>

<section id="posts">
	<div>
		<ul>
			{#each posts as post}
				<li>
					<a href={`/blog/${post.slug}`}><h4 class="post-title">{post.title}</h4></a>
					<p class="post-overview">{post.overview}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	ul {
		list-style: none;
		padding: 0;
	}

	a {
		color: black;
	}

	#overview {
		margin-top: 2rem;
	}

	.post-title {
		margin-bottom: 0;
	}

	.post-overview {
		margin-top: 0.25rem;
	}

	@media screen and (max-width: 600px) {
		#overview {
			margin-top: 1rem;
		}
	}
</style>
