import type { Localized } from '#lib/i18n.svelte.ts';

export interface Protocol {
	id: string;
	name: string;
	glyph: string;
	color: string;
	soft: string;
	status: 'native' | 'federated' | 'bridge' | 'client' | 'read';
	statusLabel: Localized;
	tagline: Localized;
	description: Localized;
	capabilities: Localized<string[]>;
	limits: Localized<string[]>;
	link: string;
}

export const protocols: Protocol[] = [
	{
		id: 'knp',
		name: 'KNP',
		glyph: 'K',
		color: '#8b6cff',
		soft: 'rgba(139, 108, 255, 0.14)',
		status: 'native',
		statusLabel: { ja: 'ネイティブ', en: 'Native' },
		tagline: { ja: 'KNOTIA Network Protocol', en: 'KNOTIA Network Protocol' },
		description: {
			ja: 'KNOTIA 独自のインスタンス間フェデレーションプロトコル。Ed25519 インスタンス鍵、HTTP Signatures、配送リトライ、デッドレター可視化、プライバシー拒否ルールを備えます。',
			en: 'KNOTIA’s own instance-to-instance federation protocol. Ed25519 instance keys, HTTP Signatures, delivery retries, dead-letter visibility and privacy refusal rules.'
		},
		capabilities: {
			ja: ['Ed25519 署名', 'Create / Update / Delete', 'Follow / Accept', 'Like / EmojiReact / Announce', '配送リトライ + デッドレター', '公開範囲の厳密な維持'],
			en: ['Ed25519 signatures', 'Create / Update / Delete', 'Follow / Accept', 'Like / EmojiReact / Announce', 'Retries + dead letters', 'Strict visibility preservation']
		},
		limits: {
			ja: ['KNOTIA インスタンス同士を接続するプロトコルです。'],
			en: ['Connects KNOTIA instances with each other.']
		},
		link: 'https://github.com/Keychrom/KNOTIA/tree/main/specifications/federation'
	},
	{
		id: 'activitypub',
		name: 'ActivityPub',
		glyph: 'A',
		color: '#5b8def',
		soft: 'rgba(91, 141, 239, 0.14)',
		status: 'federated',
		statusLabel: { ja: '連合', en: 'Federated' },
		tagline: { ja: 'Mastodon / Misskey / Pleroma', en: 'Mastodon / Misskey / Pleroma' },
		description: {
			ja: 'WebFinger と HTTP Signatures による双方向の ActivityPub 連合。Actor、inbox/outbox、Note、フォロー、いいね、絵文字リアクション、リポスト、投票に対応します。',
			en: 'Bidirectional ActivityPub federation with WebFinger and HTTP Signatures. Actors, inbox/outbox, Notes, follows, likes, emoji reactions, reposts and polls.'
		},
		capabilities: {
			ja: ['WebFinger / Actor  discovery', 'Create / Update / Delete Note', 'Follow / Undo / Accept', 'Like / Announce / EmojiReact', 'Misskey・Akkoma 絵文字', 'メディア添付・投票'],
			en: ['WebFinger / Actor discovery', 'Create / Update / Delete Note', 'Follow / Undo / Accept', 'Like / Announce / EmojiReact', 'Misskey / Akkoma emoji', 'Media attachments & polls']
		},
		limits: {
			ja: ['instances ごとに対応機能が異なります（例: EmojiReact 非対応サーバー）。', '表現できない公開範囲は配信を拒否します。'],
			en: ['Capabilities vary per server (e.g. servers without EmojiReact).', 'Visibilities the target cannot represent are refused, never widened.']
		},
		link: 'https://www.w3.org/TR/activitypub/'
	},
	{
		id: 'nostr',
		name: 'Nostr',
		glyph: 'N',
		color: '#f59e0b',
		soft: 'rgba(245, 158, 11, 0.14)',
		status: 'federated',
		statusLabel: { ja: 'リレー', en: 'Relays' },
		tagline: { ja: 'NIP-01 / 07 / 09 / 10 / 25 / 46', en: 'NIP-01 / 07 / 09 / 10 / 25 / 46' },
		description: {
			ja: 'リレープールによる読み取りと、クライアント署名による投稿。NIP-07 拡張機能や NIP-46 リモートサイナー、NIP-09 削除リクエストにも対応します。',
			en: 'Relay-pool reading and client-signed publishing. Works with NIP-07 extensions, NIP-46 remote signers and NIP-09 deletion requests.'
		},
		capabilities: {
			ja: ['kind 0 / 1 / 6 / 7', 'NIP-07 / NIP-46 署名', 'NIP-09 削除', 'NIP-05 / 所有証明リンク', 'リレー横断タイムライン', '個人鍵 or ブリッジ鍵'],
			en: ['kind 0 / 1 / 6 / 7', 'NIP-07 / NIP-46 signing', 'NIP-09 deletion', 'NIP-05 / ownership proof', 'Cross-relay timeline', 'Personal or bridge key']
		},
		limits: {
			ja: ['秘密鍵 (nsec) はサーバーに保存しません。', 'ノート本文は 32 KiB 上限です。'],
			en: ['Secret keys (nsec) are never stored on the server.', 'Note content is limited to 32 KiB.']
		},
		link: 'https://github.com/nostr-protocol/nips'
	},
	{
		id: 'atproto',
		name: 'AT Protocol',
		glyph: 'AT',
		color: '#38bdf8',
		soft: 'rgba(56, 189, 248, 0.14)',
		status: 'federated',
		statusLabel: { ja: 'PDS 連携', en: 'PDS' },
		tagline: { ja: 'Bluesky / Blacksky / Self-hosted PDS', en: 'Bluesky / Blacksky / Self-hosted PDS' },
		description: {
			ja: 'DID ドキュメントから解決した PDS に標準レコードを書き込みます。Bluesky では OAuth（DPoP + PKCE + PAR）でログインでき、Identity リンクと PDS セッション作成は自動。最大4枚の画像（ALT・2MBまで）と引用投稿にも対応し、独自ドメインハンドルや自前 PDS でも利用できます。',
			en: 'Writes standard records to the PDS resolved from the account DID document. Bluesky signs in with OAuth (DPoP + PKCE + PAR), auto-linking the Identity and PDS session. Up to 4 images with alt text (2 MB each), quote embeds, custom-domain handles and self-hosted PDS are supported.'
		},
		capabilities: {
			ja: ['Bluesky OAuth（DPoP + PKCE + PAR）', 'did:plc / did:web 解決', '独自ドメインハンドル', 'app.bsky.feed.post', '画像最大4枚（ALT・2MB）', '引用（embed.record / recordWithMedia）', '返信・いいね・リポスト・フォロー / 削除'],
			en: ['Bluesky OAuth (DPoP + PKCE + PAR)', 'did:plc / did:web resolution', 'Custom-domain handles', 'app.bsky.feed.post', 'Up to 4 images (alt, 2 MB)', 'Quotes (embed.record / recordWithMedia)', 'Replies, likes, reposts, follows / deletes']
		},
		limits: {
			ja: ['テキストは 300 graphemes / 3000 bytes 上限です。', '画像は最大4枚（JPEG / PNG / WebP / GIF、各2MBまで・ALT対応）で、動画・音声・投票・外部リンクカードは未対応です。', '引用は AT Protocol 投稿（URI + CID）が対象です。KNOTIA ネイティブ投稿を引用しても AT Protocol 側に引用 embed は付きません。', 'OAuth は HTTPS の公開インスタンス（または http://localhost）で利用でき、その他の HTTP 環境ではアプリパスワードにフォールバックします。', 'OAuth セッションは既定でサーバー側に保存され再起動後も自動復元されます（管理設定で無効化可能）。アプリパスワードのセッションはメモリ内のみです。'],
			en: ['Text is limited to 300 graphemes / 3000 bytes.', 'Up to 4 images (JPEG / PNG / WebP / GIF, 2 MB each, alt text). Video, audio, polls and external link cards are not supported.', 'Quotes embed AT Protocol posts (URI + CID); quoting a KNOTIA-native post does not create an AT Protocol quote embed.', 'OAuth works on HTTPS public instances (or http://localhost); other HTTP environments fall back to app passwords.', 'OAuth sessions are persisted server-side by default and restored after restarts (can be disabled in admin settings). App-password sessions stay in memory only.']
		},
		link: 'https://atproto.com/'
	},
	{
		id: 'concrnt',
		name: 'Concrnt',
		glyph: 'C',
		color: '#34d399',
		soft: 'rgba(52, 211, 153, 0.14)',
		status: 'federated',
		statusLabel: { ja: 'コミュニティ', en: 'Communities' },
		tagline: { ja: 'CIP-0 / 1 / 2 / 3 / 13', en: 'CIP-0 / 1 / 2 / 3 / 13' },
		description: {
			ja: 'コミュニティを中心とした Concrnt ネットワークに接続。サブキー署名で投稿・リアクション・削除を行い、コミュニティタイムラインを取り込みます。',
			en: 'Connects to the community-centric Concrnt network. Subkey signing handles posts, reactions and deletes, while community timelines flow into KNOTIA.'
		},
		capabilities: {
			ja: ['コミュニティ発見・参加', 'CIP-13 サブキー署名', 'BIP39 / マスターキー', 'plaintext / markdown / mfm', 'リアクション同期', 'クライアント署名 delete'],
			en: ['Community discovery', 'CIP-13 subkey signing', 'BIP39 / master keys', 'plaintext / markdown / mfm', 'Reaction sync', 'Client-signed delete']
		},
		limits: {
			ja: ['鍵はブラウザー側に保持し、サーバーには送信しません。', 'MFM はプレビューで主要記法のサブセットに対応します。'],
			en: ['Keys stay in the browser and are not sent to the server.', 'MFM preview supports a subset of major decorations.']
		},
		link: 'https://square.concrnt.net/protocol/'
	},
	{
		id: 'matrix',
		name: 'Matrix',
		glyph: 'M',
		color: '#f472b6',
		soft: 'rgba(244, 114, 182, 0.14)',
		status: 'client',
		statusLabel: { ja: 'クライアント', en: 'Client' },
		tagline: { ja: 'Client-Server API / Live Sync', en: 'Client-Server API / Live Sync' },
		description: {
			ja: 'ブラウザーから Matrix ホームサーバーへ直接接続。公開ルームの閲覧、送信、返信、メディア、未読バッジ、既読レシート、ライブ同期に対応します。',
			en: 'Connects from the browser directly to a Matrix homeserver. Public room browsing, sending, replies, media, unread badges, read receipts and live sync.'
		},
		capabilities: {
			ja: ['/sync ライブ同期', 'ルーム未読バッジ', '既読レシート', 'テキスト・返信・メディア', 'ルーム参加 / 退出', 'redaction による削除'],
			en: ['/sync live updates', 'Room unread badges', 'Read receipts', 'Text, replies, media', 'Join / leave rooms', 'Deletion via redaction']
		},
		limits: {
			ja: ['E2EE の復号は未対応です。', 'アクセストークンはブラウザーの localStorage にのみ保存します。'],
			en: ['E2EE decryption is not supported.', 'Access tokens are stored only in browser localStorage.']
		},
		link: 'https://spec.matrix.org/'
	},
	{
		id: 'rss',
		name: 'RSS / Atom',
		glyph: 'R',
		color: '#fb923c',
		soft: 'rgba(251, 146, 60, 0.14)',
		status: 'read',
		statusLabel: { ja: 'フィード', en: 'Feeds' },
		tagline: { ja: 'RSS 2.0 / Atom 1.0 / WebSub', en: 'RSS 2.0 / Atom 1.0 / WebSub' },
		description: {
			ja: '任意の RSS / Atom フィードを購読してタイムラインに取り込み、OPML で持ち運べます。WebSub によるプッシュ受信と、公開投稿のフィード配信にも対応します。',
			en: 'Subscribe to any RSS / Atom feed and bring it into the timeline, with OPML portability. WebSub push ingestion and outbound feeds for public posts are supported.'
		},
		capabilities: {
			ja: ['フィード自動検出', 'OPML インポート / エクスポート', 'WebSub プッシュ', '条件付き GET (ETag / Last-Modified)', 'ポッドキャスト / メディア', '公開投稿の RSS / Atom 配信'],
			en: ['Feed autodiscovery', 'OPML import / export', 'WebSub push', 'Conditional GET (ETag / Last-Modified)', 'Podcast / media', 'Outbound RSS / Atom for public posts']
		},
		limits: {
			ja: ['フィードは読み取り専用の情報源です（投稿はできません）。', 'プライベートネットワーク宛ては SSRF 対策で既定ブロックされます。'],
			en: ['Feeds are read-only sources (no publishing to them).', 'Private network targets are blocked by default against SSRF.']
		},
		link: 'https://www.rssboard.org/rss-specification'
	},
	{
		id: 'plugin',
		name: 'Custom Adapter',
		glyph: 'API',
		color: '#a3e635',
		soft: 'rgba(163, 230, 53, 0.14)',
		status: 'native',
		statusLabel: { ja: 'プラグイン', en: 'Plugin' },
		tagline: { ja: 'HTTP / JSON Adapter Plugins', en: 'HTTP / JSON Adapter Plugins' },
		description: {
			ja: '管理コンソールから外部 HTTP アダプタープラグインを登録し、新しいプロトコルを追加できます。サンドボックス、ケイパビリティ許可リスト、レート制限、サーキットブレーカーを備えます。',
			en: 'Register external HTTP adapter plugins from the admin console to add new protocols. Built-in sandboxing, capability allowlists, rate limits and circuit breakers.'
		},
		capabilities: {
			ja: ['管理画面から追加・編集・削除', '再起動なしでホットスワップ', 'プライベートネットワーク拒否（既定）', '毎分リクエスト上限', '連続失敗時のサーキットブレーカー', 'delete 対応プロトコルへの削除伝播'],
			en: ['Add / edit / delete in admin', 'Hot-swap without restart', 'Private network blocked by default', 'Per-minute rate limit', 'Circuit breaker on failures', 'Delete propagation when supported']
		},
		limits: {
			ja: ['プラグインは任意の HTTP エンドポイントを使用するため、信頼できるもののみ登録してください。'],
			en: ['Plugins talk to arbitrary HTTP endpoints; only register ones you trust.']
		},
		link: 'https://github.com/Keychrom/KNOTIA/blob/main/specifications/interoperability/adapter-plugins.md'
	}
];

export const protocolById = (id: string) => protocols.find((p) => p.id === id);
