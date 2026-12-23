<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Icon from '#lib/components/Icon.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
</script>

<svelte:head>
	<title>404 — KNOTIA</title>
</svelte:head>

<section class="error-page">
	<div class="error-card">
		<Logo size={72} />
		<span class="error-code">{page.status}</span>
		<h1>{i18n.locale === 'ja' ? 'ページが見つかりませんでした。' : 'This page could not be found.'}</h1>
		<p>
			{i18n.locale === 'ja'
				? 'URL が変わったか、ページが存在しない可能性があります。'
				: 'The URL may have changed, or the page may not exist.'}
		</p>
		<a class="btn btn-primary" href={resolve('/')}>
			<Icon name="arrow-right" size={16} />
			{i18n.locale === 'ja' ? 'ホームへ戻る' : 'Back to home'}
		</a>
	</div>
</section>

<style>
	.error-page {
		min-height: 64vh;
		display: grid;
		place-items: center;
		padding: 60px 20px;
	}
	.error-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		max-width: 480px;
		padding: 40px 32px;
		border-radius: 24px;
		border: 1px solid var(--border);
		background: var(--bg-elev);
		box-shadow: var(--shadow);
	}
	.error-code {
		margin-top: 16px;
		font-family: var(--font-mono);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--accent-3);
	}
	h1 {
		margin: 10px 0 8px;
		font-size: 1.5rem;
		letter-spacing: -0.03em;
	}
	p {
		margin-bottom: 22px;
		color: var(--muted);
		font-size: 13px;
		line-height: 1.7;
	}
</style>
