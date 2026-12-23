<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal, spotlight } from '#lib/actions.ts';
	import { protocols } from '#lib/data/protocols.ts';
	import { releases, latestRelease, releaseDate } from '#lib/data/releases.ts';
	import Icon from '#lib/components/Icon.svelte';
	import ProtocolOrbit from '#lib/components/ProtocolOrbit.svelte';
	import ProtocolMark from '#lib/components/ProtocolMark.svelte';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
	import CrosspostDemo from '#lib/components/CrosspostDemo.svelte';
	import ArchitectureFlow from '#lib/components/ArchitectureFlow.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					hero: {
						kicker: 'BEYOND PROTOCOL BOUNDARIES.',
						titleTop: 'すべてのプロトコルを、',
						titleBottom: 'ひとつの結び目へ。',
						lead: 'KNOTIA は、独自のアカウントとフェデレーションを持つ独立した SNS。ActivityPub、Nostr、AT Protocol、Concrnt、Matrix、RSS —— 分断されたネットワークを、ひとつのタイムラインでつなぎます。',
						open: 'KNOTIAを開く',
						github: 'GitHubで見る',
						explore: '機能を見る',
						meta: ['AGPL-3.0', 'セルフホスト可能', 'REST API + SDK']
					},
					stats: [
						{ value: '8', label: '対応プロトコル群', note: 'KNP / AP / Nostr / AT / Concrnt / Matrix / RSS / Plugin' },
						{ value: '0', label: '公開範囲の拡大', note: '表現できない配信は拒否する設計' },
						{ value: '1', label: '統合アカウント', note: 'ネイティブ + 所有証明でリンクした外部ID' },
						{ value: `v${latestRelease.version}`, label: '最新リリース', note: 'オープンソース / AGPL-3.0' }
					],
					marquee: [
						'KNOTIA NETWORK PROTOCOL',
						'ACTIVITYPUB',
						'NOSTR',
						'AT PROTOCOL',
						'CONCRNT',
						'MATRIX',
						'RSS / ATOM',
						'CUSTOM ADAPTERS'
					],
					features: {
						eyebrow: 'WHAT KNOTIA DOES',
						title: '分断を、つながりに変える機能。',
						desc: 'マルチプロトコルクライアントではありません。独自の SNS として立ちながら、境界を越えて交流するためのプラットフォームです。',
						all: 'すべての機能を見る',
						items: [
							{
								icon: 'layers' as const,
								tag: 'Unified timeline',
								title: 'すべてのプロトコルを、ひとつの流れに',
								desc: 'KNOTIA、ActivityPub、Nostr、AT Protocol、Concrnt、Matrix、RSS / Atom を同じタイムラインで閲覧。カスタム連合タブで自分好みに整理できます。'
							},
							{
								icon: 'send' as const,
								tag: 'Crosspost & delete',
								title: '複数投稿先へのクロスポスト',
								desc: '投稿先を複数選択し、各プロトコルの制限を守って同時配信。KNOTIA から削除すれば、Nostr・PDS・Concrnt・Matrix へも削除を伝播します。'
							},
							{
								icon: 'heart' as const,
								tag: 'Reactions',
								title: 'プラットフォーム別のリアクション',
								desc: 'KNOTIA のいいね数を基準に、ホバーで各プロトコルの内訳を表示。Misskey・Akkoma・Concrnt・Nostr の絵文字リアクションも取り込みます。'
							},
							{
								icon: 'shield' as const,
								tag: 'Privacy by Design',
								title: '公開範囲を絶対に広げない',
								desc: '変換先が同じ公開範囲を表現できない場合、KNOTIA は配信を拒否します。プライバシーは変換の犠牲になりません。'
							},
							{
								icon: 'key' as const,
								tag: 'Identity Sovereignty',
								title: '鍵はユーザーの手に',
								desc: 'Nostr の nsec、Concrnt のサブキー、Matrix のトークンはブラウザー側に。AT Protocol は Bluesky OAuth（DPoP + PKCE + PAR）でログインし、Identity と PDS セッションを自動作成します。'
							},
							{
								icon: 'server' as const,
								tag: 'Self-host & extend',
								title: 'セルフホストと拡張性',
								desc: 'Go の単一バイナリ + SvelteKit + TypeScript SDK。Docker で立てて、サンドボックス化されたプラグインで新しいプロトコルを追加できます。'
							}
						]
					},
					chat: {
						eyebrow: 'CHAT INTEGRATIONS',
						title: 'Linoa・Fluxer・Zulip を、KNOTIA のメッセージ画面から。',
						desc: '3ペインのメッセージワークスペースで、外部チャットのコミュニティ／サーバー／チャンネル／トピックを管理。最近開いたチャンネルの未読バッジ・新着通知・送信失敗時の再送にも対応します。',
						items: [
							{
								name: 'Linoa',
								tag: 'OAuth 2.0 PKCE',
								desc: 'Linoa アカウントでログインし、コミュニティ・チャンネル・招待・メンバー・メッセージを KNOTIA から管理します。',
								capabilities: [
									'コミュニティの作成・編集・削除、参加／退出',
									'チャンネル管理、招待コードの発行・失効、メンバー一覧',
									'チャンネルメッセージの閲覧・送信・削除'
								],
								limits: [
									'E2EE の個人 DM は対象外（コミュニティのチャンネルと管理機能のみ）',
									'Linoa 側で public OAuth クライアントの登録とリダイレクト URI の設定が必要'
								]
							},
							{
								name: 'Fluxer',
								tag: 'Bot / ユーザーセッショントークン',
								desc: 'Discord 互換の Fluxer にトークンで接続し、サーバー（ギルド）とチャンネルを管理します。',
								capabilities: [
									'サーバーの一覧・作成・編集・削除、テキストチャンネル管理',
									'メッセージの閲覧・送信・削除、招待・メンバー管理',
									'公開サーバーの検索と招待コードによる参加'
								],
								limits: [
									'Fluxer の OAuth スコープ制約によりトークン認証を使用',
									'サーバー作成・招待参加はユーザーセッショントークンが必要。Bot はサーバー退出とトピック操作に非対応'
								]
							},
							{
								name: 'Zulip',
								tag: 'Email + API キー',
								desc: 'メールアドレスと API キー（HTTP Basic 認証）で Zulip Organization に接続します。',
								capabilities: [
									'参加中チャンネル（ストリーム）の一覧・作成・編集・アーカイブ',
									'トピック一覧と絞り込み、トピックを指定したメッセージ送信',
									'メッセージの閲覧・削除'
								],
								limits: [
									'Organization の検索・参加・退出・招待・コミュニティ管理は非対応',
									'利用可能な操作は接続先サーバーのバージョンとユーザー／Bot の権限に依存'
								]
							}
						],
						note: '接続情報（トークン・API キー）は KNOTIA サーバー側に保存され、画面や API には返しません。接続先 URL は HTTPS 必須（ローカル開発のループバック HTTP のみ許可）。'
					},
					arch: {
						eyebrow: 'ARCHITECTURE',
						title: 'Protocol agnostic core.\nAdapters at the edge.',
						desc: 'KNOTIA のコアは特定のプロトコルに依存しません。外部プロトコルはすべて Adapter として接続され、相互運用レイヤーが安全性と互換性の境界を守ります。',
						points: [
							'Go のモジュラーモノリス + SvelteKit クライアント',
							'ケイパビリティ判定と公開範囲チェックを配送前に実行',
							'Ed25519 インスタンス鍵と HTTP Signatures',
							'REST API・OpenAPI 3.1・TypeScript SDK を公開'
						],
						cta: 'アーキテクチャと API を見る'
					},
					principles: {
						eyebrow: 'PRINCIPLES',
						title: 'KNOTIA が守る 6 つの原則。',
						desc: '仕様は公開され、実装は AGPL-3.0 で共有されます。参加も退出も自由です。',
						items: [
							{
								num: '01',
								title: 'Protocol Agnostic',
								desc: '特定のプロトコルに依存せず、外部プロトコルはすべて Adapter として接続します。'
							},
							{
								num: '02',
								title: 'Identity Sovereignty',
								desc: '外部アカウントは KNOTIA アカウントの別名ではなく、所有証明で関連付けた独立した ID です。'
							},
							{
								num: '03',
								title: 'Federation First',
								desc: '単一の中央サーバーを必須にしません。誰でも自分のインスタンスを立てられます。'
							},
							{
								num: '04',
								title: 'Interoperability',
								desc: 'プロトコルの違いを潰さずに越境する。できること・できないことを明示します。'
							},
							{
								num: '05',
								title: 'Privacy by Design',
								desc: 'フォロワー限定の投稿が公開投稿に変わってしまうことは、あってはなりません。'
							},
							{
								num: '06',
								title: 'Extensibility',
								desc: '新しいプロトコルを Adapter やプラグインとして後から追加できる設計です。'
							}
						]
					},
					protocols: {
						eyebrow: 'PROTOCOLS',
						title: 'ひとつのアカウント、複数のネットワーク。',
						desc: 'ネイティブな KNP を中心に、分散型 SNS の主要プロトコルと接続します。',
						all: 'プロトコルの詳細を見る'
					},
					updates: {
						eyebrow: 'UPDATES',
						title: '毎週進化する、オープンな開発。',
						desc: 'すべての変更はリリースノートとして公開されます。',
						all: 'すべての更新履歴を見る'
					},
					cta: {
						eyebrow: 'GET STARTED',
						title: '自分の KNOTIA を立てよう。',
						desc: 'Docker と Compose があれば、数分で自分のインスタンスを起動できます。最初に登録したアカウントが管理者になります。',
						guide: 'セルフホストガイド',
						github: 'GitHub で見る',
						code: 'cp .env.example .env\ndocker compose up -d --build',
						codeLabel: 'quickstart.sh'
					},
					common: {
						learnMore: '詳しく見る',
						status: 'ステータス'
					}
				}
			: {
					hero: {
						kicker: 'BEYOND PROTOCOL BOUNDARIES.',
						titleTop: 'Every protocol,',
						titleBottom: 'tied into one knot.',
						lead: 'KNOTIA is an independent social network with its own accounts and federation. ActivityPub, Nostr, AT Protocol, Concrnt, Matrix and RSS — all connected through one timeline.',
						open: 'Open KNOTIA',
						github: 'View on GitHub',
						explore: 'Explore features',
						meta: ['AGPL-3.0', 'Self-hostable', 'REST API + SDK']
					},
					stats: [
						{ value: '8', label: 'Protocol families', note: 'KNP / AP / Nostr / AT / Concrnt / Matrix / RSS / Plugin' },
						{ value: '0', label: 'Visibility widening', note: 'Delivery is refused when a target cannot represent it' },
						{ value: '1', label: 'Unified account', note: 'Native account + proof-linked external identities' },
						{ value: `v${latestRelease.version}`, label: 'Latest release', note: 'Open source / AGPL-3.0' }
					],
					marquee: [
						'KNOTIA NETWORK PROTOCOL',
						'ACTIVITYPUB',
						'NOSTR',
						'AT PROTOCOL',
						'CONCRNT',
						'MATRIX',
						'RSS / ATOM',
						'CUSTOM ADAPTERS'
					],
					features: {
						eyebrow: 'WHAT KNOTIA DOES',
						title: 'Turning fragmentation into connection.',
						desc: 'Not just a multi-protocol client. A platform that stands as its own social network while reaching across protocol boundaries.',
						all: 'See all features',
						items: [
							{
								icon: 'layers' as const,
								tag: 'Unified timeline',
								title: 'Every protocol in one stream',
								desc: 'Read KNOTIA, ActivityPub, Nostr, AT Protocol, Concrnt, Matrix and RSS / Atom in the same timeline, with custom federation tabs to organize your view.'
							},
							{
								icon: 'send' as const,
								tag: 'Crosspost & delete',
								title: 'Post to multiple destinations',
								desc: 'Pick multiple targets and publish while respecting each protocol’s limits. Delete on KNOTIA and the deletion propagates to Nostr, PDS, Concrnt and Matrix.'
							},
							{
								icon: 'heart' as const,
								tag: 'Reactions',
								title: 'Per-platform reactions',
								desc: 'The like count defaults to KNOTIA; hover to see the breakdown per network. Emoji reactions from Misskey, Akkoma, Concrnt and Nostr are ingested too.'
							},
							{
								icon: 'shield' as const,
								tag: 'Privacy by Design',
								title: 'Visibility never widens',
								desc: 'When a target protocol cannot represent the source visibility, KNOTIA refuses the delivery. Privacy is never traded away in conversion.'
							},
							{
								icon: 'key' as const,
								tag: 'Identity Sovereignty',
								title: 'Keys stay in your hands',
								desc: 'Nostr nsec, Concrnt subkeys and Matrix tokens can stay client-side. AT Protocol signs in with Bluesky OAuth (DPoP + PKCE + PAR) and auto-links the Identity and PDS session.'
							},
							{
								icon: 'server' as const,
								tag: 'Self-host & extend',
								title: 'Self-hosting and extensibility',
								desc: 'A single Go binary + SvelteKit + TypeScript SDK. Run it with Docker and add new protocols through sandboxed adapter plugins.'
							}
						]
					},
					chat: {
						eyebrow: 'CHAT INTEGRATIONS',
						title: 'Linoa, Fluxer and Zulip inside the KNOTIA Messages workspace.',
						desc: 'Manage external communities, servers, channels and topics from the three-pane chat workspace, with unread badges, new-message notifications and send retry for recently opened channels.',
						items: [
							{
								name: 'Linoa',
								tag: 'OAuth 2.0 PKCE',
								desc: 'Sign in with Linoa and manage communities, channels, invites, members and messages from KNOTIA.',
								capabilities: [
									'Create, edit and delete communities; join and leave',
									'Channel management, invite issue/revoke and member list',
									'Read, send and delete channel messages'
								],
								limits: [
									'E2EE personal DMs are out of scope (community channels and management only)',
									'A public Linoa OAuth client and redirect URI must be registered'
								]
							},
							{
								name: 'Fluxer',
								tag: 'Bot / user session token',
								desc: 'Connect to Discord-compatible Fluxer with a token to manage servers (guilds) and channels.',
								capabilities: [
									'List, create, edit and delete servers; manage text channels',
									'Read, send and delete messages; invites and members',
									'Discover public servers and join by invite code'
								],
								limits: [
									'Token auth is used because Fluxer OAuth scopes are limited',
									'Server creation and invite joins require a user session token; bots cannot leave servers or use topics'
								]
							},
							{
								name: 'Zulip',
								tag: 'Email + API key',
								desc: 'Connect to a Zulip organization with an email address and API key (HTTP Basic auth).',
								capabilities: [
									'List, create, edit and archive subscribed channels (streams)',
									'Topic list and filtering, plus topic-aware message sending',
									'Read and delete messages'
								],
								limits: [
									'Organization discovery, join/leave, invites and community management are not supported',
									'Available actions depend on the server version and the user/bot permissions'
								]
							}
						],
						note: 'Connection secrets (tokens and API keys) stay on the KNOTIA server and are never returned by the UI or API. Server URLs require HTTPS (loopback HTTP is allowed for local development only).'
					},
					arch: {
						eyebrow: 'ARCHITECTURE',
						title: 'Protocol agnostic core.\nAdapters at the edge.',
						desc: 'The KNOTIA core never depends on an external protocol. Every protocol connects as an adapter, while the interoperability layer guards compatibility and safety.',
						points: [
							'Go modular monolith + SvelteKit client',
							'Capability and visibility checks before every delivery',
							'Ed25519 instance keys and HTTP Signatures',
							'REST API, OpenAPI 3.1 and TypeScript SDK'
						],
						cta: 'Read the architecture & API'
					},
					principles: {
						eyebrow: 'PRINCIPLES',
						title: 'Six principles KNOTIA stands on.',
						desc: 'Specifications are public, implementation is shared under AGPL-3.0. You can join — or leave — freely.',
						items: [
							{
								num: '01',
								title: 'Protocol Agnostic',
								desc: 'No dependency on a single protocol. External networks connect through adapters.'
							},
							{
								num: '02',
								title: 'Identity Sovereignty',
								desc: 'External accounts are not aliases. They are independent identities related through proof of ownership.'
							},
							{
								num: '03',
								title: 'Federation First',
								desc: 'No mandatory central server. Anyone can run their own instance.'
							},
							{
								num: '04',
								title: 'Interoperability',
								desc: 'Cross boundaries without flattening protocol differences. State clearly what can and cannot be done.'
							},
							{
								num: '05',
								title: 'Privacy by Design',
								desc: 'A followers-only post must never silently become public during conversion.'
							},
							{
								num: '06',
								title: 'Extensibility',
								desc: 'New protocols can be added later as adapters or plugins.'
							}
						]
					},
					protocols: {
						eyebrow: 'PROTOCOLS',
						title: 'One account, many networks.',
						desc: 'Native KNP at the center, connected to the major decentralized social protocols.',
						all: 'Explore protocols'
					},
					updates: {
						eyebrow: 'UPDATES',
						title: 'An open project that ships.',
						desc: 'Every change is published as a release note.',
						all: 'View all updates'
					},
					cta: {
						eyebrow: 'GET STARTED',
						title: 'Run your own KNOTIA.',
						desc: 'With Docker and Compose you can launch your instance in minutes. The first account registered becomes the admin.',
						guide: 'Self-hosting guide',
						github: 'View on GitHub',
						code: 'cp .env.example .env\ndocker compose up -d --build',
						codeLabel: 'quickstart.sh'
					},
					common: {
						learnMore: 'Learn more',
						status: 'Status'
					}
				}
	);

	const latestReleases = $derived(releases.slice(0, 3));
