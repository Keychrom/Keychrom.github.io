<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { themeState } from '#lib/theme.svelte.ts';

	let { children }: { children: Snippet } = $props();

	onMount(() => {
		themeState.init();
		i18n.init();
	});
</script>

<div class="site-bg" aria-hidden="true">
	<span class="aurora aurora-a"></span>
	<span class="aurora aurora-b"></span>
</div>

<a class="skip-link" href="#main">{i18n.locale === 'ja' ? '本文へスキップ' : 'Skip to content'}</a>

<Header />

<main id="main">
	{@render children()}
</main>

<Footer />
