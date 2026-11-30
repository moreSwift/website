<script lang="ts">
	import { formatDate, tagLabel, tagUrl } from '$lib/blog/format';
	import { site } from '$lib/site';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const post = $derived(data.post);
	const image = $derived(new URL(post.image, site.url).toString());
</script>

<svelte:head>
	<title>{post.title} — moreSwift</title>
	<meta name="description" content={post.description} />
	<link rel="canonical" href={post.canonical} />
	<meta name="author" content={post.author} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={post.title} />
	<meta property="og:description" content={post.description} />
	<meta property="og:url" content={post.canonical} />
	<meta property="og:image" content={image} />
	<meta property="article:published_time" content={post.date} />
	{#if post.updated}
		<meta property="article:modified_time" content={post.updated} />
	{/if}
	{#each post.tags as tag (tag)}
		<meta property="article:tag" content={tagLabel(tag)} />
	{/each}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={post.title} />
	<meta name="twitter:description" content={post.description} />
	<meta name="twitter:image" content={image} />
</svelte:head>

<section class="border-b border-line bg-paper">
	<div class="mx-auto w-full max-w-[46rem] px-5 py-12 sm:px-8 sm:py-16">
		<a
			href="/blog"
			class="inline-flex items-center gap-2 text-[12px] font-medium text-ink-soft transition-colors hover:text-ink"
		>
			← All posts
		</a>

		<div class="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ink-soft">
			<time datetime={post.date}>{formatDate(post.date)}</time>
			<span class="text-line">·</span>
			<span>{post.readingTime} min read</span>
			<span class="text-line">·</span>
			<span>{post.author}</span>
			{#if post.draft}
				<span
					class="rounded-full border border-brand/25 bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-deep"
				>
					Draft — visible in development only
				</span>
			{/if}
		</div>

		<h1
			class="mt-4 max-w-[24ch] text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[3.2rem]"
		>
			{post.title}
		</h1>
		<p class="prose-lead mt-5 max-w-[44rem]">{post.description}</p>

		{#if post.tags.length > 0}
			<div class="mt-6 flex flex-wrap gap-2">
				{#each post.tags as tag (tag)}
					<a
						href={tagUrl(tag)}
						class="rounded-full border border-line bg-paper-deep/45 px-2.5 py-1 text-[11px] font-medium text-ink-soft transition-colors hover:border-ink/30 hover:bg-paper-deep/70 hover:text-ink"
					>
						{tagLabel(tag)}
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>

<article class="article mx-auto w-full max-w-[46rem] px-5 py-12 sm:px-8 sm:py-16">
	{@html data.html}
</article>

<section class="border-t border-line">
	<div class="mx-auto w-full max-w-[46rem] px-5 py-10 sm:px-8">
		<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
			<div>
				<p class="text-[12px] text-ink-soft">Questions or corrections?</p>
				<a
					href={site.discord}
					class="mt-1 inline-block text-[14px] font-semibold text-ink underline-offset-4 hover:underline"
				>
					Discuss this post on Discord
				</a>
			</div>
			<a
				href="/blog"
				class="text-[13px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
			>
				All posts
			</a>
		</div>

		{#if data.prev || data.next}
			<div
				class={`mt-8 grid gap-4 border-t border-line pt-6 ${data.prev && data.next ? 'sm:grid-cols-2' : ''}`}
			>
				{#if data.prev}
					<a
						href={`/blog/${data.prev.slug}`}
						class="group rounded-md border border-line bg-card p-4 transition-colors hover:border-ink/30"
					>
						<p class="text-[10px] font-medium text-ink-soft">Previous post</p>
						<p class="mt-1 text-[14px] font-semibold leading-snug text-ink group-hover:text-brand">
							{data.prev.title}
						</p>
					</a>
				{/if}
				{#if data.next}
					<a
						href={`/blog/${data.next.slug}`}
						class="group rounded-md border border-line bg-card p-4 text-right transition-colors hover:border-ink/30"
					>
						<p class="text-[10px] font-medium text-ink-soft">Next post</p>
						<p class="mt-1 text-[14px] font-semibold leading-snug text-ink group-hover:text-brand">
							{data.next.title}
						</p>
					</a>
				{/if}
			</div>
		{/if}
	</div>
</section>
