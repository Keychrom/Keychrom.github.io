<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions.ts';
	import Icon from '#lib/components/Icon.svelte';
	import CodeBlock from '#lib/components/CodeBlock.svelte';

	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					eyebrow: 'SELF-HOSTING',
					titleTop: 'あなたのネットワークを、',
					titleBottom: 'あなたのサーバーで。',
					lead: 'KNOTIA は Go の単一バイナリ / 1 コンテナで動きます。Web UI、REST API、KNP エンドポイントをすべて自分で管理できます。',
					primary: 'GitHub から取得',
					secondary: 'ドキュメントを読む',
					flow: {
						title: '構成の全体像',
						steps: [
							{ label: 'Internet / HTTPS', note: 'knotia.example.com', icon: 'globe' as const },
							{ label: 'Reverse Proxy', note: 'Cloudflare Tunnel / Caddy / Nginx', icon: 'shield' as const },
							{ label: 'KNOTIA', note: 'Web UI · REST API · KNP', icon: 'server' as const },
							{ label: 'Storage', note: 'JSON / PostgreSQL · local / S3 media', icon: 'database' as const }
						]
					},
					quickTitle: 'クイックスタート',
					quickDesc: 'Docker と Compose プラグインがあれば、数分で起動できます。',
					quickSteps: [
						{
							num: '01',
							title: 'リポジトリを取得',
							desc: 'KNOTIA をクローンし、環境変数ファイルを用意します。',
							code: `git clone ${GITHUB_URL}.git\ncd KNOTIA\ncp .env.example .env`
						},
						{
							num: '02',
							title: 'ドメインを設定',
							desc: '公開ホスト名に合わせて 3 つの値を編集します。KNOTIA_DOMAIN は ActivityPub Actor の ID に使われるため、運用開始後は安易に変更しないでください。',
							code: `KNOTIA_DOMAIN=knotia.example.com\nKNOTIA_INSTANCE_URL=https://knotia.example.com\nKNOTIA_CORS_ORIGIN=https://knotia.example.com`
						},
						{
							num: '03',
							title: '起動する',
							desc: 'コンテナをビルドして起動します。最初に開いて新規登録したアカウントが管理者になります。',
							code: `docker compose up -d --build\n\n# 状態確認\ncurl http://127.0.0.1:8787/healthz\n# ログ\nsudo docker compose logs -f knotia`
						}
					],
					httpsTitle: 'HTTPS で公開する',
					httpsDesc: 'TLS 終端は Cloudflare Tunnel や Caddy などのリバースプロキシに任せます。HTTP Signature 検証のため、プロキシは元の Host ヘッダーを保持してください。',
					tunnelCode: `# Cloudflare Tunnel (config.yml)\ntunnel: <TUNNEL_ID>\ncredentials-file: /etc/cloudflared/<TUNNEL_ID>.json\ningress:\n  - hostname: knotia.example.com\n    service: http://127.0.0.1:8787\n  - service: http_status:404`,
					caddyCode: `# Caddyfile (automatic HTTPS)\nknotia.example.com {\n    reverse_proxy 127.0.0.1:8787\n}`,
					storageTitle: '永続化とストレージ',
					storageDesc: '小規模なら JSON スナップショット、本格運用なら PostgreSQL。メディアはローカルディスクまたは S3 互換ストレージを選べます。',
					storage: [
						{
							icon: 'box' as const,
							title: 'JSON スナップショット',
							desc: '既定の KNOTIA_STATE_FILE に 5 秒ごと + 終了時に原子的保存。パスワードハッシュを含むため 0600 で扱い、バックアップを公開しないでください。'
						},
						{
							icon: 'database' as const,
							title: 'PostgreSQL',
							desc: 'KNOTIA_DATABASE_URL を設定すると knotia_state テーブルに保存します。JSON ファイルより優先されます。'
						},
						{
							icon: 'cloud' as const,
							title: 'S3 互換メディア',
							desc: 'KNOTIA_S3_ENDPOINT などを設定すると、アップロード画像・動画・音声を S3 互換ストレージへ保存します。'
						},
						{
							icon: 'server' as const,
							title: 'Docker ボリューム',
							desc: 'knotia-data ボリュームに KNP 鍵と状態スナップショットを保存。バックアップ対象に含めてください。'
						}
					],
					binaryTitle: 'バイナリ / ソースから起動',
					binaryDesc: 'Web UI をビルドして Go サーバーに同梱する場合はこちら。',
					binaryCode: `# Web UI をビルド\ncd web && npm ci && npm run build && cd ..\n\n# Go サーバーをビルド\ngo build -o knotia ./server/cmd/knotia\n\n# 起動\nKNOTIA_DOMAIN=knotia.example.com \\\nKNOTIA_INSTANCE_URL=https://knotia.example.com \\\nKNOTIA_KNP_KEY_FILE=var/knp-key.json \\\n./knotia`,
					envTitle: '主な環境変数',
					envHead: ['変数', '既定値', '説明'],
					envRows: [
						['KNOTIA_LISTEN_ADDR', '127.0.0.1:8787', 'HTTP 待ち受けアドレス（Docker では 0.0.0.0:8787）'],
						['KNOTIA_DOMAIN', 'social.example', 'ローカルハンドル @user@<domain> のドメイン'],
						['KNOTIA_INSTANCE_URL', 'http://<listen-addr>', 'KNP Discovery と Actor URL で広告する公開 URL'],
						['KNOTIA_CORS_ORIGIN', 'http://127.0.0.1:5173', '許可するブラウザー Origin'],
						['KNOTIA_STATE_FILE', 'var/state.json', 'JSON 永続化パス（空で無効）'],
						['KNOTIA_DATABASE_URL', '(未設定)', 'PostgreSQL 永続化 URL'],
						['KNOTIA_MEDIA_DIR', 'var/media', 'ローカルメディア保存先'],
						['KNOTIA_EDIT_WINDOW', '(無制限)', '投稿編集の期限（例: 24h）'],
						['KNOTIA_NOSTR_RELAYS', '(公開リレー)', 'カンマ区切りの Nostr リレー URL'],
						['KNOTIA_ADAPTER_PLUGINS', '(未設定)', '外部 HTTP アダプタープラグイン設定ファイル']
					],
					checkTitle: '運用チェックリスト',
					checklist: [
						'HTTPS を必ず前段で終端し、Host ヘッダーを保持する',
						'KNOTIA_DOMAIN / KNOTIA_INSTANCE_URL は公開前に確定する（Actor URL に埋め込まれるため）',
						'state.json・KNP 鍵・Nostr ブリッジ鍵は秘密情報として扱い、Git にコミットしない',
						'公開前に /healthz と /api/v1/meta を確認する',
						'プラグインは信頼できるエンドポイントのみ登録する（プライベートネットワークは既定で拒否）',
						'定期的に状態スナップショットとメディアをバックアップする'
					],
					docsButton: '詳しいセルフホストガイド',
					githubButton: 'GitHub で見る'
				}
			: {
					eyebrow: 'SELF-HOSTING',
					titleTop: 'Your network.',
					titleBottom: 'Your server.',
					lead: 'KNOTIA runs as a single Go binary or one container. The web UI, REST API and KNP endpoints are all yours to operate.',
					primary: 'Get it on GitHub',
					secondary: 'Read the docs',
					flow: {
						title: 'Deployment overview',
						steps: [
							{ label: 'Internet / HTTPS', note: 'knotia.example.com', icon: 'globe' as const },
							{ label: 'Reverse Proxy', note: 'Cloudflare Tunnel / Caddy / Nginx', icon: 'shield' as const },
							{ label: 'KNOTIA', note: 'Web UI · REST API · KNP', icon: 'server' as const },
							{ label: 'Storage', note: 'JSON / PostgreSQL · local / S3 media', icon: 'database' as const }
						]
					},
					quickTitle: 'Quickstart',
					quickDesc: 'With Docker and the Compose plugin you can launch an instance in minutes.',
					quickSteps: [
						{
							num: '01',
							title: 'Clone the repository',
							desc: 'Clone KNOTIA and prepare the environment file.',
							code: `git clone ${GITHUB_URL}.git\ncd KNOTIA\ncp .env.example .env`
						},
						{
							num: '02',
							title: 'Configure your domain',
							desc: 'Edit these three values for your public hostname. KNOTIA_DOMAIN is embedded in ActivityPub actor IDs, so avoid changing it after launch.',
							code: `KNOTIA_DOMAIN=knotia.example.com\nKNOTIA_INSTANCE_URL=https://knotia.example.com\nKNOTIA_CORS_ORIGIN=https://knotia.example.com`
						},
						{
							num: '03',
							title: 'Start it',
							desc: 'Build and start the container. The first account registered in the browser becomes the instance admin.',
							code: `docker compose up -d --build\n\n# Health check\ncurl http://127.0.0.1:8787/healthz\n# Logs\nsudo docker compose logs -f knotia`
						}
					],
					httpsTitle: 'Expose over HTTPS',
					httpsDesc: 'Terminate TLS at Cloudflare Tunnel or a reverse proxy such as Caddy. Keep the original Host header because HTTP Signature verification signs it.',
					tunnelCode: `# Cloudflare Tunnel (config.yml)\ntunnel: <TUNNEL_ID>\ncredentials-file: /etc/cloudflared/<TUNNEL_ID>.json\ningress:\n  - hostname: knotia.example.com\n    service: http://127.0.0.1:8787\n  - service: http_status:404`,
					caddyCode: `# Caddyfile (automatic HTTPS)\nknotia.example.com {\n    reverse_proxy 127.0.0.1:8787\n}`,
					storageTitle: 'Persistence and storage',
					storageDesc: 'Start with a JSON snapshot or use PostgreSQL for serious deployments. Media can live on local disk or S3-compatible storage.',
					storage: [
						{
							icon: 'box' as const,
							title: 'JSON snapshot',
							desc: 'Saved atomically every 5 seconds and on graceful shutdown to KNOTIA_STATE_FILE. It contains password hashes, so keep it 0600 and never publish backups.'
						},
						{
							icon: 'database' as const,
							title: 'PostgreSQL',
							desc: 'Set KNOTIA_DATABASE_URL to store the snapshot in the knotia_state table. It takes precedence over the JSON file.'
						},
						{
							icon: 'cloud' as const,
							title: 'S3-compatible media',
							desc: 'Configure KNOTIA_S3_ENDPOINT and related keys to store uploaded images, video and audio in S3-compatible storage.'
						},
						{
							icon: 'server' as const,
							title: 'Docker volume',
							desc: 'The knotia-data volume holds the KNP key and state snapshot. Include it in your backups.'
						}
					],
					binaryTitle: 'Run from binary / source',
					binaryDesc: 'Build the web UI and embed it into the Go server single binary.',
					binaryCode: `# Build the web UI\ncd web && npm ci && npm run build && cd ..\n\n# Build the Go server\ngo build -o knotia ./server/cmd/knotia\n\n# Run\nKNOTIA_DOMAIN=knotia.example.com \\\nKNOTIA_INSTANCE_URL=https://knotia.example.com \\\nKNOTIA_KNP_KEY_FILE=var/knp-key.json \\\n./knotia`,
					envTitle: 'Key environment variables',
					envHead: ['Variable', 'Default', 'Description'],
					envRows: [
						['KNOTIA_LISTEN_ADDR', '127.0.0.1:8787', 'HTTP listen address (0.0.0.0:8787 in Docker)'],
						['KNOTIA_DOMAIN', 'social.example', 'Domain for local handles @user@<domain>'],
						['KNOTIA_INSTANCE_URL', 'http://<listen-addr>', 'Public URL advertised in KNP discovery and actor IDs'],
						['KNOTIA_CORS_ORIGIN', 'http://127.0.0.1:5173', 'Allowed browser origin'],
						['KNOTIA_STATE_FILE', 'var/state.json', 'JSON persistence path (empty disables it)'],
						['KNOTIA_DATABASE_URL', '(unset)', 'PostgreSQL persistence URL'],
						['KNOTIA_MEDIA_DIR', 'var/media', 'Local media directory'],
						['KNOTIA_EDIT_WINDOW', '(unlimited)', 'Post edit deadline, e.g. 24h'],
						['KNOTIA_NOSTR_RELAYS', '(public relays)', 'Comma-separated Nostr relay URLs'],
						['KNOTIA_ADAPTER_PLUGINS', '(unset)', 'External HTTP adapter plugin file']
					],
					checkTitle: 'Operations checklist',
					checklist: [
						'Terminate HTTPS in front and preserve the Host header',
						'Choose KNOTIA_DOMAIN / KNOTIA_INSTANCE_URL before launch (they are embedded in actor URLs)',
						'Treat state.json, the KNP key and the Nostr bridge key as secrets — never commit them',
						'Check /healthz and /api/v1/meta before going public',
						'Only register plugins you trust (private networks are blocked by default)',
						'Back up the state snapshot and media regularly'
					],
					docsButton: 'Full self-hosting guide',
					githubButton: 'View on GitHub'
				}
	);
