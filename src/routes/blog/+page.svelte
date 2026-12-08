<script lang="ts">
	import { onDestroy } from 'svelte';
	import Section from '$lib/components/site/Section.svelte';
	import PostList from '$lib/components/blog/PostList.svelte';
	import { tagUrl } from '$lib/blog/format';
	import { site } from '$lib/site';
	import Check from 'phosphor-svelte/lib/Check';
	import Copy from 'phosphor-svelte/lib/Copy';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let copied = $state(false);
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	onDestroy(() => clearTimeout(resetTimer));

	async function copyFeedUrl() {
		const url = new URL('/blog/rss.xml', window.location.origin).href;
		let copiedOk = false;

		try {
			await navigator.clipboard.writeText(url);
			copiedOk = true;
		} catch {
			const textarea = document.createElement('textarea');
			textarea.value = url;
			textarea.style.position = 'fixed';
			textarea.style.opacity = '0';
			document.body.appendChild(textarea);
			textarea.select();
			try {
				copiedOk = document.execCommand('copy');
			} finally {
				textarea.remove();
			}
		}

		if (!copiedOk) {
			window.prompt('Copy this feed URL', url);
			return;
		}

		copied = true;
		clearTimeout(resetTimer);
		resetTimer = setTimeout(() => (copied = false), 2000);
	}
</script>

<svelte:head>
	<title>Blog — moreSwift</title>
	<meta
		name="description"
		content="Releases, engineering notes, and the occasional look behind the tools."
	/>
	<meta property="og:title" content="Blog — moreSwift" />
	<meta
		property="og:description"
		content="Releases, engineering notes, and the occasional look behind the tools at moreSwift."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://moreswift.dev/blog" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:image" content={`${site.url}/og.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Blog — moreSwift" />
	<meta
		name="twitter:description"
		content="Releases, engineering notes, and the occasional look behind the tools at moreSwift."
	/>
	<meta name="twitter:image" content={`${site.url}/og.png`} />
</svelte:head>

<section class="border-b border-line bg-paper">
	<div class="shell py-14 sm:py-20">
		<div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
			<div>
				<h1
					class="max-w-[24ch] text-[2.6rem] font-semibold leading-[1.01] tracking-[-0.035em] text-ink sm:text-[3.2rem]"
				>
					The moreSwift blog.
				</h1>
				<p class="prose-lead mt-5 max-w-[40rem]">
					This is where we publish engineering notes, release posts, and anything else moreSwift.
				</p>
			</div>

			<button
				type="button"
				data-copy-feed
				onclick={copyFeedUrl}
				class="inline-flex w-fit items-center gap-2 rounded-md border border-line bg-paper-deep/45 px-3 py-2 text-[12px] font-semibold text-ink-soft transition-colors hover:border-ink/30 hover:bg-paper-deep/70 hover:text-ink"
			>
				{#if copied}
					<Check class="size-3.5 text-brand" weight="bold" aria-hidden="true" />
					<span aria-live="polite">Copied</span>
				{:else}
					<Copy class="size-3.5" aria-hidden="true" />
					<span aria-live="polite">Copy feed URL</span>
				{/if}
			</button>
		</div>

		<div class="mt-8 flex flex-wrap items-center gap-2">
			<a
				href="/blog"
				class="rounded-full border border-ink/20 bg-ink px-3 py-1.5 text-[12px] font-medium text-paper"
			>
				All posts
			</a>
			{#each data.tags as tag (tag.slug)}
				<a
					href={tagUrl(tag.slug)}
					class="rounded-full border border-line bg-paper-deep/45 px-3 py-1.5 text-[12px] font-medium text-ink-soft transition-colors hover:border-ink/30 hover:bg-paper-deep/70 hover:text-ink"
				>
					{tag.name}
					<span class="ml-1 text-[11px] text-ink-soft/70">{tag.count}</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<Section>
	<PostList posts={data.posts} />
</Section>
