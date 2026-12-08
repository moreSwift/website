<script lang="ts">
	import Section from '$lib/components/site/Section.svelte';
	import PostList from '$lib/components/blog/PostList.svelte';
	import { site } from '$lib/site';
	import type { PageData } from './$types';
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.tag.name} — moreSwift blog</title>
	<meta name="description" content={`Posts tagged ${data.tag.name} on the moreSwift blog.`} />
	<meta property="og:title" content={`${data.tag.name} — moreSwift blog`} />
	<meta
		property="og:description"
		content={`Posts tagged ${data.tag.name} on the moreSwift blog.`}
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content={`${site.url}/blog/tag/${data.tag.slug}`} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:image" content={`${site.url}/og.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={`${data.tag.name} — moreSwift blog`} />
	<meta
		name="twitter:description"
		content={`Posts tagged ${data.tag.name} on the moreSwift blog.`}
	/>
	<meta name="twitter:image" content={`${site.url}/og.png`} />
</svelte:head>

<section class="border-b border-line bg-paper">
	<div class="shell py-14 sm:py-20">
		<a
			href="/blog"
			class="inline-flex items-center gap-1 text-[12px] font-medium text-ink-soft transition-colors hover:text-ink"
		>
			<ArrowLeft /> All posts
		</a>
		<h1
			class="mt-3 max-w-[24ch] text-[2.6rem] font-semibold leading-[1.01] tracking-[-0.035em] text-ink sm:text-[3.2rem]"
		>
			{data.tag.name}
		</h1>
		<p class="prose-lead mt-5 max-w-[40rem]">
			{data.tag.count}
			{data.tag.count === 1 ? 'post' : 'posts'} tagged {data.tag.name}.
		</p>
	</div>
</section>

<Section>
	<PostList posts={data.posts} />
</Section>