</script>

<svelte:head>
	<title>Self-host — KNOTIA</title>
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
			<a class="btn btn-primary btn-lg" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
				<Icon name="github" size={17} />
				{copy.primary}
			</a>
			<a class="btn btn-ghost btn-lg" href={resolve('/docs')}>
				<Icon name="book" size={17} />
				{copy.secondary}
			</a>
		</div>
	</div>
</section>

<section class="section flow-section">
	<div class="container">
		<div class="flow-head" {@attach reveal()}>
			<span class="eyebrow">OVERVIEW</span>
			<h2>{copy.flow.title}</h2>
		</div>
		<div class="flow-steps" {@attach reveal()}>
			{#each copy.flow.steps as step, i (step.label)}
				<div class="flow-step">
					<span class="flow-icon"><Icon name={step.icon} size={19} /></span>
					<strong>{step.label}</strong>
					<span class="flow-note">{step.note}</span>
				</div>
				{#if i < copy.flow.steps.length - 1}
					<span class="flow-arrow" aria-hidden="true">
						<Icon name="arrow-right" size={16} />
					</span>
				{/if}
			{/each}
		</div>
	</div>
</section>

<section class="section quick-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">DOCKER</span>
			<h2>{copy.quickTitle}</h2>
			<p class="lead">{copy.quickDesc}</p>
		</div>
		<div class="steps">
			{#each copy.quickSteps as step, i (step.num)}
				<article class="step-card" {@attach reveal({ delay: i * 70 })}>
					<div class="step-copy">
						<span class="step-num">{step.num}</span>
						<h3>{step.title}</h3>
						<p>{step.desc}</p>
					</div>
					<CodeBlock code={step.code} label={`step-${step.num}.sh`} />
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section https-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">HTTPS</span>
			<h2>{copy.httpsTitle}</h2>
			<p class="lead">{copy.httpsDesc}</p>
		</div>
		<div class="two-col">
			<div {@attach reveal()}>
				<CodeBlock code={copy.tunnelCode} label="cloudflared/config.yml" language="yaml" />
			</div>
			<div {@attach reveal({ delay: 90 })}>
				<CodeBlock code={copy.caddyCode} label="Caddyfile" />
			</div>
		</div>
	</div>
</section>

<section class="section storage-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">STORAGE</span>
			<h2>{copy.storageTitle}</h2>
			<p class="lead">{copy.storageDesc}</p>
		</div>
		<div class="storage-grid">
			{#each copy.storage as item, i (item.title)}
				<article class="storage-card" {@attach reveal({ delay: (i % 2) * 70 })}>
					<span class="storage-icon"><Icon name={item.icon} size={20} /></span>
					<div>
						<h3>{item.title}</h3>
						<p>{item.desc}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section binary-section">
	<div class="container binary-grid">
		<div class="binary-copy" {@attach reveal()}>
			<span class="eyebrow">BINARY</span>
			<h2>{copy.binaryTitle}</h2>
			<p class="lead">{copy.binaryDesc}</p>
			<div class="binary-actions">
				<a class="btn btn-ghost" href={`${GITHUB_URL}/blob/main/docs/self-hosting.md`} target="_blank" rel="noopener noreferrer">
					<Icon name="book" size={16} />
					{copy.docsButton}
				</a>
				<a class="btn btn-soft" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
					<Icon name="github" size={16} />
					{copy.githubButton}
				</a>
			</div>
		</div>
		<div {@attach reveal({ delay: 100 })}>
			<CodeBlock code={copy.binaryCode} label="build.sh" />
		</div>
	</div>
</section>

<section class="section env-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">CONFIGURATION</span>
			<h2>{copy.envTitle}</h2>
		</div>
		<div class="table-wrap" {@attach reveal()}>
			<table>
				<thead>
					<tr>
						{#each copy.envHead as head (head)}
							<th scope="col">{head}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each copy.envRows as row (row[0])}
						<tr>
							<td><code>{row[0]}</code></td>
							<td><code>{row[1]}</code></td>
							<td>{row[2]}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</section>

<section class="section checklist-section">
	<div class="container">
		<div class="checklist-panel" {@attach reveal()}>
			<div class="checklist-head">
				<span class="eyebrow">CHECKLIST</span>
				<h2>{copy.checkTitle}</h2>
			</div>
			<ul>
				{#each copy.checklist as item (item)}
					<li><span class="check-icon"><Icon name="check" size={13} /></span>{item}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.flow-section {
		padding-top: 24px;
		padding-bottom: 44px;
	}
	.flow-head,
	.section-head {
		max-width: 680px;
		margin-bottom: 26px;
	}
	.flow-head h2,
	.section-head h2 {
		margin-top: 12px;
		font-size: clamp(1.65rem, 3vw, 2.35rem);
		letter-spacing: -0.035em;
	}
	.section-head {
		margin-bottom: 32px;
	}
	.section-head .lead {
		margin-top: 12px;
	}
	.flow-steps {
		display: flex;
		align-items: stretch;
		gap: 8px;
		flex-wrap: wrap;
	}
	.flow-step {
		flex: 1 1 180px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 17px 16px;
		border-radius: 15px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 80%, transparent);
	}
	.flow-icon {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 10px;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 22%, transparent);
		margin-bottom: 5px;
	}
	.flow-step strong {
		font-size: 13px;
	}
	.flow-note {
		font-size: 10.5px;
		line-height: 1.5;
		color: var(--muted);
		word-break: break-word;
	}
	.flow-arrow {
		display: grid;
		place-items: center;
		color: var(--muted);
		flex: none;
	}
	.steps {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.step-card {
		display: grid;
		grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
		gap: 24px;
		align-items: start;
		padding: 22px;
		border-radius: 19px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 74%, transparent);
	}
	.step-num {
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 700;
		color: var(--accent-3);
		letter-spacing: 0.06em;
	}
	.step-copy h3 {
		margin: 8px 0 7px;
		font-size: 17px;
		letter-spacing: -0.025em;
	}
	.step-copy p {
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.7;
	}
	.two-col,
	.binary-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 15px;
		align-items: start;
	}
	.https-section,
	.binary-section {
		border-top: 1px solid var(--border-soft);
		border-bottom: 1px solid var(--border-soft);
		background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-elev) 22%, transparent), transparent);
	}
	.storage-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 13px;
	}
	.storage-card {
		display: flex;
		align-items: flex-start;
		gap: 13px;
		padding: 20px;
		border-radius: 17px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 74%, transparent);
	}
	.storage-icon {
		display: grid;
		place-items: center;
		width: 38px;
		height: 38px;
		border-radius: 11px;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 22%, transparent);
		flex: none;
	}
	.storage-card h3 {
		font-size: 14.5px;
		margin-bottom: 5px;
	}
	.storage-card p {
		color: var(--muted);
		font-size: 12px;
		line-height: 1.7;
	}
	.binary-grid {
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		align-items: center;
		gap: 32px;
	}
	.binary-copy h2 {
		margin-top: 12px;
		font-size: clamp(1.65rem, 3vw, 2.3rem);
		letter-spacing: -0.035em;
	}
	.binary-copy .lead {
		margin-top: 12px;
	}
	.binary-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 9px;
		margin-top: 22px;
	}
	.env-section {
		padding-bottom: 44px;
	}
	.table-wrap {
		overflow-x: auto;
		border: 1px solid var(--border);
		border-radius: 17px;
		background: color-mix(in srgb, var(--bg-elev) 80%, transparent);
		box-shadow: var(--shadow-sm);
	}
	table {
		width: 100%;
		min-width: 680px;
		border-collapse: collapse;
		font-size: 12px;
	}
	thead th {
		text-align: left;
		padding: 12px 16px;
		font-size: 10.5px;
		font-weight: 750;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--muted);
		border-bottom: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev-2) 55%, transparent);
	}
	tbody td {
		padding: 11px 16px;
		border-bottom: 1px solid var(--border-soft);
		color: var(--text-soft);
		line-height: 1.55;
		vertical-align: top;
	}
	tbody tr:last-child td {
		border-bottom: 0;
	}
	tbody td code {
		font-family: var(--font-mono);
		font-size: 10.5px;
		color: var(--accent-3);
		word-break: break-word;
	}
	tbody td:nth-child(2) code {
		color: var(--muted);
	}
	.checklist-section {
		padding-top: 16px;
	}
	.checklist-panel {
		display: grid;
		grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr);
		gap: 32px;
		padding: 32px 34px;
		border-radius: 22px;
		border: 1px solid color-mix(in srgb, var(--accent-2) 28%, var(--border));
		background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 8%, var(--bg-elev)), var(--bg-elev) 58%, color-mix(in srgb, var(--accent-3) 6%, var(--bg-elev)));
	}
	.checklist-head h2 {
		margin-top: 11px;
		font-size: clamp(1.4rem, 2.5vw, 1.9rem);
		letter-spacing: -0.035em;
	}
	.checklist-panel ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.checklist-panel li {
		display: flex;
		align-items: flex-start;
		gap: 9px;
		font-size: 12.5px;
		line-height: 1.6;
		color: var(--text-soft);
	}
	.check-icon {
		display: grid;
		place-items: center;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: color-mix(in srgb, var(--ok) 13%, transparent);
		border: 1px solid color-mix(in srgb, var(--ok) 25%, transparent);
		color: var(--ok);
		flex: none;
		margin-top: 0;
	}
	@media (max-width: 900px) {
		.step-card,
		.two-col,
		.binary-grid {
			grid-template-columns: 1fr;
		}
		.step-card {
			gap: 14px;
		}
		.checklist-panel {
			grid-template-columns: 1fr;
			gap: 18px;
		}
	}
	@media (max-width: 640px) {
		.storage-grid {
			grid-template-columns: 1fr;
		}
		.flow-arrow {
			display: none;
		}
		.flow-step {
			flex: 1 1 100%;
		}
		.checklist-panel {
			padding: 24px 18px;
		}
	}
</style>
