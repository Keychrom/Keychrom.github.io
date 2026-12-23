<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { themeState } from '#lib/theme.svelte.ts';
	import { latestRelease } from '#lib/data/releases.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';

	const APP_URL = 'https://knotia.studio-nosa.live';
	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	let open = $state(false);
	let progress = $state(0);

	const nav = $derived([
		{ href: resolve('/'), match: '/', label: i18n.locale === 'ja' ? 'ホーム' : 'Home' },
		{ href: resolve('/features'), match: '/features', label: i18n.locale === 'ja' ? '機能' : 'Features' },
		{ href: resolve('/protocols'), match: '/protocols', label: i18n.locale === 'ja' ? 'プロトコル' : 'Protocols' },
		{ href: resolve('/self-host'), match: '/self-host', label: i18n.locale === 'ja' ? 'セルフホスト' : 'Self-host' },
		{ href: resolve('/updates'), match: '/updates', label: i18n.locale === 'ja' ? '更新履歴' : 'Updates' },
		{ href: resolve('/docs'), match: '/docs', label: i18n.locale === 'ja' ? 'ドキュメント' : 'Docs' }
	]);

	function isActive(match: string) {
		const current = page.url.pathname.replace(/\/+$/, '') || '/';
		const target = match.replace(/\/+$/, '') || '/';
		if (target === '/') return current === '/';
		return current === target || current.startsWith(`${target}/`);
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') open = false;
	}

	onMount(() => {
		const update = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
		};
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		update();
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});
</script>

<svelte:window onkeydown={onKeydown} />

