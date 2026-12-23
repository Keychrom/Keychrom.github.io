<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions.ts';
	import Icon from '#lib/components/Icon.svelte';


	const copy = $derived(
		i18n.locale === 'ja'
			? {
					eyebrow: 'FEATURES',
					titleTop: 'マルチプロトコルを、',
					titleBottom: 'ひとつの体験へ。',
					lead: '複数のネットワークを横断するタイムラインから、プロトコルごとの制限を守る投稿、削除の伝播、サンドボックス化されたプラグインまで。KNOTIA の機能をまとめて紹介します。',
					open: 'KNOTIAを開く',
					guide: 'セルフホストガイド',
					jump: [
						{ id: 'timeline', label: 'タイムライン' },
						{ id: 'composer', label: '投稿・メディア' },
						{ id: 'interop', label: '相互運用' },
						{ id: 'chat', label: 'チャット連携' },
						{ id: 'identity', label: 'ID・安全' },
						{ id: 'platform', label: 'プラットフォーム' }
					],
					groups: [
						{
							id: 'timeline',
							eyebrow: 'TIMELINE & DISCOVERY',
							title: 'すべてのネットワークを、ひとつの流れで。',
							desc: 'プロトコルごとに分断されていた投稿を、KNOTIA のタイムラインで横断的に閲覧できます。',
							items: [
								{
									icon: 'layers' as const,
									title: '統合タイムライン',
									desc: 'KNOTIA、ActivityPub、Nostr、AT Protocol、Concrnt、Matrix、RSS / Atom を同じ流れに表示。',
									points: [
										'投稿先・プロトコル別のフィルター',
										'カスタム連合タイムラインタブの作成・並び替え',
										'新着 N 件のピル、自動無限スクロール、引っ張って更新',
										'タイムラインの読了位置を記憶'
									]
								},
								{
									icon: 'compass' as const,
									title: '発見と検索',
									desc: '投稿・アカウント・ハッシュタグを横断検索し、いま話題のトピックを見つけられます。',
									points: [
										'投稿・アカウント・タグの統合検索',
										'トレンド上位 5 件、ハッシュタグページ',
										'プライベートなユーザーリスト、保存した検索',
										'フィードごとのキーワードフィルター'
									]
								},
								{
									icon: 'bell' as const,
									title: '通知センター',
									desc: '複数プロトコルから届く反応を、種類別・グループ別に整理して確認できます。',
									points: [
										'返信・メンション・いいね・フォロー・引用などの種類別タブ',
										'同じ投稿への反応をグループ化',
										'プロトコル別フィルターと未読管理',
										'個別既読・グループ既読'
									]
								}
							]
						},
						{
							id: 'composer',
							eyebrow: 'COMPOSER & MEDIA',
							title: '届けたい先に合わせて、自由に書く。',
							desc: 'ひとつの投稿画面から複数プロトコルへ。各サービスの制限を可視化し、破らずに届けます。',
							items: [
								{
									icon: 'feather' as const,
									title: 'マルチターゲット投稿',
									desc: 'KNOTIA / ActivityPub / Nostr / AT Protocol / Concrnt / Matrix から投稿先を複数選択できます。',
									points: [
										'AT Protocol 300 graphemes / 3000 bytes・画像最大4枚、Nostr 32 KiB などの上限表示',
										'Markdown / MFM サブセットのプレビュー',
										'下書きの自動保存と復元',
										'投稿は失敗時のみ結果を表示'
									]
								},
								{
									icon: 'image' as const,
									title: 'メディアと ALT',
									desc: '画像・動画・音声をドラッグ＆ドロップまたは貼り付けで添付。すべてのメディアに説明を付けられます。',
									points: [
										'最大 25 MiB、画像 / MP4 / WebM / MP3',
										'ALT テキスト編集 UI（文字数カウンター付き）',
										'ライトボックスのズーム・スワイプ・ピンチ操作',
										'ローカルディスク / S3 互換ストレージ、メディアライブラリ'
									]
								},
								{
									icon: 'repeat' as const,
									title: '投稿と編集',
									desc: '返信、引用、投票、編集履歴、予約投稿まで、日常の投稿に必要な機能を揃えています。',
									points: [
										'スレッド表示（祖先チェーン + 返信ツリー）',
										'引用投稿（公開範囲を元投稿より広げない）',
										'編集履歴と任意の編集期限',
										'下書き・予約投稿とバックグラウンド公開'
									]
								}
							]
						},
						{
							id: 'interop',
							eyebrow: 'INTEROPERABILITY',
							title: 'プロトコルを越えて、正しく届ける。',
							desc: '単なる表示の統合ではなく、投稿・反応・削除・移行まで各プロトコルの仕様に沿って橋渡しします。',
							items: [
								{
									icon: 'send' as const,
									title: 'クロスポストと削除伝播',
									desc: '投稿時に各プロトコルの ID を自動登録。削除時は対応するプロトコルへ削除を伝えます。',
									points: [
										'Nostr: NIP-09 kind 5（ブラウザー署名）',
										'AT Protocol: PDS の deleteRecord',
										'Concrnt: クライアント署名の delete',
										'Matrix: redaction / クロスポスト管理ハブ'
									]
								},
								{
									icon: 'heart' as const,
									title: 'プラットフォーム別リアクション',
									desc: 'KNOTIA のいいねを基準に、ホバーで各サービスごとの内訳を表示します。',
									points: [
										'ActivityPub の Like / EmojiReact（Misskey・Akkoma）',
										'Concrnt のリアクション同期・Nostr kind 7',
										'カスタム絵文字 URL の表示',
										'再クリックで取り消し（Undo / NIP-09）'
									]
								},
								{
									icon: 'plug' as const,
									title: 'アダプタープラグイン',
									desc: '外部 HTTP / JSON プラグインで独自プロトコルを追加。管理画面から安全に運用できます。',
									points: [
										'プライベートネットワーク接続を既定で拒否',
										'ケイパビリティ許可リストと毎分レート上限',
										'連続失敗時のサーキットブレーカー',
										'再起動なしのホットスワップと状態リセット'
									]
								}
							]
						},
						{
							id: 'chat',
							eyebrow: 'EXTERNAL CHAT INTEGRATIONS',
							title: 'Linoa・Fluxer・Zulip と、メッセージ画面でつながる。',
							desc: 'KNOTIA の3ペイン・メッセージワークスペースから外部チャットを管理。未読バッジ・新着通知・送信失敗時の再送に対応し、接続方式・できること・制限をプロバイダーごとに明示します。',
							items: [
								{
									icon: 'message' as const,
									title: 'Linoa 連携',
									desc: 'OAuth 2.0 PKCE で Linoa にログインし、コミュニティ・チャンネル・招待・メンバー・メッセージを管理します。',
									points: [
										'接続: サーバー URL + public OAuth クライアント ID（PKCE・リダイレクト URI 登録）',
										'コミュニティ作成・編集・削除、参加／退出、チャンネル管理',
										'招待コードの発行・失効、メンバー一覧、メッセージ送信・削除',
										'制限: E2EE の個人 DM は対象外。認証情報はサーバー側に保存'
									]
								},
								{
									icon: 'message' as const,
									title: 'Fluxer 連携',
									desc: 'Bot トークンまたはユーザーセッショントークンで Fluxer に接続し、Discord 互換のサーバーを管理します。',
									points: [
										'接続: サーバー URL + Bot / ユーザーセッショントークン（/.well-known/fluxer で API 解決）',
										'サーバー一覧・作成・編集・削除、テキストチャンネル管理、メッセージ・招待・メンバー',
										'公開サーバーの検索と招待コードによる参加',
										'制限: OAuth スコープの制約によりトークン認証。サーバー作成・招待参加はユーザートークンが必要。Bot は退出・トピック操作不可'
									]
								},
								{
									icon: 'message' as const,
									title: 'Zulip 連携',
									desc: 'メールアドレスと API キー（HTTP Basic 認証）で Zulip に接続し、ストリームとトピックの会話を扱います。',
									points: [
										'接続: サーバー URL + メールアドレス + API キー',
										'参加中ストリームの一覧・検索・作成・名前／説明の編集・アーカイブ',
										'トピック一覧・絞り込み、トピック指定送信、メッセージ削除',
										'制限: Organization の検索・参加・退出・招待・コミュニティ管理は非対応。操作可否はサーバーのバージョンと権限に依存'
									]
								}
							]
						},
						{
							id: 'identity',
							eyebrow: 'IDENTITY, PRIVACY & SAFETY',
							title: 'ユーザーが主であり、プライバシーを犠牲にしない。',
							desc: '外部 ID は従属物ではなく、所有証明で結ばれた独立したアイデンティティです。公開範囲は決して広げません。',
							items: [
								{
									icon: 'key' as const,
									title: 'アイデンティティと鍵',
									desc: '各プロトコルの ID を証明付きでリンクし、秘密情報は可能な限りクライアント側に置きます。AT Protocol は Bluesky の OAuth ログインで Identity と PDS セッションを自動作成します。',
									points: [
										'ActivityPub: プロフィールチャレンジ検証',
										'Nostr: 署名 / NIP-05 / NIP-07 / NIP-46',
										'AT Protocol: did:plc / did:web・独自ドメインハンドル',
										'AT Protocol: Bluesky OAuth（DPoP + PKCE + PAR）・Identity 自動リンク・PDS セッション',
										'Concrnt サブキー、Matrix トークンはブラウザー保持'
									]
								},
								{
									icon: 'shield' as const,
									title: 'Privacy by Design',
									desc: '公開範囲は public < unlisted < followers < mentioned < private の順で厳しくなります。',
									points: [
										'変換先が表現できない公開範囲は配信を拒否',
										'引用・返信でも元投稿より範囲を広げない',
										'ミュート・ブロック、ローカル DM（1:1 / グループ）',
										'アカウント移行（Move）と旧アカウントの保護'
									]
								},
								{
									icon: 'sliders' as const,
									title: '管理とモデレーション',
									desc: 'セルフホストインスタンスの運用に必要な管理機能を標準搭載しています。',
									points: [
										'通報の確認・対応、投稿削除、アカウント停止',
										'監査ログ、ロール管理（最後の管理者を保護）',
										'連合ポリシー（許可 / ブロックリスト）',
										'配送キュー・デッドレターの可視化'
									]
								}
							]
						},
						{
							id: 'platform',
							eyebrow: 'PLATFORM & DEVELOPERS',
							title: 'どこでも動き、誰でも拡張できる。',
							desc: '単一バイナリのセルフホストから PWA・API・SDK まで、オープンなエコシステムを提供します。',
							items: [
								{
									icon: 'cloud' as const,
									title: 'PWA とモバイル',
									desc: 'インストール可能な PWA として動作し、スマホでもネイティブに近い操作感を実現します。',
									points: [
										'アプリシェルのキャッシュとオフラインフォールバック',
										'Web Share Target で外部アプリから共有',
										'下部ナビ、ドロワー、post FAB、safe-area 対応',
										'テーマ・アクセントカラー・文字サイズ・コンパクト表示'
									]
								},
								{
									icon: 'code' as const,
									title: 'REST API と SDK',
									desc: 'すべての主要機能を API から利用でき、TypeScript SDK で素早くクライアントを構築できます。',
									points: [
										'REST API v1 + Bearer API トークン + SSE',
										'OpenAPI 3.1 と自己完結型 /api/docs',
										'TypeScript SDK（@knotia/sdk）',
										'WebSocket 的なリアルタイム更新は SSE で提供'
									]
								},
								{
									icon: 'server' as const,
									title: 'セルフホスト',
									desc: 'Go のモジュラーモノリスを 1 つのバイナリ / コンテナで運用できます。',
									points: [
										'Docker Compose、Cloudflare Tunnel、Caddy / Nginx',
										'JSON スナップショットまたは PostgreSQL 永続化',
										'ローカル / S3 互換メディアストレージ',
										'パスキー（WebAuthn）と API トークン認証'
									]
								}
							]
						}
					]
				}
			: {
					eyebrow: 'FEATURES',
					titleTop: 'Multi-protocol,',
					titleBottom: 'one experience.',
					lead: 'From a timeline that crosses networks to posts that respect each protocol’s limits, deletion propagation and sandboxed plugins — here is what KNOTIA can do.',
					open: 'Open KNOTIA',
					guide: 'Self-hosting guide',
					jump: [
						{ id: 'timeline', label: 'Timeline' },
						{ id: 'composer', label: 'Composer & media' },
						{ id: 'interop', label: 'Interop' },
						{ id: 'chat', label: 'Chat integrations' },
						{ id: 'identity', label: 'Identity & safety' },
						{ id: 'platform', label: 'Platform' }
					],
					groups: [
						{
							id: 'timeline',
							eyebrow: 'TIMELINE & DISCOVERY',
							title: 'Every network in one stream.',
							desc: 'Bring posts that were split across protocols into a single KNOTIA timeline.',
							items: [
								{
									icon: 'layers' as const,
									title: 'Unified timeline',
									desc: 'Read KNOTIA, ActivityPub, Nostr, AT Protocol, Concrnt, Matrix and RSS / Atom together.',
									points: [
										'Filters by destination and protocol',
										'Custom federation timeline tabs you can reorder',
										'New-posts pill, auto infinite scroll, pull to refresh',
										'Remembered read position per view'
									]
								},
								{
									icon: 'compass' as const,
									title: 'Discovery and search',
									desc: 'Search posts, accounts and hashtags across protocols and find what is trending now.',
									points: [
										'Unified post, account and tag search',
										'Top 5 trends and dedicated hashtag pages',
										'Private lists and saved searches',
										'Per-feed keyword filters'
									]
								},
								{
									icon: 'bell' as const,
									title: 'Notification center',
									desc: 'Reactions arriving from multiple protocols are grouped by type and thread.',
									points: [
										'Type tabs for replies, mentions, likes, follows and quotes',
										'Grouped reactions to the same post',
										'Protocol filters and unread management',
										'Individual or group mark-as-read'
									]
								}
							]
						},
						{
							id: 'composer',
							eyebrow: 'COMPOSER & MEDIA',
							title: 'Write once, deliver properly.',
							desc: 'Compose for multiple protocols from one modal while respecting each service’s limits.',
							items: [
								{
									icon: 'feather' as const,
									title: 'Multi-target composer',
									desc: 'Pick multiple destinations among KNOTIA, ActivityPub, Nostr, AT Protocol, Concrnt and Matrix.',
									points: [
										'Per-protocol limits such as AT 300 graphemes / 3000 bytes + up to 4 images, and Nostr 32 KiB',
										'Markdown / MFM subset preview',
										'Auto-saved and restorable drafts',
										'Post results appear only on failure'
									]
								},
								{
									icon: 'image' as const,
									title: 'Media and ALT',
									desc: 'Attach images, video and audio with drag-and-drop or paste, with descriptions for every attachment.',
									points: [
										'Up to 25 MiB; JPEG / PNG / GIF / WebP / MP4 / WebM / MP3',
										'ALT editor with a character counter',
										'Lightbox zoom, swipe and pinch gestures',
										'Local disk or S3-compatible storage, media library'
									]
								},
								{
									icon: 'repeat' as const,
									title: 'Posts and editing',
									desc: 'Replies, quotes, polls, edit history and scheduled posts are built in.',
									points: [
										'Thread view with ancestor chain and reply tree',
										'Quote posts that never widen visibility',
										'Edit history and configurable edit windows',
										'Drafts, scheduled publishing and background delivery'
									]
								}
							]
						},
						{
							id: 'interop',
							eyebrow: 'INTEROPERABILITY',
							title: 'Across protocols, delivered correctly.',
							desc: 'Not just merged views: posts, reactions, deletion and migration follow each protocol’s own rules.',
							items: [
								{
									icon: 'send' as const,
									title: 'Crossposting and deletion',
									desc: 'Remote IDs are registered when publishing, and deletion propagates to supported protocols.',
									points: [
										'Nostr: NIP-09 kind 5 signed in the browser',
										'AT Protocol: PDS deleteRecord',
										'Concrnt: client-signed delete document',
										'Matrix: redaction / crosspost management hub'
									]
								},
								{
									icon: 'heart' as const,
									title: 'Per-platform reactions',
									desc: 'Like counts default to KNOTIA; hover to see the breakdown per network.',
									points: [
										'ActivityPub Like / EmojiReact (Misskey, Akkoma)',
										'Concrnt reaction sync and Nostr kind 7',
										'Custom emoji image rendering',
										'Click again to undo (Undo / NIP-09)'
									]
								},
								{
									icon: 'plug' as const,
									title: 'Adapter plugins',
									desc: 'Add your own protocol through external HTTP / JSON plugins managed from the admin console.',
									points: [
										'Private network access denied by default',
										'Capability allowlist and requests-per-minute limit',
										'Circuit breaker after repeated failures',
										'Hot-swap without restart and sandbox reset'
									]
								}
							]
						},
						{
							id: 'chat',
							eyebrow: 'EXTERNAL CHAT INTEGRATIONS',
							title: 'Linoa, Fluxer and Zulip inside the Messages workspace.',
							desc: 'Manage external chat from KNOTIA’s three-pane workspace with unread badges, new-message notifications and send retry, plus each provider’s connection method, capabilities and limits.',
							items: [
								{
									icon: 'message' as const,
									title: 'Linoa integration',
									desc: 'Sign in to Linoa with OAuth 2.0 PKCE and manage communities, channels, invites, members and messages.',
									points: [
										'Connect: server URL + public OAuth client ID (PKCE, redirect URI registration)',
										'Create, edit and delete communities; join and leave; channel management',
										'Issue and revoke invites, view members, send and delete messages',
										'Limits: E2EE personal DMs are out of scope; credentials stay server-side'
									]
								},
								{
									icon: 'message' as const,
									title: 'Fluxer integration',
									desc: 'Connect with a bot token or user session token to manage Discord-compatible servers.',
									points: [
										'Connect: server URL + bot / user session token (API resolved via /.well-known/fluxer)',
										'List, create, edit and delete servers; text channels, messages, invites and members',
										'Discover public servers and join by invite code',
										'Limits: token auth is used due to Fluxer OAuth scopes; server creation and invite joins need a user token; bots cannot leave servers or use topics'
									]
								},
								{
									icon: 'message' as const,
									title: 'Zulip integration',
									desc: 'Connect with email and API key (HTTP Basic auth) to work with streams and topic conversations.',
									points: [
										'Connect: server URL + email address + API key',
										'List, search, create, rename/describe and archive subscribed streams',
										'Topic list and filtering, topic-aware sending and message deletion',
										'Limits: organization discovery, join/leave, invites and community management are not supported; actions depend on server version and permissions'
									]
								}
							]
						},
						{
							id: 'identity',
							eyebrow: 'IDENTITY, PRIVACY & SAFETY',
							title: 'User sovereignty without trading privacy.',
							desc: 'External identities are independent peers joined by proof of ownership. Visibility is never widened.',
							items: [
								{
									icon: 'key' as const,
									title: 'Identity and keys',
									desc: 'Link protocol identities with proofs and keep secrets on the client wherever possible. For AT Protocol, signing in with Bluesky OAuth creates the Identity and PDS session automatically.',
									points: [
										'ActivityPub: profile challenge verification',
										'Nostr: signatures, NIP-05, NIP-07 and NIP-46',
										'AT Protocol: did:plc / did:web and custom-domain handles',
										'AT Protocol: Bluesky OAuth (DPoP + PKCE + PAR), auto-linked Identity and PDS session',
										'Concrnt subkeys and Matrix tokens stay in the browser'
									]
								},
								{
									icon: 'shield' as const,
									title: 'Privacy by Design',
									desc: 'Visibility is ordered public < unlisted < followers < mentioned < private.',
									points: [
										'Delivery is refused when a target cannot represent the visibility',
										'Quotes and replies never widen the source visibility',
										'Mute / block and local DMs (1:1 and groups)',
										'Account move with protection for the old account'
									]
								},
								{
									icon: 'sliders' as const,
									title: 'Admin and moderation',
									desc: 'Everything needed to operate a self-hosted instance ships in the box.',
									points: [
										'Reports, post removal and account suspension',
										'Audit log and role management with last-admin guard',
										'Federation policy with allow / block lists',
										'Delivery queue and dead-letter visibility'
									]
								}
							]
						},
						{
							id: 'platform',
							eyebrow: 'PLATFORM & DEVELOPERS',
							title: 'Runs anywhere, extends by anyone.',
							desc: 'From single-binary self-hosting to PWA, API and SDK — an open ecosystem.',
							items: [
								{
									icon: 'cloud' as const,
									title: 'PWA and mobile',
									desc: 'Installs as a PWA and feels close to native on phones.',
									points: [
										'App-shell cache and offline fallback',
										'Web Share Target from other apps',
										'Bottom navigation, drawer, post FAB and safe-area support',
										'Theme, accent colour, font size and compact mode'
									]
								},
								{
									icon: 'code' as const,
									title: 'REST API and SDK',
									desc: 'Every major capability is available over the API, with a TypeScript SDK for clients.',
									points: [
										'REST API v1, bearer API tokens and SSE',
										'OpenAPI 3.1 and self-contained /api/docs',
										'TypeScript SDK (@knotia/sdk)',
										'Real-time updates over Server-Sent Events'
									]
								},
								{
									icon: 'server' as const,
									title: 'Self-hosting',
									desc: 'Run the Go modular monolith as a single binary or container.',
									points: [
										'Docker Compose, Cloudflare Tunnel, Caddy / Nginx',
										'JSON snapshot or PostgreSQL persistence',
										'Local or S3-compatible media storage',
										'Passkeys (WebAuthn) and API token authentication'
									]
								}
							]
						}
					]
				}
	);
