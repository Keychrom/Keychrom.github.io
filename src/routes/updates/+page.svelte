<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions.ts';
	import { releases, latestRelease, releaseDate } from '#lib/data/releases.ts';
	import Icon from '#lib/components/Icon.svelte';

	const APP_URL = 'https://knotia.studio-nosa.live';
	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					eyebrow: 'UPDATES',
					titleTop: '進化の記録を、',
					titleBottom: 'すべて公開する。',
					lead: 'KNOTIA のすべてのリリースノート。新しい機能、修正、仕様変更をバージョンごとに確認できます。',
					latest: '最新リリース',
					count: (n: number) => `${n} 件のリリース`,
					searchPlaceholder: 'バージョン・キーワードで検索…',
					searchLabel: 'リリースを検索',
					showDetails: '詳細を見る',
					hideDetails: '閉じる',
					empty: '一致するリリースがありません。',
					note: 'リリースノートは現在日本語のみ提供しています。',
					appButton: 'アプリで更新履歴を見る',
					githubButton: 'GitHub でリリースを見る',
					allReleases: 'すべてのリリース'
				}
			: {
					eyebrow: 'UPDATES',
					titleTop: 'Every change,',
					titleBottom: 'published openly.',
					lead: 'Every KNOTIA release note in one place. Review new features, fixes and specification changes version by version.',
					latest: 'Latest release',
					count: (n: number) => `${n} releases`,
					searchPlaceholder: 'Search by version or keyword…',
					searchLabel: 'Search releases',
					showDetails: 'Show details',
					hideDetails: 'Close',
					empty: 'No releases match your search.',
					note: 'Release notes are currently written in Japanese.',
					appButton: 'View updates in the app',
					githubButton: 'Releases on GitHub',
					allReleases: 'All releases'
				}
	);

	let query = $state('');

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return releases;
		return releases.filter((release) => {
			const haystack = [
				release.version,
				release.title,
				release.summary,
				...release.sections.flatMap((section) => [section.title, ...section.items])
			]
				.join('\n')
				.toLowerCase();
			return haystack.includes(q);
		});
	});
</script>

<svelte:head>
	<title>Updates — KNOTIA</title>
	<meta name="description" content={copy.lead} />
</svelte:head>

<section class="page-hero">
	<div class="container">
		<span class="eyebrow">{copy.eyebrow}</span>
		<h1>
			{copy.titleTop}<br />
			<span class="gradient-text">{copy.titleBottom}</span>
		</h1>
		<p class="lead">{copy.lead}</p>
		<div class="hero-actions">
			<a class="btn btn-primary btn-lg" href={`${APP_URL}/updates`} target="_blank" rel="noopener noreferrer">
				{copy.appButton}
				<Icon name="arrow-up-right" size={17} />
			</a>
			<a class="btn btn-ghost btn-lg" href={`${GITHUB_URL}/releases`} target="_blank" rel="noopener noreferrer">
				<Icon name="github" size={17} />
				{copy.githubButton}
			</a>
		</div>
	</div>
</section>

