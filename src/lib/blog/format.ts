const TAG_LABELS: Record<string, string> = {
	'swift-bundler': 'Swift Bundler',
	swiftcrossui: 'SwiftCrossUI',
	moreswift: 'moreSwift',
	release: 'Release',
	engineering: 'Engineering',
	company: 'Company',
	tutorial: 'Tutorial'
};

export function tagSlug(value: string): string {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function tagLabel(slug: string): string {
	if (TAG_LABELS[slug]) return TAG_LABELS[slug];
	return slug
		.split('-')
		.filter(Boolean)
		.map((word) => word[0].toUpperCase() + word.slice(1))
		.join(' ');
}

export function tagUrl(slug: string): string {
	return `/blog/tag/${slug}`;
}

export function formatDate(date: string): string {
	return new Intl.DateTimeFormat('en-AU', {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	}).format(new Date(`${date}T00:00:00`));
}

export function formatDateLong(date: string): string {
	return new Intl.DateTimeFormat('en-AU', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(new Date(`${date}T00:00:00`));
}
