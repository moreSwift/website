<script lang="ts">
	import type { PostSummary } from '$lib/blog/types';
	import { formatDate, tagLabel, tagUrl } from '$lib/blog/format';

	let { posts }: { posts: PostSummary[] } = $props();
</script>

{#if posts.length === 0}
	<p class="py-10 text-[15px] text-ink-soft">No posts yet.</p>
{:else}
	<div class="border-t border-line">
		{#each posts as post (post.slug)}
			<article class="grid gap-4 border-b border-line py-7 sm:grid-cols-[9rem_1fr] sm:gap-10">
				<div class="text-[12px] leading-relaxed text-ink-soft">
					<time datetime={post.date}>{formatDate(post.date)}</time>
					<br />
					{post.readingTime} min read
					{#if post.draft}
						<span
							class="ml-2 inline-flex rounded-full border border-brand/25 bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-deep"
						>
							Draft
						</span>
					{/if}
				</div>

				<div class="min-w-0">
					<h2
						class="text-[1.55rem] font-display font-medium leading-snug tracking-[-0.02em] text-ink"
					>
						<a
							href={`/blog/${post.slug}`}
							class="underline-offset-4 hover:text-brand hover:underline"
						>
							{post.title}
						</a>
					</h2>
					<p class="mt-2 max-w-[44rem] text-[14px] leading-relaxed text-ink-soft">
						{post.description}
					</p>
					<div class="mt-3 flex flex-wrap gap-2">
						{#each post.tags as tag (tag)}
							<a
								href={tagUrl(tag)}
								class="rounded-full border border-line bg-paper-deep/45 px-2.5 py-1 text-[11px] font-medium text-ink-soft transition-colors hover:border-ink/30 hover:bg-paper-deep/70 hover:text-ink"
							>
								{tagLabel(tag)}
							</a>
						{/each}
					</div>
				</div>
			</article>
		{/each}
	</div>
{/if}
