import { browser } from '$app/env';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'knotia-site-theme';
let current = $state<Theme>('dark');

function apply(theme: Theme) {
	if (!browser) return;
	document.documentElement.dataset.theme = theme;
	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f6fc' : '#070a12');
	try {
		localStorage.setItem(STORAGE_KEY, theme);
	} catch {
		/* storage may be unavailable */
	}
}

export const themeState = {
	get theme(): Theme {
		return current;
	},
	init() {
		if (!browser) return;
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved === 'dark' || saved === 'light') {
				current = saved;
			} else {
				current = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
			}
		} catch {
			/* ignore */
		}
		apply(current);
	},
	set(theme: Theme) {
		current = theme;
		apply(theme);
	},
	toggle() {
		this.set(current === 'dark' ? 'light' : 'dark');
	}
};