</script>

<svelte:head>
	<title>KNOTIA — Beyond Protocol Boundaries. One Platform. Every Protocol.</title>
	<meta
		name="description"
		content={i18n.locale === 'ja'
			? 'KNOTIA は ActivityPub・Nostr・AT Protocol・Concrnt・Matrix・RSS に加え、Linoa・Fluxer・Zulip のチャット連携に対応する分散型ソーシャルプラットフォーム。'
			: 'KNOTIA is a decentralized social platform connecting ActivityPub, Nostr, AT Protocol, Concrnt, Matrix and RSS, plus Linoa, Fluxer and Zulip chat integrations.'}
	/>
</svelte:head>

<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<div class="hero-badges">
				<span class="pill hero-pill"><span class="dot-live"></span> v{latestRelease.version} · Open Source</span>
				<span class="pill">AGPL-3.0</span>
			</div>
			<p class="hero-kicker">{copy.hero.kicker}</p>
			<h1>
				<span>{copy.hero.titleTop}</span>
				<span class="gradient-text">{copy.hero.titleBottom}</span>
			</h1>
			<p class="hero-lead">{copy.hero.lead}</p>
			<div class="hero-actions">
				<a class="btn btn-primary btn-lg" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
					<Icon name="github" size={17} />
					{copy.hero.github}
				</a>
				<a class="btn btn-ghost btn-lg" href="#features">
					{copy.hero.explore}
					<Icon name="arrow-right" size={16} />
				</a>
			</div>
			<div class="hero-meta">
				{#each copy.hero.meta as item (item)}
					<span><Icon name="check" size={13} /> {item}</span>
				{/each}
			</div>
		</div>

		<div class="hero-visual">
			<ProtocolOrbit />
		</div>
	</div>

	<div class="marquee" aria-hidden="true">
		<div class="marquee-track">
			{#each [0, 1] as pass (pass)}
				{#each copy.marquee as item (item + pass)}
					<span class="marquee-item">
						<span class="marquee-star">✦</span>
						{item}
					</span>
				{/each}
			{/each}
		</div>
	</div>
</section>

<section class="stats-strip">
	<div class="container stats-grid">
		{#each copy.stats as stat, i (stat.label)}
			<div class="stat" {@attach reveal({ delay: i * 70 })}>
				<span class="stat-value gradient-text">{stat.value}</span>
				<span class="stat-label">{stat.label}</span>
				<span class="stat-note">{stat.note}</span>
			</div>
		{/each}
	</div>
</section>

<section class="section" id="features">
	<div class="container">
		<SectionHeading eyebrow={copy.features.eyebrow} title={copy.features.title} description={copy.features.desc} />
		<div class="feature-grid">
			{#each copy.features.items as feature, i (feature.title)}
				<article
					class="feature-card"
					{@attach reveal({ delay: (i % 3) * 90 })}
					{@attach spotlight()}
				>
					<div class="feature-top">
						<span class="feature-icon"><Icon name={feature.icon} size={22} /></span>
						<span class="feature-tag">{feature.tag}</span>
					</div>
					<h3>{feature.title}</h3>
					<p>{feature.desc}</p>
				</article>
			{/each}
		</div>
		<div class="section-more">
			<a class="link-arrow" href={resolve('/features')}>
				{copy.features.all}
				<Icon name="arrow-right" size={15} />
			</a>
		</div>
	</div>
</section>

<section class="section chat-section" id="chat">
	<div class="container">
		<SectionHeading eyebrow={copy.chat.eyebrow} title={copy.chat.title} description={copy.chat.desc} />
		<div class="chat-grid">
			{#each copy.chat.items as item, i (item.name)}
				<article class="chat-card" {@attach reveal({ delay: i * 80 })}>
					<div class="chat-head">
						<span class="feature-icon"><Icon name="message" size={22} /></span>
						<div>
							<h3>{item.name}</h3>
							<span class="chat-tag">{item.tag}</span>
						</div>
					</div>
					<p class="chat-desc">{item.desc}</p>
					<ul class="chat-caps">
						{#each item.capabilities as cap (cap)}
							<li><Icon name="check" size={13} /><span>{cap}</span></li>
						{/each}
					</ul>
					<div class="chat-limits">
						<strong>{i18n.locale === 'ja' ? '制限・注意' : 'Limits & notes'}</strong>
						<ul>
							{#each item.limits as limit (limit)}
								<li><Icon name="lock" size={12} /><span>{limit}</span></li>
							{/each}
						</ul>
					</div>
				</article>
			{/each}
		</div>
		<p class="chat-note"><Icon name="shield" size={14} /><span>{copy.chat.note}</span></p>
	</div>
</section>

<section class="section demo-section">
	<div class="container">
		<CrosspostDemo />
	</div>
</section>

<section class="section arch-section" id="architecture">
	<div class="container arch-grid">
		<div class="arch-intro" {@attach reveal()}>
			<span class="eyebrow">{copy.arch.eyebrow}</span>
			<h2>{copy.arch.title}</h2>
			<p class="lead">{copy.arch.desc}</p>
			<ul class="arch-points">
				{#each copy.arch.points as point (point)}
					<li><span class="check-badge"><Icon name="check" size={12} /></span>{point}</li>
				{/each}
			</ul>
			<a class="btn btn-ghost" href={resolve('/docs')}>
				<Icon name="book" size={16} />
				{copy.arch.cta}
			</a>
		</div>
		<div class="arch-visual" {@attach reveal({ delay: 120 })}>
			<ArchitectureFlow />
		</div>
	</div>
</section>

<section class="section principles-section">
	<div class="container">
		<SectionHeading eyebrow={copy.principles.eyebrow} title={copy.principles.title} description={copy.principles.desc} />
		<div class="principles-grid">
			{#each copy.principles.items as principle, i (principle.num)}
				<article class="principle-card" {@attach reveal({ delay: (i % 3) * 80 })}>
					<span class="principle-num">{principle.num}</span>
					<h3>{principle.title}</h3>
					<p>{principle.desc}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section protocols-section">
	<div class="container">
		<SectionHeading eyebrow={copy.protocols.eyebrow} title={copy.protocols.title} description={copy.protocols.desc} />
		<div class="protocol-grid">
			{#each protocols as protocol, i (protocol.id)}
				<a
					class="protocol-card"
					href={`${resolve('/protocols')}#${protocol.id}`}
					style={`--pcolor:${protocol.color};--psoft:${protocol.soft}`}
					{@attach reveal({ delay: (i % 4) * 60 })}
				>
					<div class="protocol-head">
						<ProtocolMark {protocol} />
						<div>
							<h3>{protocol.name}</h3>
							<span class="protocol-tagline">{protocol.tagline[i18n.locale]}</span>
						</div>
						<span class="protocol-status">{protocol.statusLabel[i18n.locale]}</span>
					</div>
					<p>{protocol.description[i18n.locale]}</p>
					<div class="protocol-caps">
						{#each protocol.capabilities[i18n.locale].slice(0, 3) as cap (cap)}
							<span>{cap}</span>
						{/each}
					</div>
					<span class="protocol-more">
						{copy.common.learnMore}
						<Icon name="arrow-right" size={14} />
					</span>
				</a>
			{/each}
		</div>
		<div class="section-more">
			<a class="link-arrow" href={resolve('/protocols')}>
				{copy.protocols.all}
				<Icon name="arrow-right" size={15} />
			</a>
		</div>
	</div>
</section>

<section class="section updates-section">
	<div class="container">
		<div class="updates-head">
			<SectionHeading
				align="left"
				eyebrow={copy.updates.eyebrow}
				title={copy.updates.title}
				description={copy.updates.desc}
			/>
			<a class="link-arrow updates-all" href={resolve('/updates')}>
				{copy.updates.all}
				<Icon name="arrow-right" size={15} />
			</a>
		</div>
		<div class="release-grid">
			{#each latestReleases as release, i (release.version)}
				<a
					class="release-card"
					href={`${resolve('/updates')}#v${release.version}`}
					{@attach reveal({ delay: i * 80 })}
				>
					<div class="release-meta">
						<span class="release-version">v{release.version}</span>
						<time>{releaseDate(release, i18n.locale)}</time>
					</div>
					<h3>{release.title}</h3>
					<p>{release.summary}</p>
					<span class="release-more">
						{copy.common.learnMore}
						<Icon name="arrow-right" size={14} />
					</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section cta-section">
	<div class="container">
		<div class="cta-panel" {@attach reveal()}>
			<div class="cta-glow" aria-hidden="true"></div>
			<div class="cta-copy">
				<span class="eyebrow">{copy.cta.eyebrow}</span>
				<h2>{copy.cta.title}</h2>
				<p>{copy.cta.desc}</p>
				<div class="cta-actions">
					<a class="btn btn-primary btn-lg" href={resolve('/self-host')}>
						<Icon name="server" size={17} />
						{copy.cta.guide}
					</a>
					<a class="btn btn-ghost btn-lg" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
						<Icon name="github" size={17} />
						{copy.cta.github}
					</a>
				</div>
			</div>
			<div class="cta-code">
				<CodeBlock code={copy.cta.code} label={copy.cta.codeLabel} />
			</div>
		</div>
	</div>
</section>

<style>
	/* ---------- Hero ---------- */
	.hero {
		position: relative;
		padding: 76px 0 0;
		overflow: hidden;
	}
	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
		align-items: center;
		gap: 36px;
		padding-bottom: 64px;
	}
	.hero-copy {
		position: relative;
		z-index: 2;
	}
	.hero-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 7px;
		margin-bottom: 20px;
	}
	.hero-pill {
		color: var(--text-soft);
	}
	.hero-kicker {
		margin: 0 0 12px;
		font-size: 11.5px;
		font-weight: 800;
		letter-spacing: 0.22em;
		color: var(--accent-3);
	}
	.hero h1 {
		font-size: clamp(1.9rem, 3.9vw, 3.1rem);
		line-height: 1.12;
		letter-spacing: -0.045em;
		font-weight: 850;
	}
	.hero h1 span {
		display: block;
	}
	.hero-lead {
		max-width: 560px;
		margin-top: 22px;
		color: var(--muted);
		font-size: clamp(0.95rem, 1.4vw, 1.05rem);
		line-height: 1.85;
		text-wrap: pretty;
	}
	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 30px;
	}
	.hero-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
		margin-top: 22px;
		color: var(--muted);
		font-size: 11.5px;
		font-weight: 600;
	}
	.hero-meta span {
		display: inline-flex;
		align-items: center;
		gap: 5px;
	}
	.hero-meta :global(svg) {
		color: var(--ok);
	}
	.hero-visual {
		position: relative;
		z-index: 1;
		animation: hero-in 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}
	@keyframes hero-in {
		from {
			opacity: 0;
			transform: scale(0.94) translateY(16px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	/* ---------- Marquee ---------- */
	.marquee {
		position: relative;
		border-top: 1px solid var(--border-soft);
		border-bottom: 1px solid var(--border-soft);
		padding: 15px 0;
		overflow: hidden;
		background: color-mix(in srgb, var(--bg-elev) 34%, transparent);
		mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
	}
	.marquee-track {
		display: flex;
		width: max-content;
		animation: marquee 38s linear infinite;
	}
	.marquee:hover .marquee-track {
		animation-play-state: paused;
	}
	.marquee-item {
		display: inline-flex;
		align-items: center;
		gap: 22px;
		padding-right: 22px;
		font-size: 11px;
		font-weight: 750;
		letter-spacing: 0.16em;
		color: var(--muted);
		white-space: nowrap;
	}
	.marquee-star {
		color: var(--accent-3);
		font-size: 12px;
	}

	/* ---------- Stats ---------- */
	.stats-strip {
		padding: 44px 0 0;
	}
	.stats-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1px;
		background: var(--border);
		border: 1px solid var(--border);
		border-radius: 20px;
		overflow: hidden;
		box-shadow: var(--shadow-sm);
	}
	.stat {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 24px 22px;
		background: color-mix(in srgb, var(--bg-elev) 92%, transparent);
	}
	.stat-value {
		font-size: clamp(1.7rem, 3vw, 2.3rem);
		font-weight: 850;
		letter-spacing: -0.04em;
		line-height: 1.1;
	}
	.stat-label {
		font-size: 12.5px;
		font-weight: 700;
		color: var(--text-soft);
	}
	.stat-note {
		font-size: 10.5px;
		line-height: 1.5;
		color: var(--muted);
	}

	/* ---------- Features ---------- */
	.feature-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}
	.feature-card {
		position: relative;
		padding: 24px;
		border-radius: 20px;
		border: 1px solid var(--border);
		background: linear-gradient(150deg, color-mix(in srgb, var(--bg-elev) 94%, transparent), color-mix(in srgb, var(--bg-elev-2) 54%, transparent));
		overflow: hidden;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease,
			box-shadow 0.25s ease;
	}
	.feature-card::before {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--accent-2) 13%, transparent), transparent 65%);
		opacity: 0;
		transition: opacity 0.25s ease;
		pointer-events: none;
	}
	.feature-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 35%, var(--border));
		transform: translateY(-4px);
		box-shadow: 0 18px 44px color-mix(in srgb, var(--accent-2) 10%, transparent);
	}
	.feature-card:hover::before {
		opacity: 1;
	}
	.feature-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		margin-bottom: 18px;
	}
	.feature-icon {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 13px;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 22%, transparent);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
	}
	.feature-tag {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--muted);
		letter-spacing: 0.02em;
	}
	.feature-card h3 {
		margin-bottom: 10px;
		font-size: 16.5px;
		letter-spacing: -0.025em;
		line-height: 1.35;
	}
	.feature-card p {
		color: var(--muted);
		font-size: 13px;
		line-height: 1.75;
	}
	.section-more {
		display: flex;
		justify-content: center;
		margin-top: 34px;
	}

	/* ---------- Chat integrations ---------- */
	.chat-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}
	.chat-card {
		display: flex;
		flex-direction: column;
		padding: 24px;
		border-radius: 20px;
		border: 1px solid var(--border);
		background: linear-gradient(150deg, color-mix(in srgb, var(--bg-elev) 94%, transparent), color-mix(in srgb, var(--bg-elev-2) 54%, transparent));
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}
	.chat-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 35%, var(--border));
		transform: translateY(-3px);
	}
	.chat-head {
		display: flex;
		align-items: center;
		gap: 13px;
		margin-bottom: 15px;
	}
	.chat-head .feature-icon {
		margin: 0;
		flex: none;
	}
	.chat-head h3 {
		font-size: 17px;
		letter-spacing: -0.025em;
	}
	.chat-tag {
		display: block;
		margin-top: 3px;
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--muted);
	}
	.chat-desc {
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.7;
		margin-bottom: 14px;
	}
	.chat-caps,
	.chat-limits ul {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 7px;
	}
	.chat-caps {
		padding-top: 13px;
		border-top: 1px solid var(--border-soft);
	}
	.chat-caps li,
	.chat-limits li {
		display: flex;
		align-items: flex-start;
		gap: 7px;
		font-size: 11.5px;
		line-height: 1.55;
		color: var(--text-soft);
	}
	.chat-caps li :global(svg) {
		color: var(--ok);
		flex: none;
		margin-top: 2px;
	}
	.chat-limits {
		margin-top: 14px;
		padding: 11px 12px;
		border-radius: 12px;
		border: 1px solid color-mix(in srgb, #f59e0b 28%, var(--border));
		background: color-mix(in srgb, #f59e0b 7%, transparent);
	}
	.chat-limits strong {
		display: block;
		margin-bottom: 7px;
		font-size: 10.5px;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: #fbbf24;
	}
	.chat-limits li {
		color: var(--muted);
	}
	.chat-limits li :global(svg) {
		color: #fbbf24;
		flex: none;
		margin-top: 1px;
	}
	.chat-note {
		display: flex;
		align-items: flex-start;
		gap: 8px;
		max-width: 760px;
		margin: 20px auto 0;
		font-size: 11.5px;
		line-height: 1.65;
		color: var(--muted);
		text-align: left;
	}
	.chat-note :global(svg) {
		color: var(--ok);
		flex: none;
		margin-top: 2px;
	}
	@media (max-width: 900px) {
		.chat-grid {
			grid-template-columns: 1fr;
		}
	}

	/* ---------- Demo ---------- */
	.demo-section {
		padding-top: 24px;
	}

	/* ---------- Architecture ---------- */
	.arch-section {
		border-top: 1px solid var(--border-soft);
		border-bottom: 1px solid var(--border-soft);
		background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-elev) 28%, transparent), transparent);
	}
	.arch-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
		gap: 56px;
		align-items: start;
	}
	.arch-intro {
		position: sticky;
		top: 100px;
	}
	.arch-intro h2 {
		margin: 14px 0 0;
		font-size: clamp(1.8rem, 3.3vw, 2.6rem);
		line-height: 1.15;
		letter-spacing: -0.04em;
		white-space: pre-line;
	}
	.arch-intro .lead {
		margin-top: 16px;
	}
	.arch-points {
		list-style: none;
		margin: 24px 0 26px;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 11px;
	}
	.arch-points li {
		display: flex;
		align-items: flex-start;
		gap: 9px;
		font-size: 13px;
		color: var(--text-soft);
		line-height: 1.55;
	}
	.check-badge {
		display: grid;
		place-items: center;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: color-mix(in srgb, var(--ok) 13%, transparent);
		color: var(--ok);
		border: 1px solid color-mix(in srgb, var(--ok) 25%, transparent);
		flex: none;
		margin-top: 0;
	}

	/* ---------- Principles ---------- */
	.principles-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.principle-card {
		position: relative;
		padding: 24px;
		border-radius: 18px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 78%, transparent);
		transition:
			border-color 0.22s ease,
			transform 0.22s ease;
	}
	.principle-card:hover {
		border-color: color-mix(in srgb, var(--accent) 34%, var(--border));
		transform: translateY(-3px);
	}
	.principle-num {
		display: block;
		margin-bottom: 16px;
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 700;
		color: var(--accent-3);
		letter-spacing: 0.08em;
	}
	.principle-card h3 {
		font-size: 16px;
		margin-bottom: 8px;
	}
	.principle-card p {
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.7;
	}

	/* ---------- Protocols ---------- */
	.protocols-section {
		background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-elev) 24%, transparent));
	}
	.protocol-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 13px;
	}
	.protocol-card {
		display: flex;
		flex-direction: column;
		gap: 11px;
		padding: 20px;
		border-radius: 18px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 86%, transparent);
		text-decoration: none;
		transition:
			border-color 0.22s ease,
			transform 0.22s ease,
			box-shadow 0.22s ease;
	}
	.protocol-card:hover {
		border-color: color-mix(in srgb, var(--pcolor) 48%, var(--border));
		transform: translateY(-4px);
		box-shadow: 0 16px 36px color-mix(in srgb, var(--pcolor) 12%, transparent);
	}
	.protocol-head {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.protocol-head > div {
		min-width: 0;
	}
	.protocol-head h3 {
		font-size: 14.5px;
		letter-spacing: -0.02em;
		line-height: 1.25;
	}
	.protocol-tagline {
		display: block;
		font-size: 10px;
		color: var(--muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.protocol-status {
		margin-left: auto;
		font-size: 9.5px;
		font-weight: 700;
		color: var(--pcolor);
		background: var(--psoft);
		border-radius: 999px;
		padding: 2px 7px;
		white-space: nowrap;
	}
	.protocol-card p {
		flex: 1;
		font-size: 11.5px;
		line-height: 1.65;
		color: var(--muted);
		display: -webkit-box;
		-webkit-line-clamp: 4;
		line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.protocol-caps {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
	}
	.protocol-caps span {
		font-size: 9.5px;
		padding: 2px 6px;
		border-radius: 5px;
		background: var(--bg);
		border: 1px solid var(--border-soft);
		color: var(--text-soft);
		white-space: nowrap;
	}
	.protocol-more {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		font-size: 11px;
		font-weight: 700;
		color: var(--pcolor);
		margin-top: 2px;
	}

	/* ---------- Updates ---------- */
	.updates-head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 32px;
	}
	.updates-head :global(.section-head) {
		margin-bottom: 0;
	}
	.updates-all {
		flex: none;
		padding-bottom: 6px;
	}
	.release-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.release-card {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 22px;
		border-radius: 18px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 78%, transparent);
		text-decoration: none;
		transition:
			border-color 0.22s ease,
			transform 0.22s ease,
			background 0.22s ease;
	}
	.release-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 38%, var(--border));
		transform: translateY(-3px);
		background: var(--bg-elev);
	}
	.release-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
	}
	.release-version {
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 700;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 10%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 20%, transparent);
		border-radius: 6px;
		padding: 2px 7px;
	}
	.release-meta time {
		font-size: 10.5px;
		color: var(--muted);
	}
	.release-card h3 {
		font-size: 14px;
		line-height: 1.45;
		letter-spacing: -0.015em;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.release-card p {
		flex: 1;
		font-size: 11.5px;
		line-height: 1.65;
		color: var(--muted);
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.release-more {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		font-size: 11px;
		font-weight: 700;
		color: var(--accent-2);
	}

	/* ---------- CTA ---------- */
	.cta-section {
		padding-top: 40px;
	}
	.cta-panel {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
		gap: 32px;
		align-items: center;
		padding: 42px;
		border-radius: 26px;
		border: 1px solid color-mix(in srgb, var(--accent-2) 30%, var(--border));
		background:
			linear-gradient(135deg, color-mix(in srgb, var(--accent) 10%, var(--bg-elev)), var(--bg-elev) 48%, color-mix(in srgb, var(--accent-3) 8%, var(--bg-elev)));
		overflow: hidden;
		box-shadow: var(--shadow);
	}
	.cta-glow {
		position: absolute;
		right: -80px;
		top: -140px;
		width: 420px;
		height: 420px;
		border-radius: 50%;
		background: radial-gradient(circle, color-mix(in srgb, var(--accent-2) 24%, transparent), transparent 68%);
		filter: blur(18px);
		pointer-events: none;
	}
	.cta-copy {
		position: relative;
		z-index: 1;
	}
	.cta-copy h2 {
		margin: 12px 0 0;
		font-size: clamp(1.75rem, 3.2vw, 2.5rem);
		letter-spacing: -0.04em;
	}
	.cta-copy p {
		margin-top: 14px;
		max-width: 480px;
		color: var(--muted);
		font-size: 13.5px;
		line-height: 1.75;
	}
	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 24px;
	}
	.cta-code {
		position: relative;
		z-index: 1;
	}

	/* ---------- Responsive ---------- */
	@media (max-width: 1020px) {
		.hero-grid {
			grid-template-columns: 1fr;
			gap: 28px;
			padding-bottom: 48px;
		}
		.hero-copy {
			text-align: center;
		}
		.hero-badges,
		.hero-actions,
		.hero-meta {
			justify-content: center;
		}
		.hero-lead {
			margin-left: auto;
			margin-right: auto;
		}
		.hero-visual {
			max-width: 500px;
			width: 100%;
			margin: 0 auto;
		}
		.protocol-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.arch-grid {
			grid-template-columns: 1fr;
			gap: 32px;
		}
		.arch-intro {
			position: static;
		}
	}
	@media (max-width: 860px) {
		.stats-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.feature-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.principles-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.release-grid {
			grid-template-columns: 1fr;
		}
		.cta-panel {
			grid-template-columns: 1fr;
			padding: 30px;
		}
		.updates-head {
			flex-direction: column;
			align-items: flex-start;
			gap: 14px;
		}
	}
	@media (max-width: 620px) {
		.hero {
			padding-top: 46px;
		}
		.hero h1 {
			font-size: clamp(1.75rem, 8vw, 2.4rem);
		}
		.hero-actions .btn {
			flex: 1 1 auto;
		}
		.feature-grid,
		.principles-grid {
			grid-template-columns: 1fr;
		}
		.protocol-grid {
			grid-template-columns: 1fr;
		}
		.arch-intro h2 {
			white-space: normal;
		}
		.cta-panel {
			padding: 24px 18px;
			border-radius: 20px;
		}
		.stat {
			padding: 18px 16px;
		}
		.hero-meta {
			gap: 10px 14px;
		}
	}
</style>