<section class="section updates-section">
	<div class="container narrow">
		<div class="updates-toolbar" {@attach reveal()}>
			<div class="latest-badge">
				<span class="dot-live"></span>
				{copy.latest}
				<strong>v{latestRelease.version}</strong>
			</div>
			<span class="release-count">{copy.count(releases.length)}</span>
		</div>

		<div class="search-box">
			<Icon name="search" size={17} />
			<label class="sr-only" for="release-search">{copy.searchLabel}</label>
			<input
				id="release-search"
				type="search"
				bind:value={query}
				placeholder={copy.searchPlaceholder}
				autocomplete="off"
			/>
			{#if query}
				<button
					type="button"
					class="clear-btn"
					onclick={() => (query = '')}
					aria-label={i18n.locale === 'ja' ? '検索をクリア' : 'Clear search'}
				>
					<Icon name="close" size={14} />
				</button>
			{/if}
		</div>

		<p class="locale-note"><Icon name="book" size={13} /> {copy.note}</p>

		<div class="timeline">
			{#each filtered as release, i (release.version)}
				<article
					class={`release-item${release.version === latestRelease.version ? ' latest' : ''}`}
					id={`v${release.version}`}
					{@attach reveal({ delay: Math.min(i, 6) * 45, y: 18 })}
				>
					<div class="timeline-rail" aria-hidden="true">
						<span class="timeline-dot"></span>
						<span class="timeline-line"></span>
					</div>
					<div class="release-body">
						<header class="release-header">
							<div class="release-top">
								<a class="version-pill" href={`#v${release.version}`}>v{release.version}</a>
								{#if release.version === latestRelease.version}
									<span class="new-pill">{i18n.locale === 'ja' ? 'NEW' : 'NEW'}</span>
								{/if}
								<time datetime={release.released_at}>{releaseDate(release, i18n.locale)}</time>
							</div>
							<h2>{release.title}</h2>
							{#if release.summary}
								<p class="release-summary">{release.summary}</p>
							{/if}
						</header>

						{#if release.sections.length > 0}
							<details open={release.version === latestRelease.version}>
								<summary>
									<span class="summary-open">{copy.showDetails}</span>
									<span class="summary-close">{copy.hideDetails}</span>
									<Icon name="chevron-down" size={15} />
								</summary>
								<div class="sections">
									{#each release.sections as section (section.title)}
										<section class="release-section">
											<h3>{section.title}</h3>
											<ul>
												{#each section.items as item (item)}
													<li>{item}</li>
												{/each}
											</ul>
										</section>
									{/each}
								</div>
							</details>
						{/if}
					</div>
				</article>
			{:else}
				<div class="empty-state">
					<Icon name="search" size={26} />
					<p>{copy.empty}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.narrow {
		max-width: 920px;
	}
	.updates-section {
		padding-top: 24px;
	}
	.updates-toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 14px;
		flex-wrap: wrap;
		margin-bottom: 14px;
	}
	.latest-badge {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		padding: 6px 11px;
		border-radius: 999px;
		border: 1px solid color-mix(in srgb, var(--accent-2) 26%, var(--border));
		background: color-mix(in srgb, var(--accent-2) 8%, var(--bg-elev));
		font-size: 11px;
		font-weight: 600;
		color: var(--muted);
	}
	.latest-badge strong {
		color: var(--accent-3);
		font-family: var(--font-mono);
	}
	.release-count {
		font-size: 11.5px;
		color: var(--muted);
	}
	.search-box {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 0 13px;
		height: 46px;
		border-radius: 13px;
		border: 1px solid var(--border);
		background: var(--input-bg);
		color: var(--muted);
		transition:
			border-color 0.18s ease,
			box-shadow 0.18s ease;
	}
	.search-box:focus-within {
		border-color: color-mix(in srgb, var(--accent-2) 55%, var(--border));
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-2) 10%, transparent);
	}
	.search-box input {
		flex: 1;
		min-width: 0;
		border: 0;
		outline: none;
		background: transparent;
		color: var(--text);
		font-size: 13.5px;
	}
	.search-box input::placeholder {
		color: var(--muted);
	}
	.search-box input::-webkit-search-cancel-button {
		display: none;
	}
	.clear-btn {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 8px;
		border: 0;
		background: var(--bg-elev-2);
		color: var(--muted);
	}
	.clear-btn:hover {
		color: var(--text);
	}
	.locale-note {
		display: flex;
		align-items: center;
		gap: 6px;
		margin: 10px 2px 30px;
		font-size: 11px;
		color: var(--muted);
	}
	.timeline {
		display: flex;
		flex-direction: column;
	}
	.release-item {
		display: grid;
		grid-template-columns: 28px minmax(0, 1fr);
		gap: 14px;
		scroll-margin-top: 96px;
	}
	.timeline-rail {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 22px;
	}
	.timeline-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--bg);
		border: 2px solid var(--border-strong);
		flex: none;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease,
			background 0.2s ease;
	}
	.release-item.latest .timeline-dot {
		border-color: var(--accent-3);
		background: var(--accent-3);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-3) 16%, transparent);
	}
	.release-item:target .timeline-dot {
		border-color: var(--accent-2);
		box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent-2) 18%, transparent);
	}
	.timeline-line {
		flex: 1;
		width: 1px;
		margin: 6px 0 0;
		background: linear-gradient(180deg, var(--border), var(--border-soft));
	}
	.release-item:last-child .timeline-line {
		display: none;
	}
	.release-body {
		padding: 0 0 30px;
		min-width: 0;
	}
	.release-header {
		padding: 16px 20px;
		border-radius: 16px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 80%, transparent);
		transition:
			border-color 0.2s ease,
			background 0.2s ease;
	}
	.release-item.latest .release-header {
		border-color: color-mix(in srgb, var(--accent-2) 34%, var(--border));
		background: linear-gradient(145deg, color-mix(in srgb, var(--accent-2) 7%, var(--bg-elev)), var(--bg-elev));
	}
	.release-item:target .release-header {
		border-color: var(--accent-2);
	}
	.release-top {
		display: flex;
		align-items: center;
		gap: 8px;
		flex-wrap: wrap;
		margin-bottom: 9px;
	}
	.version-pill {
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 700;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 22%, transparent);
		border-radius: 6px;
		padding: 2px 7px;
		text-decoration: none;
	}
	.new-pill {
		font-size: 8.5px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #fff;
		background: linear-gradient(135deg, var(--accent), var(--accent-2));
		border-radius: 5px;
		padding: 2px 5px;
	}
	.release-top time {
		margin-left: auto;
		font-size: 10.5px;
		color: var(--muted);
	}
	.release-header h2 {
		font-size: clamp(1rem, 2vw, 1.18rem);
		line-height: 1.45;
		letter-spacing: -0.022em;
	}
	.release-summary {
		margin-top: 8px;
		color: var(--muted);
		font-size: 12px;
		line-height: 1.7;
	}
	details {
		margin-top: 10px;
		border: 1px solid var(--border-soft);
		border-radius: 14px;
		background: color-mix(in srgb, var(--bg-elev) 48%, transparent);
		overflow: hidden;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 10px 15px;
		cursor: pointer;
		list-style: none;
		font-size: 11.5px;
		font-weight: 650;
		color: var(--muted);
		user-select: none;
		transition:
			color 0.18s ease,
			background 0.18s ease;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary:hover {
		color: var(--text);
		background: color-mix(in srgb, var(--bg-elev) 62%, transparent);
	}
	summary :global(svg) {
		margin-left: auto;
		transition: transform 0.22s ease;
	}
	details[open] summary :global(svg) {
		transform: rotate(180deg);
	}
	.summary-close {
		display: none;
	}
	details[open] .summary-open {
		display: none;
	}
	details[open] .summary-close {
		display: inline;
	}
	.sections {
		padding: 4px 15px 15px;
		border-top: 1px solid var(--border-soft);
	}
	.release-section {
		padding-top: 13px;
	}
	.release-section h3 {
		margin: 0 0 7px;
		font-size: 11px;
		font-weight: 750;
		letter-spacing: 0.05em;
		color: var(--accent-3);
	}
	.release-section ul {
		margin: 0;
		padding-left: 17px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.release-section li {
		font-size: 11.5px;
		line-height: 1.7;
		color: var(--text-soft);
	}
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding: 60px 20px;
		color: var(--muted);
		font-size: 13px;
		text-align: center;
	}
	@media (max-width: 560px) {
		.release-item {
			grid-template-columns: 18px minmax(0, 1fr);
			gap: 8px;
		}
		.release-header {
			padding: 14px;
		}
		.release-top time {
			width: 100%;
			margin-left: 0;
		}
	}
</style>
