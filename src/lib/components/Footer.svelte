<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';

	const APP_URL = 'https://knotia.studio-nosa.live';
	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					tagline: '異なるネットワークの結び目となり、独立したSNS同士をつなぐ。',
					product: 'プロダクト',
					developers: '開発者',
					project: 'プロジェクト',
					home: 'ホーム',
					features: '機能',
					protocols: 'プロトコル',
					selfHost: 'セルフホスト',
					updates: '更新履歴',
					docs: 'ドキュメント',
					api: 'API リファレンス',
					sdk: 'TypeScript SDK',
					specs: '仕様書',
					about: 'KNOTIAについて',
					license: 'AGPL-3.0 ライセンス',
					manifesto: 'マニフェスト',
					rights: 'KNOTIA contributors. AGPL-3.0 で公開されています。',
					note: 'オープンソース・広告なし・追跡なし'
				}
			: {
					tagline: 'A knot between networks — connecting independent social platforms.',
					product: 'Product',
					developers: 'Developers',
					project: 'Project',
					home: 'Home',
					features: 'Features',
					protocols: 'Protocols',
					selfHost: 'Self-host',
					updates: 'Updates',
					docs: 'Documentation',
					api: 'API reference',
					sdk: 'TypeScript SDK',
					specs: 'Specifications',
					about: 'About',
					license: 'AGPL-3.0 license',
					manifesto: 'Manifesto',
					rights: 'KNOTIA contributors. Released under AGPL-3.0.',
					note: 'Open source · No ads · No tracking'
				}
	);
</script>

<footer class="site-footer">
	<div class="container">
		<div class="footer-top">
			<div class="footer-brand">
				<a class="footer-logo" href={resolve('/')}>
					<Logo size={38} />
					<span>KNOTIA</span>
				</a>
				<p>{copy.tagline}</p>
				<span class="footer-note"><Icon name="shield" size={13} /> {copy.note}</span>
			</div>

			<div class="footer-cols">
				<div>
					<h3>{copy.product}</h3>
					<a href={resolve('/')}>{copy.home}</a>
					<a href={resolve('/features')}>{copy.features}</a>
					<a href={resolve('/protocols')}>{copy.protocols}</a>
					<a href={resolve('/self-host')}>{copy.selfHost}</a>
					<a href={resolve('/updates')}>{copy.updates}</a>
				</div>
				<div>
					<h3>{copy.developers}</h3>
					<a href={resolve('/docs')}>{copy.docs}</a>
					<a href={`${APP_URL}/api/docs`} target="_blank" rel="noopener noreferrer">{copy.api}</a>
					<a href={`${GITHUB_URL}/tree/main/sdk`} target="_blank" rel="noopener noreferrer">{copy.sdk}</a>
					<a href={`${GITHUB_URL}/tree/main/specifications`} target="_blank" rel="noopener noreferrer">{copy.specs}</a>
				</div>
				<div>
					<h3>{copy.project}</h3>
					<a href={resolve('/about')}>{copy.about}</a>
					<a href={`${GITHUB_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">{copy.license}</a>
					<a href={`${GITHUB_URL}/blob/main/docs/manifesto.md`} target="_blank" rel="noopener noreferrer">{copy.manifesto}</a>
					<a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
				</div>
			</div>
		</div>

		<div class="footer-bottom">
			<span>© 2026 {copy.rights}</span>
			<div class="footer-bottom-links">
				<a href={APP_URL} target="_blank" rel="noopener noreferrer">
					knotia.studio-nosa.live
					<Icon name="arrow-up-right" size={13} />
				</a>
				<a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
					<Icon name="github" size={15} />
					Keychrom/KNOTIA
				</a>
			</div>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		margin-top: 60px;
		border-top: 1px solid var(--border);
		background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-elev) 42%, transparent));
	}
	.footer-top {
		display: grid;
		grid-template-columns: 1.3fr 2fr;
		gap: 48px;
		padding: 48px 0 38px;
	}
	.footer-brand {
		max-width: 320px;
	}
	.footer-logo {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		text-decoration: none;
		font-size: 19px;
		font-weight: 850;
		letter-spacing: 0.1em;
	}
	.footer-brand p {
		margin: 14px 0 12px;
		color: var(--muted);
		font-size: 13px;
		line-height: 1.7;
	}
	.footer-note {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: 11px;
		color: var(--muted);
		border: 1px solid var(--border);
		background: var(--bg-elev);
		border-radius: 999px;
		padding: 5px 10px;
	}
	.footer-cols {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 28px;
	}
	.footer-cols h3 {
		margin: 0 0 14px;
		font-size: 11px;
		font-weight: 750;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.footer-cols a {
		display: block;
		width: fit-content;
		margin-bottom: 9px;
		font-size: 13px;
		color: var(--text-soft);
		text-decoration: none;
		transition: color 0.18s ease, transform 0.18s ease;
	}
	.footer-cols a:hover {
		color: var(--accent-2);
		transform: translateX(2px);
	}
	.footer-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 18px 0 26px;
		border-top: 1px solid var(--border);
		color: var(--muted);
		font-size: 12px;
	}
	.footer-bottom-links {
		display: flex;
		align-items: center;
		gap: 18px;
		flex-wrap: wrap;
	}
	.footer-bottom-links a {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		color: var(--muted);
		text-decoration: none;
		transition: color 0.18s ease;
	}
	.footer-bottom-links a:hover {
		color: var(--text);
	}
	@media (max-width: 820px) {
		.footer-top {
			grid-template-columns: 1fr;
			gap: 34px;
			padding-top: 38px;
		}
		.footer-brand {
			max-width: none;
		}
	}
	@media (max-width: 560px) {
		.footer-cols {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 26px 18px;
		}
		.footer-bottom {
			flex-direction: column;
			align-items: flex-start;
			gap: 10px;
		}
	}
</style>
