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
			title: 'Rewrites add permanent overhead',
			body: "Multiple teams, multiple bug backlogs, multiple design systems. The costs don't end when you launch a rewrite."
		},
		{
			title: 'Rewrites drift apart',
			body: 'As your app grows, your rewrites drift apart, and take more effort to reconcile.'
		},
		{
			title: 'Web wrappers are a compromise your users can feel',
			body: 'Long start times and increased latency lose users to native competitors.'
		}
	];

	const engagements = [
		{
			name: 'Paid assessment',
			price: 'from $2,000',
			meta: 'Fixed fee · 5 working days',
			description:
				'We produce a written assessment of what a Windows and/or Linux port of your app would involve.',
			includes: [
				'Codebase and dependency review',
				'Phased plan with risks and effort',
				'Fixed-scope quote for the port',
				'Proof of concept of one screen'
			],
			cta: 'Request an assessment',
			featured: false
		},
		{
			name: 'Port engagement',
			price: 'from $15,000',
			meta: 'Fixed scope · 4–8 weeks',
			description:
				'We port your app for you, or with you. You get native Windows and/or Linux builds from your existing SwiftUI app, with platform-specific view implementations where required.',
			includes: [
				'Unified cross-platform codebase',
				'Native installers (.msi, .rpm, AppImage)',
				'CI and release workflows',
				'Handover and documentation'
			],
			cta: 'Scope a port',
			featured: true
		},
		{
			name: 'Support retainer',
			price: 'from $750/mo',
			meta: 'Monthly · cancel anytime',
			description:
				'Keep a direct line to the people who maintain our cross-platform development tools. For teams shipping on moreSwift.',
			includes: [
				'Guaranteed response times',
				'Priority fixes and regressions',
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
				"Fund a missing feature you need. The feature gets open sourced, so you don't pay for its maintenance, and everyone benefits.",
			includes: [
				'Scoped and quoted up front',
				'You set the acceptance criteria',
				'Priority delivery',
				'Credit in the release notes (optional)'
			],
			cta: 'Fund a feature',
			featured: false
		}
	];

	const steps = [
		{
			number: '01',
			title: '20-minute intro call',
			body: 'We learn about your app, where you want it to run, and what’s blocking you. You come away knowing what moreSwift can provide.'
		},
		{
			number: '02',
			title: 'Paid assessment',
			body: 'One week. We read your code, port one screen to demonstrate viability, and give you a plan with a fixed price. The assessment carries no obligations on your side.'
		},
		{
			number: '03',
			title: 'The port',
			body: "4+ weeks, with weekly demos. We start by porting the UI and then fill in system integrations or missing Apple frameworks once you're happy."
		},
		{
			number: '04',
			title: 'Handover',
			body: 'We set up CI, docs, and a handover session with your team. A retainer is optional.'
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
			q: 'Are moreSwift ports rewrites?',
			a: 'No. We update your existing SwiftUI codebase to use SwiftCrossUI. Your developers get to keep using the API they love, with minimal platform-specific code. Pro tools usually keep the editor or canvas native and share the rest between platforms.'
		},
		{
			q: 'What happens if moreSwift disappears?',
			a: 'SwiftCrossUI is MIT licensed and Swift Bundler is Apache 2.0. The complete source is public, so anyone can fork and maintain it. We can also provide support agreements to ensure ongoing support after a port.'
		},
		{
			q: 'Can we use this commercially?',
			a: 'Yes. Our projects all use FOSS licenses. If you need a support SLA, we provide retainers.'
		},
		{
			q: 'What about accessibility, signing and auto-updates?',
			a: 'Signing and native installer generation are handled by Swift Bundler. Accessibility and a few platform-specific behaviours still have gaps in SwiftCrossUI. Gaps can be funded as a sponsored feature if they block you.'
		},
		{
			q: 'What does the paid assessment include?',
			a: 'We read your codebase, and mock up one screen in SwiftCrossUI as a proof of concept. You get a written plan, and a fixed quote for the port.'
		},
		{
			q: 'Does moreSwift work with agencies?',
			a: 'Yes. If your client needs a Windows, Linux or Android build, we can work as your subcontractor. You handle Apple platforms using SwiftCrossUI and we do the rest. Contact us for an SLA to get guaranteed response times.'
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
				moreSwift builds open-source tooling that brings your Apple-first Swift apps to Windows and
				Linux. We can do the port for you, or with you. Ported apps preserve native behavior on
				Apple platforms.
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
					href={site.calendar}
					target="_blank"
					rel="noreferrer"
					variant="outline"
					size="lg"
					class="h-11 gap-2 rounded-md border-line bg-transparent px-5 text-[13px] font-semibold text-ink shadow-none hover:bg-paper-deep"
				>
					Book a 20-minute intro
					<ArrowUpRight class="size-3.5" weight="bold" aria-hidden="true" />
				</Button>
			</div>

			<p class="mt-4 text-[13px] leading-relaxed text-ink-soft">
				<a
					href="#how"
					class="inline-flex items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
				>
					See how a port works
					<ArrowRight class="size-3.5" weight="bold" aria-hidden="true" />
				</a>
			</p>

			<p
				class="mt-6 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] leading-relaxed text-ink-soft"
			>
				<span class="inline-flex items-center gap-1.5"> Used in production by Video Village</span>
				<span class="">·</span>
				<span>MIT &amp; Apache 2.0</span>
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
					class="grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm"
				>
					<ArrowRight class="size-5 rotate-90" weight="bold" aria-hidden="true" />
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
				SwiftCrossUI's MusicPlayerExample. One Swift codebase. AppKit on macOS, WinUI 3 on Windows.
			</p>
		</div>
	</div>
</section>

<!-- Why -->
<Section id="why">
	<SectionHeading
		title="The second codebase"
		titleAccent="is the expensive one."
		lead="Maintaining multiple native rewrites permanently increases overheads. Web wrappers hurt customer satisfaction."
	/>

	<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
		{#each problems as problem (problem.title)}
			<div class="frame flex h-full flex-col p-6 sm:p-7">
				<h3 class="text-[1.3rem] font-display font-medium leading-snug text-ink">
					{problem.title}
				</h3>
				<p class="mt-3 text-[13.5px] leading-relaxed text-ink-soft">{problem.body}</p>
			</div>
		{/each}
	</div>
</Section>

<!-- Proof -->
<Section id="proof" tone="muted">
	<div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
		<div>
			<SectionHeading title="Trusted in" titleAccent="production." />

			<div class="mt-8 grid grid-cols-3 gap-6 border-t border-brand/20 pt-6">
				<div>
					<p class="font-display text-[2rem] leading-none text-brand">1,800+</p>
					<p class="mt-1.5 text-[10.5px] text-ink-soft">GitHub stars</p>
				</div>
				<div>
					<p class="font-display text-[2rem] leading-none text-brand">26</p>
					<p class="mt-1.5 text-[10.5px] text-ink-soft">Contributors</p>
				</div>
				<div>
					<p class="font-display text-[2rem] leading-none text-brand">7</p>
					<p class="mt-1.5 text-[10.5px] text-ink-soft">Platforms</p>
				</div>
			</div>

			<div class="mt-8 border-t border-brand/20 pt-6">
				<p class="text-[14px] leading-relaxed text-ink-soft">Want this for your app?</p>
				<div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
					<Button
						href={mailto}
						class="h-11 w-full justify-center gap-2 rounded-md bg-ink px-5 text-[13px] font-semibold text-paper hover:bg-ink/90 sm:w-fit"
					>
						Start with a one-page outline
						<ArrowRight class="size-4" weight="bold" aria-hidden="true" />
					</Button>
					<a
						href={site.calendar}
						target="_blank"
						rel="noreferrer"
						class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
					>
						or book a 20-minute intro
						<ArrowUpRight class="size-3.5" weight="bold" aria-hidden="true" />
					</a>
				</div>
			</div>
		</div>

		<div class="frame border-brand/20 bg-card p-6 sm:p-7">
			<p class="text-[11px] font-medium text-brand">Case study</p>
			<h3 class="mt-3 text-[1.35rem] font-display font-medium text-ink">Video Village Plugins</h3>
			<p class="mt-2 text-[13px] leading-relaxed text-ink-soft">
				Video Village Plugins is Video Village’s native desktop app for installing their visual
				effects plugins. We ported their Mac version to Linux, and are in the process of replacing
				their Electron-based Windows app with that port.
			</p>

			<dl
				class="mt-5 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2.5 border-t border-brand/20 pt-4 text-[12px]"
			>
				<div class="contents">
					<dt class="text-ink-soft">Platforms</dt>
					<dd class="text-ink">Linux & Windows</dd>
				</div>
				<div class="contents">
					<dt class="text-ink-soft">UI</dt>
					<dd class="text-ink">SwiftCrossUI (Gtk 3 / WinUI 3)</dd>
				</div>
				<div class="contents">
					<dt class="text-ink-soft">Distribution</dt>
					<dd class="text-ink">Swift Bundler</dd>
				</div>
				<div class="contents">
					<dt class="text-ink-soft">Status</dt>
					<dd class="text-ink">Linux shipped, Windows in progress</dd>
				</div>
			</dl>
		</div>
	</div>
</Section>

<!-- Platform support -->
<Section id="platform-support">
	<div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
		<div>
			<SectionHeading
				title="Platform support"
				lead="macOS and Linux support is in production. Windows is early production."
			/>
			<p class="mt-3 max-w-[36rem] text-[14px] leading-relaxed text-ink-soft">
				For desktop-first apps, we’ll tell you exactly which parts SwiftCrossUI and Swift Bundler
				cover, which parts need separate native implementations, and which parts can be funded as
				sponsored features.
			</p>
			<p class="mt-4 max-w-[36rem] text-[14px] leading-relaxed text-ink-soft">
				<span class="font-semibold text-ink">
					If you need to port from iOS to Android, we’re not the right fit yet. But we're always
					happy to make things happen given enough time.
				</span>
			</p>
		</div>

		<div class="overflow-hidden rounded-md border border-line bg-card">
			{#each platforms as platform (platform.name)}
				<div
					class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2 border-b border-line px-3.5 py-2 last:border-b-0 sm:grid-cols-3 sm:gap-3"
				>
					<span class="text-[12.5px] font-semibold text-ink">{platform.name}</span>
					<span class="text-[11px] text-ink-soft">{platform.backend}</span>
					<span
						class={cn(
							'inline-flex w-fit items-center gap-1.5 justify-self-start rounded-sm border px-1.5 py-0.5 text-[10px]',
							platform.status === 'Production'
								? 'border-green-700/20 bg-green-50 text-green-800'
								: platform.status === 'Early production'
									? 'border-yellow-700/25 bg-yellow-50 text-yellow-800'
									: 'border-line bg-paper-deep/60 text-ink-soft'
						)}
					>
						<span
							class={cn(
								'size-1.5 rounded-full',
								platform.status === 'Production'
									? 'bg-green-600'
									: platform.status === 'Early production'
										? 'bg-yellow-500'
										: 'bg-ink-soft/50'
							)}
						></span>
						{platform.status}
					</span>
				</div>
			{/each}
		</div>
	</div>
</Section>

<!-- How it works -->
<Section id="how" tone="muted">
	<SectionHeading
		title="Our porting process"
		lead="We are transparent throughout the porting process. You're in control the whole time."
	/>

	<div
		class="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-4"
	>
		{#each steps as step (step.number)}
			<div class="flex flex-col bg-card p-6">
				<span class="text-[11px] font-semibold text-brand">{step.number}</span>
				<h3 class="mt-3 text-[1.15rem] font-display font-medium leading-snug text-ink">
					{step.title}
				</h3>
				<p class="mt-2 text-[13px] leading-relaxed text-ink-soft">{step.body}</p>
			</div>
		{/each}
	</div>
</Section>

<!-- Engagements -->
<Section id="engagements">
	<SectionHeading
		title="Ways to work"
		titleAccent="together."
		lead="Fixed scope and price agreed in writing before any work starts."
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
						<p class="mt-1.5 text-[10.5px] text-ink-soft">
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
		Prices are in USD and exclude applicable taxes. Larger scopes and multi-year support agreements
		are available on request.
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
<Section id="contact">
	<div class="frame hard-shadow mx-auto max-w-[52rem] bg-card p-7 sm:p-10">
		<h2
			class="text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[2.6rem]"
		>
			Tell us what you’re shipping.
		</h2>
		<p class="mt-4 max-w-[38rem] text-[15px] leading-relaxed text-ink-soft">
			Send a short note with what the app does, where it runs today, where you want it to run, and
			your rough timeline. You’ll get a reply from Rohan within two business days.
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
			<Button
				href={site.calendar}
				target="_blank"
				rel="noreferrer"
				variant="outline"
				size="lg"
				class="h-11 gap-2 rounded-md border-line bg-transparent px-5 text-[13px] font-semibold text-ink shadow-none hover:bg-paper-deep"
			>
				Book a 20-minute intro
				<ArrowUpRight class="size-3.5" weight="bold" aria-hidden="true" />
			</Button>
		</div>
		<p class="mt-3 text-[12.5px] leading-relaxed text-ink-soft">
			Based in Brisbane, Australia · AEST (UTC+10) · We work with teams worldwide.
		</p>
	</div>
</Section>