<header class="site-header">
	<div class="header-progress" style={`transform: scaleX(${progress})`} aria-hidden="true"></div>
	<div class="container header-inner">
		<a class="brand" href={resolve('/')} aria-label={i18n.locale === 'ja' ? 'KNOTIA ホーム' : 'KNOTIA home'}>
			<Logo size={34} />
			<span class="brand-text">
				<span class="brand-name">KNOTIA</span>
				<span class="brand-version">v{latestRelease.version}</span>
			</span>
		</a>

		<nav class="desktop-nav" aria-label={i18n.locale === 'ja' ? 'メインナビゲーション' : 'Main navigation'}>
			{#each nav as item (item.match)}
				<a href={item.href} class={isActive(item.match) ? 'active' : undefined} aria-current={isActive(item.match) ? 'page' : undefined}>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="header-actions">
			<button
				class="icon-btn lang-btn"
				type="button"
				onclick={() => i18n.toggle()}
				aria-label={i18n.locale === 'ja' ? 'Switch to English' : '日本語に切り替える'}
				title={i18n.locale === 'ja' ? 'Switch to English' : '日本語に切り替える'}
			>
				<Icon name="globe" size={16} />
				<span>{i18n.locale === 'ja' ? 'EN' : 'JA'}</span>
			</button>
			<button
				class="icon-btn"
				type="button"
				onclick={() => themeState.toggle()}
				aria-label={i18n.locale === 'ja' ? 'テーマを切り替える' : 'Toggle theme'}
				title={i18n.locale === 'ja' ? 'テーマを切り替える' : 'Toggle theme'}
			>
				<Icon name={themeState.theme === 'dark' ? 'sun' : 'moon'} size={17} />
			</button>
			<a
				class="icon-btn github-btn"
				href={GITHUB_URL}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="KNOTIA on GitHub"
				title="GitHub"
			>
				<Icon name="github" size={18} />
			</a>
			<a class="btn btn-primary btn-sm header-cta" href={APP_URL} target="_blank" rel="noopener noreferrer">
				<span>{i18n.locale === 'ja' ? 'KNOTIAを開く' : 'Open KNOTIA'}</span>
				<Icon name="arrow-up-right" size={14} />
			</a>
			<button
				class="icon-btn menu-btn"
				type="button"
				onclick={() => (open = !open)}
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label={open ? (i18n.locale === 'ja' ? 'メニューを閉じる' : 'Close menu') : i18n.locale === 'ja' ? 'メニューを開く' : 'Open menu'}
			>
				<Icon name={open ? 'close' : 'menu'} size={20} />
			</button>
		</div>
	</div>

	{#if open}
		<div class="mobile-layer" role="presentation" onclick={() => (open = false)}></div>
		<div id="mobile-menu" class="mobile-menu" transition:fly={{ y: -10, duration: 180 }}>
			<nav class="mobile-nav" aria-label={i18n.locale === 'ja' ? 'モバイルナビゲーション' : 'Mobile navigation'}>
				{#each nav as item (item.match)}
					<a
						href={item.href}
						class={isActive(item.match) ? 'active' : ''}
						aria-current={isActive(item.match) ? 'page' : undefined}
						onclick={() => (open = false)}
					>
						<span>{item.label}</span>
						<Icon name="arrow-right" size={16} />
					</a>
				{/each}
				<a href={resolve('/about')} class={isActive('/about') ? 'active' : ''} onclick={() => (open = false)}>
					<span>{i18n.locale === 'ja' ? 'KNOTIAについて' : 'About'}</span>
					<Icon name="arrow-right" size={16} />
				</a>
			</nav>
			<div class="mobile-menu-actions">
				<a class="btn btn-primary" href={APP_URL} target="_blank" rel="noopener noreferrer" onclick={() => (open = false)}>
					{i18n.locale === 'ja' ? 'KNOTIAを開く' : 'Open KNOTIA'}
					<Icon name="arrow-up-right" size={15} />
				</a>
				<a class="btn btn-ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" onclick={() => (open = false)}>
					<Icon name="github" size={16} />
					GitHub
				</a>
			</div>
		</div>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 60;
		background: color-mix(in srgb, var(--bg) 95%, transparent);
		backdrop-filter: blur(22px) saturate(150%);
		-webkit-backdrop-filter: blur(18px) saturate(150%);
		border-bottom: 1px solid var(--border-soft);
	}
	.header-progress {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 2px;
		background: linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3));
		transform-origin: 0 50%;
		opacity: 0.85;
		pointer-events: none;
	}
	.header-inner {
		height: 66px;
		display: flex;
		align-items: center;
		gap: 18px;
	}
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		text-decoration: none;
		flex: none;
	}
	.brand-text {
		display: flex;
		align-items: baseline;
		gap: 7px;
	}
	.brand-name {
		font-weight: 850;
		font-size: 18px;
		letter-spacing: 0.1em;
	}
	.brand-version {
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.02em;
		color: var(--accent-3);
		border: 1px solid color-mix(in srgb, var(--accent-3) 28%, transparent);
		background: color-mix(in srgb, var(--accent-3) 9%, transparent);
		padding: 1px 5px;
		border-radius: 999px;
	}
	.desktop-nav {
		display: flex;
		align-items: center;
		gap: 2px;
		margin-left: 10px;
	}
	.desktop-nav a {
		position: relative;
		padding: 8px 11px;
		border-radius: 9px;
		text-decoration: none;
		font-size: 13.5px;
		font-weight: 600;
		color: var(--muted);
		transition:
			color 0.18s ease,
			background 0.18s ease;
		white-space: nowrap;
	}
	.desktop-nav a:hover {
		color: var(--text);
		background: var(--bg-elev);
	}
	.desktop-nav a.active {
		color: var(--text);
	}
	.desktop-nav a.active::after {
		content: '';
		position: absolute;
		left: 11px;
		right: 11px;
		bottom: 2px;
		height: 2px;
		border-radius: 2px;
		background: linear-gradient(90deg, var(--accent), var(--accent-2));
	}
	.header-actions {
		margin-left: auto;
		display: flex;
		align-items: center;
		gap: 7px;
	}
	.icon-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 5px;
		height: 35px;
		min-width: 35px;
		padding: 0 9px;
		border-radius: 10px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--muted);
		text-decoration: none;
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.04em;
		transition:
			color 0.18s ease,
			background 0.18s ease,
			border-color 0.18s ease,
			transform 0.18s ease;
	}
	.icon-btn:hover {
		color: var(--text);
		background: var(--bg-elev);
		border-color: var(--border);
		transform: translateY(-1px);
	}
	.lang-btn {
		padding: 0 10px;
	}
	.btn-sm {
		height: 35px;
		padding: 0 14px;
		font-size: 12.5px;
		border-radius: 10px;
	}
	.header-cta {
		margin-left: 3px;
	}
	.menu-btn {
		display: none;
	}
	.mobile-layer {
		position: fixed;
		inset: 66px 0 0;
		background: rgba(3, 5, 10, 0.55);
		backdrop-filter: blur(4px);
		z-index: 55;
	}
	.mobile-menu {
		position: fixed;
		top: 66px;
		left: 0;
		right: 0;
		z-index: 56;
		padding: 14px 18px 20px;
		background: var(--bg-elev);
		border-bottom: 1px solid var(--border);
		box-shadow: var(--shadow);
		max-height: calc(100dvh - 66px);
		overflow-y: auto;
	}
	.mobile-nav {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.mobile-nav a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 10px;
		border-radius: 11px;
		text-decoration: none;
		font-weight: 650;
		font-size: 15px;
		color: var(--muted);
	}
	.mobile-nav a:hover,
	.mobile-nav a.active {
		color: var(--text);
		background: var(--bg-elev-2);
	}
	.mobile-nav a.active {
		color: var(--accent-2);
	}
	.mobile-menu-actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 9px;
		margin-top: 14px;
		padding-top: 14px;
		border-top: 1px solid var(--border);
	}
	@media (max-width: 1040px) {
		.desktop-nav a {
			padding: 8px 8px;
			font-size: 13px;
		}
		.brand-version {
			display: none;
		}
	}
	@media (max-width: 900px) {
		.desktop-nav,
		.header-cta {
			display: none;
		}
		.menu-btn {
			display: inline-flex;
		}
	}
	@media (max-width: 520px) {
		.header-inner {
			height: 60px;
			gap: 8px;
		}
		.site-header .mobile-layer {
			inset: 60px 0 0;
		}
		.mobile-menu {
			top: 60px;
			max-height: calc(100dvh - 60px);
		}
		.github-btn {
			display: none;
		}
		.brand-name {
			font-size: 16.5px;
		}
	}
</style>
