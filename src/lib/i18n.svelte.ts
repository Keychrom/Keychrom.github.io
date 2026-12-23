import { browser } from '$app/env';

export type Locale = 'ja' | 'en';

const STORAGE_KEY = 'knotia-site-locale';
let current = $state<Locale>('ja');

function apply(locale: Locale) {
	if (!browser) return;
	document.documentElement.lang = locale;
	try {
		localStorage.setItem(STORAGE_KEY, locale);
	} catch {
		/* storage may be unavailable */
	}
}

export const i18n = {
	get locale(): Locale {
		return current;
	},
	init() {
		if (!browser) return;
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved === 'en' || saved === 'ja') current = saved;
		} catch {
			/* ignore */
		}
		document.documentElement.lang = current;
	},
	set(locale: Locale) {
		current = locale;
		apply(locale);
	},
	toggle() {
		this.set(current === 'ja' ? 'en' : 'ja');
	}
};

export type Localized<T = string> = { ja: T; en: T };

export function pick<T>(locale: Locale, value: Localized<T>): T {
	return value[locale];
}