</script>

<svelte:head>
	<title>Features — KNOTIA</title>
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
			<a class="btn btn-primary btn-lg" href={resolve('/self-host')}>
				<Icon name="server" size={17} />
				{copy.guide}
			</a>
		</div>
		<nav class="jump-nav" aria-label={i18n.locale === 'ja' ? '機能カテゴリ' : 'Feature categories'}>
			{#each copy.jump as item (item.id)}
				<a href={`#${item.id}`}>{item.label}</a>
			{/each}
		</nav>
	</div>
</section>

{#each copy.groups as group, groupIndex (group.id)}
	<section class="section feature-group" id={group.id}>
		<div class="container">
			<div class="group-head" {@attach reveal()}>
				<span class="eyebrow">{group.eyebrow}</span>
				<h2>{group.title}</h2>
				<p class="lead">{group.desc}</p>
			</div>
			<div class="group-grid">
				{#each group.items as item, i (item.title)}
					<article class="feature-card" {@attach reveal({ delay: i * 80 })}>
						<span class="feature-icon"><Icon name={item.icon} size={22} /></span>
						<h3>{item.title}</h3>
						<p class="feature-desc">{item.desc}</p>
						<ul>
							{#each item.points as point (point)}
								<li><Icon name="check" size={13} /> <span>{point}</span></li>
							{/each}
						</ul>
					</article>
				{/each}
			</div>
		</div>
	</section>
{/each}

<section class="section features-cta">
	<div class="container">
		<div class="cta-inner" {@attach reveal()}>
			<div>
				<h2>{i18n.locale === 'ja' ? '自分のインスタンスで試す。' : 'Try it on your own instance.'}</h2>
				<p>
					{i18n.locale === 'ja'
						? 'Docker と Compose で自分の KNOTIA を起動し、マルチプロトコルのタイムラインと投稿を試せます。'
						: 'Launch your own KNOTIA with Docker and Compose, then explore the multi-protocol timeline and composer.'}
				</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-primary btn-lg" href={resolve('/self-host')}>
					<Icon name="server" size={17} />
					{copy.guide}
				</a>
				<a class="btn btn-ghost btn-lg" href={resolve('/protocols')}>
					{i18n.locale === 'ja' ? '対応プロトコル' : 'Supported protocols'}
					<Icon name="arrow-right" size={16} />
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.jump-nav {
		display: flex;
		flex-wrap: wrap;
		gap: 7px;
		margin-top: 30px;
	}
	.jump-nav a {
		padding: 6px 12px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 74%, transparent);
		color: var(--muted);
		font-size: 11.5px;
		font-weight: 650;
		text-decoration: none;
		transition:
			color 0.18s ease,
			border-color 0.18s ease,
			background 0.18s ease;
	}
	.jump-nav a:hover {
		color: var(--text);
		border-color: color-mix(in srgb, var(--accent-2) 42%, var(--border));
		background: var(--bg-elev);
	}
	.feature-group {
		padding: 64px 0;
		border-top: 1px solid var(--border-soft);
	}
	.feature-group:nth-of-type(1) {
		border-top: 0;
	}
	.group-head {
		max-width: 680px;
		margin-bottom: 34px;
	}
	.group-head h2 {
		margin-top: 12px;
		font-size: clamp(1.6rem, 3vw, 2.3rem);
		line-height: 1.18;
		letter-spacing: -0.035em;
	}
	.group-head .lead {
		margin-top: 13px;
	}
	.group-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 15px;
	}
	.feature-card {
		display: flex;
		flex-direction: column;
		padding: 24px;
		border-radius: 20px;
		border: 1px solid var(--border);
		background: linear-gradient(150deg, color-mix(in srgb, var(--bg-elev) 92%, transparent), color-mix(in srgb, var(--bg-elev-2) 45%, transparent));
		transition:
			border-color 0.22s ease,
			transform 0.22s ease;
	}
	.feature-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 36%, var(--border));
		transform: translateY(-3px);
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
		margin-bottom: 16px;
	}
	.feature-card h3 {
		font-size: 17px;
		letter-spacing: -0.025em;
		margin-bottom: 8px;
	}
	.feature-desc {
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.7;
		margin-bottom: 14px;
	}
	.feature-card ul {
		list-style: none;
		margin: auto 0 0;
		padding: 14px 0 0;
		border-top: 1px solid var(--border-soft);
		display: flex;
		flex-direction: column;
		gap: 7px;
	}
	.feature-card li {
		display: flex;
		align-items: flex-start;
		gap: 7px;
		font-size: 11.5px;
		line-height: 1.55;
		color: var(--text-soft);
	}
	.feature-card li :global(svg) {
		color: var(--ok);
		flex: none;
		margin-top: 2px;
	}
	.features-cta {
		padding-top: 20px;
	}
	.cta-inner {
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
	.cta-inner h2 {
		font-size: clamp(1.4rem, 2.5vw, 1.9rem);
		letter-spacing: -0.035em;
	}
	.cta-inner p {
		margin-top: 8px;
		color: var(--muted);
		font-size: 13px;
	}
	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	@media (max-width: 900px) {
		.group-grid {
			grid-template-columns: 1fr;
		}
		.feature-card {
			padding: 20px;
		}
	}
	@media (max-width: 560px) {
		.cta-inner {
			padding: 24px 18px;
		}
	}
</style>
