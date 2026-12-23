<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions.ts';
	import Icon from '#lib/components/Icon.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import ArchitectureFlow from '#lib/components/ArchitectureFlow.svelte';

	const APP_URL = 'https://knotia.studio-nosa.live';
	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					eyebrow: 'DOCUMENTATION',
					titleTop: 'オープンな仕様で、',
					titleBottom: '誰でも構築できる。',
					lead: 'REST API、OpenAPI、TypeScript SDK、KNP・相互運用の仕様書を公開しています。サードパーティクライアントやボット、独自アダプターを自由に作れます。',
					apiDocs: 'API リファレンスを開く',
					openapi: 'OpenAPI JSON',
					resourcesTitle: 'リソース',
					resourcesDesc: '開発に必要なドキュメントとエンドポイント。',
					resources: [
						{
							icon: 'book' as const,
							title: 'API Reference',
							desc: '自己完結型の HTML リファレンス。全エンドポイント、認証、リクエスト / レスポンス例を確認できます。',
							href: `${APP_URL}/api/docs`,
							label: '/api/docs',
							external: true
						},
						{
							icon: 'code' as const,
							title: 'OpenAPI 3.1',
							desc: '機械可読な API 定義。クライアント生成やモックサーバーに利用できます。',
							href: `${APP_URL}/api/openapi.json`,
							label: '/api/openapi.json',
							external: true
						},
						{
							icon: 'activity' as const,
							title: 'Meta & Updates API',
							desc: 'インスタンスのバージョン、対応プロトコル、ドキュメントリンク、更新履歴を取得できます。',
							href: `${APP_URL}/api/v1/meta`,
							label: '/api/v1/meta',
							external: true
						},
						{
							icon: 'terminal' as const,
							title: 'TypeScript SDK',
							desc: '依存ゼロのクライアント @knotia/sdk。認証、投稿、タイムライン、DM、各プロトコル連携に対応。',
							href: `${GITHUB_URL}/tree/main/sdk`,
							label: 'sdk/',
							external: true
						},
						{
							icon: 'layers' as const,
							title: 'Specifications',
							desc: 'コア、KNP、ActivityPub / Nostr / AT Protocol / Concrnt / Matrix / アダプタープラグインの仕様書。',
							href: `${GITHUB_URL}/tree/main/specifications`,
							label: 'specifications/',
							external: true
						},
						{
							icon: 'git-branch' as const,
							title: 'Repository & Docs',
							desc: 'アーキテクチャ、マニフェスト、ロードマップ、セルフホストガイドを GitHub で公開。',
							href: `${GITHUB_URL}/tree/main/docs`,
							label: 'docs/',
							external: true
						}
					],
					examplesTitle: 'はじめの一歩',
					examplesDesc: 'まずは API を叩くか、SDK から投稿してみてください。',
					curlLabel: 'curl',
					curlCode: `# インスタンスのメタ情報\ncurl -s ${APP_URL}/api/v1/meta\n\n# 公開タイムラインを取得\ncurl -s "${APP_URL}/api/v1/timeline?limit=5"\n\n# 更新履歴を取得\ncurl -s ${APP_URL}/api/v1/updates`,
					sdkLabel: 'quickstart.ts',
					sdkCode: `import { KnotiaClient } from '@knotia/sdk';\n\nconst client = new KnotiaClient({\n  baseUrl: 'https://knotia.example',\n  token: process.env.KNOTIA_TOKEN\n});\n\nconst { posts } = await client.timeline({ limit: 20 });\n\nawait client.createPost({\n  content: 'Hello from the KNOTIA SDK',\n  visibility: 'public',\n  targets: ['knotia', 'activitypub', 'nostr']\n});`,
					archTitle: 'アーキテクチャ',
					archDesc: 'コアはプロトコル非依存。外部プロトコルはすべてアダプターとして相互運用レイヤーの向こう側に接続されます。',
					conceptsTitle: '知っておきたい概念',
					concepts: [
						{
							title: 'Protocol-agnostic model',
							desc: '投稿・アカウント・リアクション・フォローは共通モデルで表現し、元のプロトコルと ID を Source として保持します。'
						},
						{
							title: 'Capability matrix',
							desc: '各アダプターは対応機能と公開範囲を宣言します。未宣言の機能は未対応として扱われます。'
						},
						{
							title: 'Privacy refusal',
							desc: '変換先が表現できない公開範囲の操作は 4xx の privacy エラーで拒否され、配送ログに記録されます。'
						},
						{
							title: 'Delivery audit',
							desc: 'すべての送信は配送レコードとして記録され、リトライ・失敗・拒否を API から確認できます。'
						},
						{
							title: 'SSE real-time',
							desc: '/api/v1/stream から Server-Sent Events で新着投稿や通知を受け取れます。'
						},
						{
							title: 'Adapter plugins',
							desc: '外部 HTTP / JSON プラグインを管理コンソールから登録し、新しいプロトコルを追加できます。'
						}
					],
					chatTitle: '仕様について話そう',
					chatDesc: '機能提案・バグ報告・プロトコル対応の議論は GitHub Issues で歓迎します。',
					issues: 'GitHub Issues を開く'
				}
			: {
					eyebrow: 'DOCUMENTATION',
					titleTop: 'Open specifications.',
					titleBottom: 'Build anything.',
					lead: 'The REST API, OpenAPI definition, TypeScript SDK and KNP / interoperability specifications are public. Build third-party clients, bots and custom adapters freely.',
					apiDocs: 'Open API reference',
					openapi: 'OpenAPI JSON',
					resourcesTitle: 'Resources',
					resourcesDesc: 'The docs and endpoints you need to start building.',
					resources: [
						{
							icon: 'book' as const,
							title: 'API Reference',
							desc: 'Self-contained HTML reference covering every endpoint, authentication and request / response examples.',
							href: `${APP_URL}/api/docs`,
							label: '/api/docs',
							external: true
						},
						{
							icon: 'code' as const,
							title: 'OpenAPI 3.1',
							desc: 'Machine-readable API definition for client generation and mock servers.',
							href: `${APP_URL}/api/openapi.json`,
							label: '/api/openapi.json',
							external: true
						},
						{
							icon: 'activity' as const,
							title: 'Meta & Updates API',
							desc: 'Instance version, supported protocols, documentation links and release history.',
							href: `${APP_URL}/api/v1/meta`,
							label: '/api/v1/meta',
							external: true
						},
						{
							icon: 'terminal' as const,
							title: 'TypeScript SDK',
							desc: 'Dependency-free @knotia/sdk client for auth, posts, timelines, DMs and protocol integrations.',
							href: `${GITHUB_URL}/tree/main/sdk`,
							label: 'sdk/',
							external: true
						},
						{
							icon: 'layers' as const,
							title: 'Specifications',
							desc: 'Core, KNP, ActivityPub / Nostr / AT Protocol / Concrnt / Matrix and adapter plugin specifications.',
							href: `${GITHUB_URL}/tree/main/specifications`,
							label: 'specifications/',
							external: true
						},
						{
							icon: 'git-branch' as const,
							title: 'Repository & Docs',
							desc: 'Architecture, manifesto, roadmap and self-hosting guide on GitHub.',
							href: `${GITHUB_URL}/tree/main/docs`,
							label: 'docs/',
							external: true
						}
					],
					examplesTitle: 'First steps',
					examplesDesc: 'Call the API directly or publish through the TypeScript SDK.',
					curlLabel: 'curl',
					curlCode: `# Instance metadata\ncurl -s ${APP_URL}/api/v1/meta\n\n# Public timeline\ncurl -s "${APP_URL}/api/v1/timeline?limit=5"\n\n# Release history\ncurl -s ${APP_URL}/api/v1/updates`,
					sdkLabel: 'quickstart.ts',
					sdkCode: `import { KnotiaClient } from '@knotia/sdk';\n\nconst client = new KnotiaClient({\n  baseUrl: 'https://knotia.example',\n  token: process.env.KNOTIA_TOKEN\n});\n\nconst { posts } = await client.timeline({ limit: 20 });\n\nawait client.createPost({\n  content: 'Hello from the KNOTIA SDK',\n  visibility: 'public',\n  targets: ['knotia', 'activitypub', 'nostr']\n});`,
					archTitle: 'Architecture',
					archDesc: 'The core is protocol-agnostic. External protocols connect as adapters behind the interoperability layer.',
					conceptsTitle: 'Core concepts',
					concepts: [
						{
							title: 'Protocol-agnostic model',
							desc: 'Posts, accounts, reactions and follows share one model, while the origin protocol and ID are preserved in Source.'
						},
						{
							title: 'Capability matrix',
							desc: 'Every adapter declares the capabilities and visibilities it supports. Undeclared capabilities are treated as unsupported.'
						},
						{
							title: 'Privacy refusal',
							desc: 'Operations whose visibility cannot be represented by the target are refused with a privacy error and recorded in the delivery log.'
						},
						{
							title: 'Delivery audit',
							desc: 'Every outbound operation is recorded as a delivery with retries, failures and refusals visible over the API.'
						},
						{
							title: 'SSE real-time',
							desc: 'Receive new posts and notifications from /api/v1/stream via Server-Sent Events.'
						},
						{
							title: 'Adapter plugins',
							desc: 'Register external HTTP / JSON plugins from the admin console to add new protocols.'
						}
					],
					chatTitle: 'Talk specs with us',
					chatDesc: 'Feature proposals, bug reports and protocol discussions are welcome on GitHub Issues.',
					issues: 'Open GitHub Issues'
				}
	);
