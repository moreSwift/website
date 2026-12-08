<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import SiteHeader from '$lib/components/site/SiteHeader.svelte';
	import SiteFooter from '$lib/components/site/SiteFooter.svelte';
	import { site } from '$lib/site';

	let { children } = $props();

	// Blog pages set their own per-post metadata. The landing-page metadata must not
	// also be emitted there, otherwise crawlers see duplicate Open Graph tags.
	const isBlog = $derived(page.url.pathname === '/blog' || page.url.pathname.startsWith('/blog/'));
</script>

<svelte:head>
	<link rel="alternate" type="application/rss+xml" title="moreSwift blog" href="/blog/rss.xml" />
	{#if !isBlog}
		<title>moreSwift — Native Swift apps, everywhere</title>
		<meta name="description" content={site.description} />
		<meta property="og:title" content="moreSwift — Native Swift apps, everywhere" />
		<meta property="og:description" content={site.description} />
		<meta property="og:type" content="website" />
		<meta property="og:url" content="https://moreswift.dev/" />
		<meta property="og:site_name" content="moreSwift" />
		<meta property="og:image" content="https://moreswift.dev/og.png" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content="moreSwift — Native Swift apps, everywhere" />
		<meta name="twitter:description" content={site.description} />
		<meta name="twitter:image" content="https://moreswift.dev/og.png" />
	{/if}
</svelte:head>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
>
	Skip to content
</a>

<div id="top"></div>
<SiteHeader />
<main id="main">
	{@render children()}
</main>
<SiteFooter />
