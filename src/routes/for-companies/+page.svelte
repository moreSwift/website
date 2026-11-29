<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import Section from '$lib/components/site/Section.svelte';
	import SectionHeading from '$lib/components/site/SectionHeading.svelte';
	import AppleLogo from 'phosphor-svelte/lib/AppleLogo';
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	import Check from 'phosphor-svelte/lib/Check';
	import WindowsLogo from 'phosphor-svelte/lib/WindowsLogo';
	import { site } from '$lib/site';
	import { cn } from '$lib/utils.js';

	const mailto = `mailto:${site.contact}?subject=${encodeURIComponent('Cross-platform port enquiry')}`;

	const problems = [
		{
			number: '01',
			title: 'A second UI codebase costs more than it looks',
			body: 'Two teams, two bug backlogs, two design systems, and every feature built twice. The cost isn’t the first port — it’s every release after it.'
		},
		{
			number: '02',
			title: 'A web wrapper is a compromise your users can feel',
			body: 'Latency, text editing, colour, menus, file dialogs, plugin and host integration. For pro tools, “good enough” is usually the thing customers switch away from.'
		},
		{
			number: '03',
			title: 'You don’t need to rewrite to add a platform',
			body: 'Start with one self-contained area, or a new platform build. Keep native components wherever they matter. Nothing already shipped has to be thrown away.'
		}
	];

	const engagements = [
		{
			name: 'Port assessment',
			price: 'from $2,000',
			meta: 'Fixed fee · 5 working days',
			description:
				'A written, no-obligation assessment of what a Windows and/or Linux build of your app would actually take.',
			includes: [
				'Codebase and dependency review',
				'Platform and feature gap analysis',
				'Phased plan with risks and effort',
				'Fixed-scope quote for the port',
				'Optional proof of concept of one screen'
			],
			cta: 'Request an assessment',
			featured: false
		},
		{
			name: 'Port engagement',
			price: 'from $15,000',
			meta: 'Fixed scope · 4–8 weeks',
			description:
				'We do the port with you or for you: native Windows and Linux builds from your existing SwiftUI-style code, with native punch-throughs where needed.',
			includes: [
				'One UI codebase, native widgets',
				'Signed installers (.msi, .deb, .rpm, AppImage)',
				'CI, packaging and release setup',
				'Native components for the hard parts',
				'Handover, documentation and pairing'
			],
			cta: 'Scope a port',
			featured: true
		},
		{
			name: 'Support retainer',
			price: 'from $750/mo',
			meta: 'Monthly · cancel anytime',
			description:
				'Keep a direct line to the people who maintain the framework and the bundler. For teams shipping on moreSwift.',
			includes: [
				'Guaranteed response times',
				'Priority fixes and regressions',
				'Monthly roadmap and release call',
				'Compatibility and upgrade guidance',
				'Invoiceable, with a named contact'
			],
			cta: 'Discuss a retainer',
			featured: false
		},
		{
			name: 'Sponsored feature',
			price: 'from $2,000',
			meta: 'Per feature · stays open source',
			description:
				'Need a missing feature before you can adopt? Fund it. It lands in the open source, and everyone benefits.',
			includes: [
				'Scoped and quoted up front',
				'You set the acceptance criteria',
				'Priority delivery',
				'Credit in the release notes (optional)',
				'No proprietary fork'
			],
			cta: 'Fund a feature',
			featured: false
		}
	];

	const steps = [
		{
			number: '01',
			title: 'A 20-minute call',
			body: 'What you ship, where it runs today, where you want it to run, and what’s blocking you. No deck, no pressure.'
		},
		{
			number: '02',
			title: 'A paid assessment',
			body: 'One week. We read the code, test the gaps, and give you a plan with a fixed price. You keep the document either way.'
		},
		{
			number: '03',
			title: 'The port',
			body: 'Four to eight weeks, fixed scope, weekly demos. We start with the smallest thing that proves the approach on your app.'
		},
		{
			number: '04',
			title: 'Handover',
			body: 'Signed builds, CI, docs, and a pairing session with your team. A retainer is optional, not a lock-in.'
		}
	];

	const platforms = [
		{ name: 'macOS', backend: 'AppKit', status: 'Production' },
		{ name: 'Linux', backend: 'GTK 4', status: 'Production' },
		{ name: 'Windows', backend: 'WinUI 3', status: 'Early production' },
		{ name: 'iOS', backend: 'UIKit', status: 'Active development' },
		{ name: 'Android', backend: 'Android Views', status: 'Active development' }
	];

	const faqs = [
		{
			q: 'Do we have to rewrite our app?',
			a: 'No. The usual starting point is one self-contained area — settings, onboarding, licensing, account management — or a new platform build. You can keep native AppKit, WinUI, UIKit or Compose components wherever the design or performance demands it, and host SwiftCrossUI views inside an existing app (or the other way around).'
		},
		{
			q: 'What if our app uses a lot of custom AppKit or UIKit views?',
			a: 'That is the normal case. SwiftCrossUI can host native views, and you can host SwiftCrossUI views inside an existing app. We map which screens are worth sharing and which should stay native. Pro tools usually keep the editor or canvas native and share the shell.'
		},
		{
			q: 'What happens if moreSwift disappears?',
			a: 'SwiftCrossUI is MIT licensed and Swift Bundler is Apache 2.0. The complete source is public, so you can fork and maintain it without our permission. We can also put a support and handover agreement in place before the port starts, so continuity is a contract term rather than a hope.'
		},
		{
			q: 'Can we use this commercially?',
			a: 'Yes. There are no royalties, seat fees or attribution requirements beyond the standard licence terms. You can ship closed-source commercial apps. If you need a support SLA, a security questionnaire answered, or an invoice, that is what the retainer is for.'
		},
		{
			q: 'What about accessibility, signing and auto-updates?',
			a: 'Signing, notarisation and native installer generation are handled by Swift Bundler. Accessibility and a few platform-specific behaviours still have gaps on some backends. Those gaps are known, documented, and can be funded as a sponsored feature if they block you. We would rather show you the matrix than oversell it.'
		},
		{
			q: 'What does the paid assessment include?',
			a: 'One week, fixed fee. We review the codebase and dependencies, test the platform gaps, and give you a written plan with a fixed quote for the port. You keep the document whether or not you proceed. Assessments usually start within two weeks.'
		},
		{
			q: 'What if we only need one screen?',
			a: 'That is the usual starting point. Port one self-contained area — settings, onboarding, licensing — and keep the rest native. You can measure the result before committing to more.'
		},
		{
			q: 'Do you work with agencies?',
			a: 'Yes. If a client asks you for a Windows, Linux or Android build and you would rather not staff it, we can work as your subcontractor. You keep the client and the margin; we do the port and stay in the background.'
		}
	];

	const subject = encodeURIComponent('Cross-platform port enquiry');
