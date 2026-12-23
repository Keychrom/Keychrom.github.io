import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Keychrom.github.io is served from the domain root. Set BASE_PATH (for
// example /knotia-site) if you ever deploy this site as a project page.
const base = (process.env.BASE_PATH ?? '') as '' | `/${string}`;

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html',
				precompress: false,
				strict: true
			}),
			paths: {
				base,
				relative: false
			},
			prerender: {
				entries: ['*']
			}
		})
	],
	server: {
		port: 4321,
		strictPort: true
	}
});
