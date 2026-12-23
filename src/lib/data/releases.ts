import raw from './releases.json';

export interface ReleaseSection {
	title: string;
	items: string[];
}

export interface Release {
	version: string;
	released_at: string;
	title: string;
	summary: string;
	sections: ReleaseSection[];
}

export const releases = raw as Release[];
export const latestRelease = releases[0];

export function releaseDate(release: Release, locale: 'ja' | 'en'): string {
	if (!release.released_at) return '';
	const date = new Date(release.released_at);
	if (Number.isNaN(date.getTime())) return release.released_at;
	return new Intl.DateTimeFormat(locale === 'ja' ? 'ja-JP' : 'en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'Asia/Tokyo'
	}).format(date);
}