</script>

<svelte:head>
	<title>For companies — moreSwift</title>
	<meta
		name="description"
		content="Add native Windows and Linux builds to your Mac app without a rewrite. Port assessments, fixed-scope ports and support from the team behind SwiftCrossUI and Swift Bundler."
	/>
	<meta property="og:title" content="For companies — moreSwift" />
	<meta
		property="og:description"
		content="Add native Windows and Linux builds to your Mac app without a rewrite. Port assessments, fixed-scope ports and support from the team behind SwiftCrossUI and Swift Bundler."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://moreswift.dev/for-companies" />
	<meta property="og:image" content="https://moreswift.dev/og.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<!-- Hero -->
<section class="border-b border-line bg-paper">
	<div
		class="shell grid grid-cols-1 gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20"
	>
		<div class="min-w-0">
			<h1
				class="text-[2.6rem] font-semibold leading-[1.01] tracking-[-0.035em] text-ink sm:text-[3.4rem] xl:text-[3.9rem]"
			>
				Add Windows<br />and Linux<br />to your Mac app.<br />
				<span class="italic text-brand">Without a rewrite.</span>
			</h1>

			<p class="prose-lead mt-6 max-w-[34rem]">
				moreSwift builds the open-source tooling that takes an Apple-first Swift codebase to Windows
				and Linux — native widgets, native installers, one UI codebase. We can do the port with you, or
				for you.
			</p>

			<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
				<Button
					href={mailto}
					size="lg"
					class="h-11 gap-2 rounded-md bg-ink px-5 text-[13px] font-semibold text-paper hover:bg-ink/90"
				>
					Email about a port
					<ArrowRight class="size-4" weight="bold" aria-hidden="true" />
				</Button>
				<Button
					href="#how"
					variant="outline"
					size="lg"
					class="h-11 gap-2 rounded-md border-line bg-transparent px-5 text-[13px] font-semibold text-ink shadow-none hover:bg-paper-deep"
				>
					See how a port works
				</Button>
			</div>

			<p class="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-relaxed text-ink-soft">
				<span class="inline-flex items-center gap-1.5">
					<Check class="size-3.5 text-brand" weight="bold" aria-hidden="true" />
					Used in production by Video Village
				</span>
				<span class="text-line">·</span>
				<span>MIT &amp; Apache 2.0</span>
				<span class="text-line">·</span>
				<span>1,800+ GitHub stars</span>
			</p>
		</div>

		<!-- Same app, two native toolkits -->
		<div class="relative mx-auto w-full max-w-[34rem]">
			<div class="relative">
				<img
					src="/images/showcase/musicplayer-macos-window.webp"
					alt="MusicPlayerExample running natively on macOS with AppKit"
					width="1400"
					height="800"
					class="aspect-[7/4] w-full rounded-lg border border-ink/10 object-cover"
					loading="eager"
					fetchpriority="high"
				/>
				<span
					class="absolute bottom-3 right-3 grid size-12 place-items-center rounded-full border border-line bg-white text-ink shadow-md"
					aria-hidden="true"
				>
					<AppleLogo class="size-6" weight="fill" />
				</span>
			</div>

			<div class="relative z-10 -my-4 flex justify-center">
				<span
					class="grid size-10 place-items-center rounded-full border border-line bg-white text-ink shadow-sm"
				>
					<ArrowRight class="size-4 rotate-90" weight="bold" aria-hidden="true" />
				</span>
			</div>

			<div class="relative">
				<img
					src="/images/showcase/musicplayer-windows-window.webp"
					alt="The same MusicPlayerExample running natively on Windows with WinUI 3"
					width="1400"
					height="800"
					class="aspect-[7/4] w-full rounded-lg border border-ink/10 object-cover"
					loading="eager"
				/>
				<span
					class="absolute bottom-3 right-3 grid size-12 place-items-center rounded-full border border-line bg-white text-ink shadow-md"
					aria-hidden="true"
				>
					<WindowsLogo class="size-6" weight="fill" />
				</span>
			</div>

			<p class="mt-4 text-center text-[12px] leading-relaxed text-ink-soft">
				One Swift codebase. AppKit on macOS, WinUI 3 on Windows.
			</p>
		</div>
	</div>