</script>

<svelte:head>
	<title>Documentation — KNOTIA</title>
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
			<a class="btn btn-primary btn-lg" href={`${APP_URL}/api/docs`} target="_blank" rel="noopener noreferrer">
				<Icon name="book" size={17} />
				{copy.apiDocs}
				<Icon name="arrow-up-right" size={15} />
			</a>
			<a class="btn btn-ghost btn-lg" href={`${APP_URL}/api/openapi.json`} target="_blank" rel="noopener noreferrer">
				<Icon name="code" size={17} />
				{copy.openapi}
			</a>
		</div>
	</div>
</section>

<section class="section docs-resources">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">RESOURCES</span>
			<h2>{copy.resourcesTitle}</h2>
			<p class="lead">{copy.resourcesDesc}</p>
		</div>
		<div class="resource-grid">
			{#each copy.resources as item, i (item.title)}
				<a
					class="resource-card"
					href={item.href}
					target="_blank"
					rel="noopener noreferrer"
					{@attach reveal({ delay: (i % 3) * 70 })}
				>
					<span class="resource-icon"><Icon name={item.icon} size={21} /></span>
					<h3>{item.title}</h3>
					<p>{item.desc}</p>
					<span class="resource-link">
						<code>{item.label}</code>
						<Icon name="arrow-up-right" size={14} />
					</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section examples-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">QUICKSTART</span>
			<h2>{copy.examplesTitle}</h2>
			<p class="lead">{copy.examplesDesc}</p>
		</div>
		<div class="example-grid">
			<div {@attach reveal()}>
				<CodeBlock code={copy.curlCode} label={copy.curlLabel} language="bash" />
			</div>
			<div {@attach reveal({ delay: 100 })}>
				<CodeBlock code={copy.sdkCode} label={copy.sdkLabel} language="typescript" />
			</div>
		</div>
	</div>
</section>

<section class="section arch-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">ARCHITECTURE</span>
			<h2>{copy.archTitle}</h2>
			<p class="lead">{copy.archDesc}</p>
		</div>
		<div class="arch-wrap" {@attach reveal()}>
			<ArchitectureFlow />
		</div>
	</div>
</section>

<section class="section concepts-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">CONCEPTS</span>
			<h2>{copy.conceptsTitle}</h2>
		</div>
		<div class="concept-grid">
			{#each copy.concepts as concept, i (concept.title)}
				<article class="concept-card" {@attach reveal({ delay: (i % 3) * 70 })}>
					<span class="concept-index">0{i + 1}</span>
					<h3>{concept.title}</h3>
					<p>{concept.desc}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section docs-cta">
	<div class="container">
		<div class="cta-panel" {@attach reveal()}>
			<div>
				<h2>{copy.chatTitle}</h2>
				<p>{copy.chatDesc}</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-primary btn-lg" href={`${GITHUB_URL}/issues`} target="_blank" rel="noopener noreferrer">
					<Icon name="github" size={17} />
					{copy.issues}
				</a>
				<a class="btn btn-ghost btn-lg" href={resolve('/protocols')}>
					{i18n.locale === 'ja' ? 'プロトコルを見る' : 'View protocols'}
					<Icon name="arrow-right" size={16} />
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.section-head {
		max-width: 660px;
		margin-bottom: 34px;
	}
	.section-head h2 {
		margin-top: 12px;
		font-size: clamp(1.65rem, 3vw, 2.35rem);
		letter-spacing: -0.035em;
	}
	.section-head .lead {
		margin-top: 12px;
	}
	.docs-resources {
		padding-top: 24px;
	}
	.resource-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.resource-card {
		display: flex;
		flex-direction: column;
		padding: 23px;
		border-radius: 19px;
		border: 1px solid var(--border);
		background: linear-gradient(150deg, color-mix(in srgb, var(--bg-elev) 92%, transparent), color-mix(in srgb, var(--bg-elev-2) 46%, transparent));
		text-decoration: none;
		transition:
			border-color 0.22s ease,
			transform 0.22s ease,
			box-shadow 0.22s ease;
	}
	.resource-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 40%, var(--border));
		transform: translateY(-3px);
		box-shadow: 0 16px 36px color-mix(in srgb, var(--accent-2) 9%, transparent);
	}
	.resource-icon {
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		border-radius: 12px;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 22%, transparent);
		margin-bottom: 15px;
	}
	.resource-card h3 {
		font-size: 16px;
		margin-bottom: 7px;
	}
	.resource-card p {
		flex: 1;
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.7;
	}
	.resource-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		margin-top: 15px;
		padding-top: 11px;
		border-top: 1px solid var(--border-soft);
		color: var(--accent-3);
		font-size: 11px;
		font-weight: 650;
	}
	.resource-link code {
		font-family: var(--font-mono);
		font-size: 10.5px;
		color: var(--muted);
	}
	.examples-section {
		border-top: 1px solid var(--border-soft);
		border-bottom: 1px solid var(--border-soft);
		background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-elev) 26%, transparent), transparent);
	}
	.example-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 15px;
		align-items: start;
	}
	.arch-section {
		padding-bottom: 40px;
	}
	.arch-wrap {
		max-width: 900px;
		margin: 0 auto;
	}
	.concepts-section {
		padding-top: 44px;
	}
	.concept-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 13px;
	}
	.concept-card {
		padding: 21px;
		border-radius: 17px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 74%, transparent);
	}
	.concept-index {
		display: block;
		margin-bottom: 12px;
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 700;
		color: var(--accent-3);
		letter-spacing: 0.06em;
	}
	.concept-card h3 {
		font-size: 14.5px;
		margin-bottom: 7px;
	}
	.concept-card p {
		color: var(--muted);
		font-size: 12px;
		line-height: 1.7;
	}
	.docs-cta {
		padding-top: 20px;
	}
	.cta-panel {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 28px;
		flex-wrap: wrap;
		padding: 34px 36px;
		border-radius: 22px;
		border: 1px solid color-mix(in srgb, var(--accent-2) 28%, var(--border));
		background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 9%, var(--bg-elev)), var(--bg-elev) 60%, color-mix(in srgb, var(--accent-3) 7%, var(--bg-elev)));
	}
	.cta-panel h2 {
		font-size: clamp(1.4rem, 2.5vw, 1.9rem);
		letter-spacing: -0.035em;
	}
	.cta-panel p {
		margin-top: 8px;
		max-width: 560px;
		color: var(--muted);
		font-size: 13px;
	}
	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	@media (max-width: 900px) {
		.resource-grid,
		.concept-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.example-grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 600px) {
		.resource-grid,
		.concept-grid {
			grid-template-columns: 1fr;
		}
		.cta-panel {
			padding: 24px 18px;
		}
	}
</style>