</section>

<!-- Why -->
<Section id="why">
	<SectionHeading
		title="The second codebase"
		titleAccent="is the expensive one."
		lead="A second codebase isn’t a one-off port cost. It’s a permanent tax on every release — and the reason the Windows build always trails."
	/>

	<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
		{#each problems as problem (problem.number)}
			<div class="frame flex h-full flex-col p-6 sm:p-7">
				<span class="font-mono text-[11px] tracking-[0.06em] text-brand">{problem.number}</span>
				<h3 class="mt-4 text-[1.3rem] font-display font-medium leading-snug text-ink">
					{problem.title}
				</h3>
				<p class="mt-3 text-[13.5px] leading-relaxed text-ink-soft">{problem.body}</p>
			</div>
		{/each}
	</div>
</Section>

<!-- Proof -->
<section id="proof" class="border-b border-line bg-paper-deep/45">
	<div class="shell py-14 sm:py-20">
		<div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
			<div>
				<h2
					class="max-w-[22ch] text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[2.7rem]"
				>
					Trusted in
					<span class="italic text-brand">production.</span>
				</h2>
				<p class="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-ink-soft">
					Video Village makes film-emulation and post-production tools for filmmakers. Their plugin
					manager ships on Linux as a SwiftCrossUI app, bundled by Swift Bundler. The Windows
					consolidation is in progress.
				</p>

				<div class="mt-8 grid grid-cols-3 gap-6 border-t border-brand/20 pt-6">
					<div>
						<p class="font-display text-[2rem] leading-none text-brand">1,800+</p>
						<p class="mt-1.5 font-mono text-[9px] tracking-[0.06em] text-ink-soft">GitHub stars</p>
					</div>
					<div>
						<p class="font-display text-[2rem] leading-none text-brand">26</p>
						<p class="mt-1.5 font-mono text-[9px] tracking-[0.06em] text-ink-soft">Contributors</p>
					</div>
					<div>
						<p class="font-display text-[2rem] leading-none text-brand">7</p>
						<p class="mt-1.5 font-mono text-[9px] tracking-[0.06em] text-ink-soft">Platforms</p>
					</div>
				</div>
			</div>

			<div class="frame border-brand/20 bg-card p-6 sm:p-7">
				<p class="font-mono text-[10px] tracking-[0.06em] text-brand">Case note · 001</p>
				<h3 class="mt-3 text-[1.35rem] font-display font-medium text-ink">
					Video Village — plugin manager
				</h3>
				<p class="mt-2 text-[13px] leading-relaxed text-ink-soft">
					A native desktop app for installing, licensing and managing a suite of film-emulation plugins.
					The Linux build was delivered with SwiftCrossUI and Swift Bundler; the Windows and Linux
					codebases are being consolidated.
				</p>

				<dl class="mt-5 space-y-2.5 border-t border-brand/20 pt-4 font-mono text-[11.5px]">
					<div class="flex justify-between gap-4">
						<dt class="text-ink-soft">Platform</dt>
						<dd class="text-right text-ink">Linux → Windows</dd>
					</div>
					<div class="flex justify-between gap-4">
						<dt class="text-ink-soft">UI</dt>
						<dd class="text-right text-ink">SwiftCrossUI · GTK 4 / WinUI 3</dd>
					</div>
					<div class="flex justify-between gap-4">
						<dt class="text-ink-soft">Distribution</dt>
						<dd class="text-right text-ink">Swift Bundler · signed installers</dd>
					</div>
					<div class="flex justify-between gap-4">
						<dt class="text-ink-soft">Status</dt>
						<dd class="text-right text-brand">Linux shipped · Windows in progress</dd>
					</div>
				</dl>

				<p class="mt-5 text-[12px] leading-relaxed text-ink-soft/80">
					Want to talk to them? We can ask whether they are open to a reference call once we are
					talking seriously.
				</p>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col gap-4 border-t border-brand/20 pt-6 sm:flex-row sm:items-center sm:justify-between"
		>
			<p class="text-[14px] leading-relaxed text-ink-soft">Want this for your app?</p>
			<Button
				href={mailto}
				class="h-10 w-fit gap-2 rounded-md bg-ink px-4 text-[13px] font-semibold text-paper hover:bg-ink/90"
			>
				Start with a one-page outline
				<ArrowRight class="size-4" weight="bold" aria-hidden="true" />
			</Button>
		</div>
	</div>
</section>

<!-- Platform support -->
<section class="border-b border-line bg-paper">
	<div class="shell py-10 sm:py-12">
		<div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
			<div>
				<h2
					class="max-w-[22ch] text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[2.5rem]"
				>
					Platform support
				</h2>
				<p class="mt-4 max-w-[36rem] text-[15px] leading-relaxed text-ink-soft">
					macOS and Linux are in production. Windows is early production. Mobile is still
					catching up.
				</p>
				<p class="mt-3 max-w-[36rem] text-[14px] leading-relaxed text-ink-soft">
					<span class="font-semibold text-ink">
						If you need iOS and Android at parity today, we’re not the right fit yet.
					</span>
				</p>
				<p class="mt-3 max-w-[36rem] text-[14px] leading-relaxed text-ink-soft">
					For desktop-first apps, we’ll tell you exactly which parts are covered, which need a
					native punch-through, and which can be funded as a sponsored feature — before you
					commit, not after.
				</p>
			</div>

			<div class="overflow-hidden rounded-md border border-line bg-card">
				{#each platforms as platform (platform.name)}
					<div
						class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2 border-b border-line px-3.5 py-2 last:border-b-0 sm:grid-cols-3 sm:gap-3"
					>
						<span class="text-[12.5px] font-semibold text-ink">{platform.name}</span>
						<span class="font-mono text-[10.5px] text-ink-soft">{platform.backend}</span>
						<span
							class={cn(
								'inline-flex w-fit items-center gap-1.5 justify-self-start rounded-sm border px-1.5 py-0.5 font-mono text-[9.5px]',
								platform.status === 'Production'
									? 'border-brand/25 bg-brand-soft text-brand-deep'
									: 'border-line bg-paper-deep/60 text-ink-soft'
							)}
						>
							<span
								class={cn(
									'size-1.5 rounded-full',
									platform.status === 'Production' ? 'bg-brand' : 'bg-ink-soft/50'
								)}
							></span>
							{platform.status}
						</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- How it works -->
<Section id="how" tone="muted">
	<SectionHeading
		title="How a port"
		titleAccent="runs."
		lead="No big-bang rewrite. We prove the approach on your app first, then widen it."
	/>

	<div class="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-4">
		{#each steps as step (step.number)}
			<div class="flex flex-col bg-card p-6">
				<span class="font-mono text-[11px] tracking-[0.06em] text-brand">{step.number}</span>
				<h3 class="mt-3 text-[1.15rem] font-display font-medium leading-snug text-ink">
					{step.title}
				</h3>
				<p class="mt-2 text-[13px] leading-relaxed text-ink-soft">{step.body}</p>
			</div>
		{/each}
	</div>

	<div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
		<div>
			<p class="font-mono text-[10px] font-medium tracking-[0.04em] text-brand">Incremental by design</p>
			<h3 class="mt-3 text-[1.5rem] font-display font-medium leading-snug text-ink">
				Start with one screen. Keep the rest native.
			</h3>
			<p class="mt-3 text-[14px] leading-relaxed text-ink-soft">
				SwiftCrossUI is designed to live inside an existing app. Port the settings screen, the welcome
				flow or the licensing pane first. Keep AppKit, WinUI, UIKit or Compose for the views that need
				them, and share the rest. You can measure the result before committing to more.
			</p>
		</div>

		<div>
			<p class="font-mono text-[10px] font-medium tracking-[0.04em] text-brand">What you get at the end</p>
			<ul class="mt-3 space-y-2.5">
				{#each ['Signed, installable builds for each target platform', 'A CI pipeline that produces them on every release', 'One UI codebase, with native punch-throughs documented', 'A handover session and a written integration guide', 'An optional support retainer with a named contact'] as item (item)}
					<li class="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink-soft">
						<Check class="mt-0.5 size-4 shrink-0 text-brand" weight="bold" aria-hidden="true" />
						{item}
					</li>
				{/each}
			</ul>
		</div>
	</div>
</Section>

<!-- Engagements -->
<Section id="engagements">
	<SectionHeading
		title="Ways to work"
		titleAccent="together."
		lead="Most teams start with an assessment, then a port. Fixed scope and price agreed in writing before any work starts; retainers and sponsored features are there once you’re shipping."
	/>

	<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
		{#each engagements as engagement (engagement.name)}
			<div
				class={cn(
					'frame flex h-full flex-col p-6 sm:p-7',
					engagement.featured && 'border-ink/30 bg-card hard-shadow'
				)}
			>
				<div class="flex items-start justify-between gap-4">
					<div>
						<h3 class="text-[1.45rem] font-display font-medium leading-tight text-ink">
							{engagement.name}
						</h3>
						<p class="mt-1.5 font-mono text-[10px] tracking-[0.06em] text-ink-soft">
							{engagement.meta}
						</p>
					</div>
					<p class="shrink-0 text-right text-[15px] font-semibold text-brand">{engagement.price}</p>
				</div>

				<p class="mt-4 text-[13.5px] leading-relaxed text-ink-soft">{engagement.description}</p>

				<ul class="mt-5 space-y-2 border-t border-line pt-4">
					{#each engagement.includes as item (item)}
						<li class="flex items-start gap-2 text-[12.5px] leading-snug text-ink-soft">
							<Check class="mt-0.5 size-3.5 shrink-0 text-brand" weight="bold" aria-hidden="true" />
							{item}
						</li>
					{/each}
				</ul>

				<a
					href={`mailto:${site.contact}?subject=${encodeURIComponent(engagement.name + ' enquiry')}`}
					class="mt-auto inline-flex items-center gap-2 pt-6 text-[14px] font-bold text-ink underline-offset-4 hover:text-brand hover:underline"
				>
					{engagement.cta}
					<ArrowRight class="size-4" weight="bold" aria-hidden="true" />
				</a>
			</div>
		{/each}
	</div>

	<p class="mt-6 text-[12.5px] leading-relaxed text-ink-soft">
		Prices are in USD and exclude applicable taxes. Larger scopes, source-available licensing and
		multi-year support agreements are available on request.
	</p>
</Section>

<!-- FAQ -->
<Section id="faq" tone="muted">
	<SectionHeading title="Common" titleAccent="questions." />

	<div class="mt-8 border-t border-line">
		{#each faqs as faq (faq.q)}
			<details class="group border-b border-line">
				<summary
					class="flex cursor-pointer list-none items-center justify-between gap-6 py-4.5 text-[15px] font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden"
				>
					<span>{faq.q}</span>
					<span
						class="grid size-6 shrink-0 place-items-center rounded-md border border-line text-ink-soft transition-transform group-open:rotate-45"
						aria-hidden="true"
					>
						<span class="relative block size-3">
							<span class="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current"></span>
							<span class="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current"></span>
						</span>
					</span>
				</summary>
				<p class="max-w-[46rem] pb-5 pr-10 text-[13.5px] leading-relaxed text-ink-soft">
					{faq.a}
				</p>
			</details>
		{/each}
	</div>
</Section>

<!-- Contact -->
<section class="border-b border-line bg-paper-deep/45">
	<div class="shell py-14 sm:py-20">
		<div class="frame hard-shadow mx-auto max-w-[52rem] bg-card p-7 sm:p-10">
			<h2
				class="text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[2.6rem]"
			>
				Tell us what you’re shipping.
			</h2>
			<p class="mt-4 max-w-[38rem] text-[15px] leading-relaxed text-ink-soft">
				Send a short note with what the app does, where it runs today, where you want it to run, and
				your rough timeline. You’ll get a reply from Rohan within two business days — even if the
				answer is “not yet”.
			</p>

			<div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
				<Button
					href={`mailto:${site.contact}?subject=${subject}`}
					size="lg"
					class="h-11 gap-2 rounded-md bg-ink px-5 text-[13px] font-semibold text-paper hover:bg-ink/90"
				>
					{site.contact}
					<ArrowUpRight class="size-4" weight="bold" aria-hidden="true" />
				</Button>
				<p class="text-[12.5px] leading-relaxed text-ink-soft">
					Based in Brisbane, Australia · AEST (UTC+10) · We work with teams worldwide.
				</p>
			</div>

			<p class="mt-6 border-t border-line pt-4 text-[12.5px] leading-relaxed text-ink-soft">
				Agency? We subcontract platform ports — you keep the client and the margin.
			</p>
		</div>
	</div>
</section>
