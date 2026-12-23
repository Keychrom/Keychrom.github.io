<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions.ts';
	import { protocols } from '#lib/data/protocols.ts';
	import Icon from '#lib/components/Icon.svelte';
	import ProtocolMark from '#lib/components/ProtocolMark.svelte';


	type Level = 'full' | 'partial' | 'none';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					eyebrow: 'PROTOCOLS',
					titleTop: 'Many protocols.',
					titleBottom: 'One knot.',
					lead: 'KNOTIA は独自の KNP を中心に、分散型 SNS の主要プロトコルと接続します。プロトコルの違いを潰さず、できること・できないことを明示します。',
					ruleLabel: 'Privacy rule',
					rule: '公開範囲は決して広げない。変換先が表現できない場合、KNOTIA は配信を拒否します。',
					open: 'KNOTIAを開く',
					docs: '相互運用の仕様を見る',
					matrixTitle: 'プロトコル別ケイパビリティ',
					matrixDesc: '主要な操作とプロトコルの対応状況です。サーバーやバージョンによって実際の対応は異なる場合があります。',
					legendFull: '対応',
					legendPartial: '一部対応 / 制限あり',
					legendNone: '未対応',
					tableHead: ['操作', 'KNP', 'ActivityPub', 'Nostr', 'AT Protocol', 'Concrnt', 'Matrix', 'RSS / Atom'],
					tableRows: [
						{ label: 'タイムライン読み取り', values: ['full', 'full', 'full', 'full', 'full', 'full', 'full'] },
						{ label: '投稿', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: '返信', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'いいね / リアクション', values: ['full', 'full', 'full', 'full', 'full', 'none', 'none'] },
						{ label: '削除の伝播', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'ID リンク / 認証', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'メディア', values: ['full', 'full', 'partial', 'none', 'full', 'full', 'full'] }
					] as { label: string; values: Level[] }[],
					compareNote: 'AT Protocol は Bluesky OAuth（DPoP + PKCE + PAR）でログインでき、Identity リンクと PDS セッション作成は自動です。投稿は 300 graphemes / 3000 bytes のテキストと最大4枚の画像（ALT・各2MBまで）、AT Protocol 投稿の引用に対応し、動画・音声・投票は未対応です。Nostr のメディアはノート内の URL として扱います。RSS / Atom は読み取り専用で、公開投稿の Outbound フィード配信に対応します。',
					cardsTitle: '各プロトコルの対応内容',
					cardsDesc: 'クリックで詳細へ。各カードの仕様リンクから一次情報を確認できます。',
					specLink: '仕様を見る',
					caps: 'できること',
					limits: '制限と注意',
					ctaTitle: 'プロトコルの違いを、そのまま尊重する。',
					ctaDesc: 'KNOTIA の相互運用レイヤーは、ケイパビリティを宣言したアダプターだけを通じて外部と通信します。',
					ctaDocs: 'ドキュメントを読む',
					ctaSelf: 'セルフホストを始める'
				}
			: {
					eyebrow: 'PROTOCOLS',
					titleTop: 'Many protocols.',
					titleBottom: 'One knot.',
					lead: 'Native KNP at the centre, connected to the major decentralized social protocols. We do not flatten protocol differences — we state clearly what works and what does not.',
					ruleLabel: 'Privacy rule',
					rule: 'Visibility is never widened. When a target cannot represent it, KNOTIA refuses the delivery.',
					open: 'Open KNOTIA',
					docs: 'Read interoperability specs',
					matrixTitle: 'Capabilities by protocol',
					matrixDesc: 'How major actions map to each protocol. Actual support can vary by server and version.',
					legendFull: 'Supported',
					legendPartial: 'Partial / limited',
					legendNone: 'Not supported',
					tableHead: ['Action', 'KNP', 'ActivityPub', 'Nostr', 'AT Protocol', 'Concrnt', 'Matrix', 'RSS / Atom'],
					tableRows: [
						{ label: 'Read timeline', values: ['full', 'full', 'full', 'full', 'full', 'full', 'full'] },
						{ label: 'Publish', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'Reply', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'Like / reaction', values: ['full', 'full', 'full', 'full', 'full', 'none', 'none'] },
						{ label: 'Deletion propagation', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'Identity link / auth', values: ['full', 'full', 'full', 'full', 'full', 'full', 'none'] },
						{ label: 'Media', values: ['full', 'full', 'partial', 'none', 'full', 'full', 'full'] }
					] as { label: string; values: Level[] }[],
					compareNote: 'AT Protocol signs in with Bluesky OAuth (DPoP + PKCE + PAR) and auto-links the Identity and PDS session. Posts support text up to 300 graphemes / 3000 bytes, up to 4 images (alt text, 2 MB each) and quotes of AT Protocol posts; video, audio and polls are not supported. Nostr media is handled as URLs inside notes. RSS / Atom is read-only for ingestion and supports outbound feeds for public posts.',
					cardsTitle: 'What each protocol supports',
					cardsDesc: 'Jump into details below. Each card links to the primary specification.',
					specLink: 'Specification',
					caps: 'Capabilities',
					limits: 'Limits and notes',
					ctaTitle: 'Respect protocol differences as they are.',
					ctaDesc: 'KNOTIA’s interoperability layer talks to the outside world only through adapters that declare their capabilities.',
					ctaDocs: 'Read the documentation',
					ctaSelf: 'Start self-hosting'
				}
	);

	const levelLabel = $derived({
		full: copy.legendFull,
		partial: copy.legendPartial,
		none: copy.legendNone
	});
</script>

<svelte:head>
	<title>Protocols — KNOTIA</title>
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
			<a class="btn btn-primary btn-lg" href={resolve('/docs')}>
				<Icon name="book" size={17} />
				{copy.docs}
			</a>
		</div>
		<div class="privacy-rule" {@attach reveal()}>
			<span class="rule-icon"><Icon name="lock" size={17} /></span>
			<div>
				<strong>{copy.ruleLabel}</strong>
				<p>{copy.rule}</p>
			</div>
		</div>
	</div>
</section>

<section class="section matrix-section">
	<div class="container">
		<div class="matrix-head" {@attach reveal()}>
			<span class="eyebrow">CAPABILITY MATRIX</span>
			<h2>{copy.matrixTitle}</h2>
			<p class="lead">{copy.matrixDesc}</p>
		</div>
		<div class="legend">
			<span><i class="level full"></i>{copy.legendFull}</span>
			<span><i class="level partial"></i>{copy.legendPartial}</span>
			<span><i class="level none"></i>{copy.legendNone}</span>
		</div>
		<div class="table-wrap" {@attach reveal()}>
			<table>
				<thead>
					<tr>
						{#each copy.tableHead as head, i (head)}
							<th scope="col" class={i === 0 ? 'row-label' : ''}>{head}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each copy.tableRows as row (row.label)}
						<tr>
							<th scope="row">{row.label}</th>
							{#each row.values as value, i (i)}
								<td>
									<span
										class="cell level {value}"
										aria-label={levelLabel[value]}
										title={levelLabel[value]}
									>
										{#if value === 'full'}
											<Icon name="check" size={14} />
										{:else if value === 'partial'}
											<span class="half">◐</span>
										{:else}
											<span class="dash">—</span>
										{/if}
									</span>
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="matrix-note"><Icon name="sparkles" size={14} /> {copy.compareNote}</p>
	</div>
</section>

<section class="section protocol-list-section">
	<div class="container">
		<div class="list-head" {@attach reveal()}>
			<span class="eyebrow">ADAPTERS</span>
			<h2>{copy.cardsTitle}</h2>
			<p class="lead">{copy.cardsDesc}</p>
		</div>

		<div class="protocol-list">
			{#each protocols as protocol, i (protocol.id)}
				<article
					class="protocol-card"
					id={protocol.id}
					style={`--pcolor:${protocol.color};--psoft:${protocol.soft}`}
					{@attach reveal({ delay: (i % 2) * 80 })}
				>
					<div class="card-accent" aria-hidden="true"></div>
					<header class="card-head">
						<ProtocolMark {protocol} size="lg" />
						<div class="card-title">
							<div class="title-row">
								<h3>{protocol.name}</h3>
								<span class="status-pill">{protocol.statusLabel[i18n.locale]}</span>
							</div>
							<span class="tagline">{protocol.tagline[i18n.locale]}</span>
						</div>
						<a
							class="spec-link"
							href={protocol.link}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${protocol.name} ${copy.specLink}`}
						>
							{copy.specLink}
							<Icon name="arrow-up-right" size={14} />
						</a>
					</header>

					<p class="card-desc">{protocol.description[i18n.locale]}</p>

					<div class="card-columns">
						<div>
							<h4><Icon name="check" size={13} /> {copy.caps}</h4>
							<ul class="caps-list">
								{#each protocol.capabilities[i18n.locale] as cap (cap)}
									<li><span class="cap-dot"></span>{cap}</li>
								{/each}
							</ul>
						</div>
						<div class="limits-box">
							<h4><Icon name="shield" size={13} /> {copy.limits}</h4>
							<ul>
								{#each protocol.limits[i18n.locale] as limit (limit)}
									<li>{limit}</li>
								{/each}
							</ul>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section protocols-cta">
	<div class="container">
		<div class="cta-panel" {@attach reveal()}>
			<div>
				<h2>{copy.ctaTitle}</h2>
				<p>{copy.ctaDesc}</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-primary btn-lg" href={resolve('/docs')}>
					<Icon name="book" size={17} />
					{copy.ctaDocs}
				</a>
				<a class="btn btn-ghost btn-lg" href={resolve('/self-host')}>
					<Icon name="server" size={17} />
					{copy.ctaSelf}
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.privacy-rule {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		max-width: 680px;
		margin-top: 30px;
		padding: 14px 16px;
		border-radius: 14px;
		border: 1px solid color-mix(in srgb, var(--ok) 24%, var(--border));
		background: color-mix(in srgb, var(--ok) 6%, var(--bg-elev));
	}
	.rule-icon {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		border-radius: 10px;
		background: color-mix(in srgb, var(--ok) 12%, transparent);
		color: var(--ok);
		flex: none;
	}
	.privacy-rule strong {
		font-size: 12.5px;
		color: var(--ok);
	}
	.privacy-rule p {
		margin-top: 2px;
		font-size: 12px;
		line-height: 1.6;
		color: var(--text-soft);
	}

	.matrix-section {
		padding-top: 50px;
	}
	.matrix-head {
		max-width: 640px;
		margin-bottom: 20px;
	}
	.matrix-head h2,
	.list-head h2 {
		margin-top: 12px;
		font-size: clamp(1.65rem, 3.1vw, 2.4rem);
		letter-spacing: -0.035em;
	}
	.matrix-head .lead,
	.list-head .lead {
		margin-top: 12px;
	}
	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
		margin-bottom: 12px;
		font-size: 11px;
		color: var(--muted);
	}
	.legend span {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	.level {
		display: inline-grid;
		place-items: center;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		font-size: 11px;
	}
	.level.full {
		background: color-mix(in srgb, var(--ok) 13%, transparent);
		color: var(--ok);
	}
	.level.partial {
		background: color-mix(in srgb, var(--warn) 13%, transparent);
		color: var(--warn);
	}
	.level.none {
		color: var(--muted);
		background: color-mix(in srgb, var(--muted) 10%, transparent);
	}
	.table-wrap {
		overflow-x: auto;
		border: 1px solid var(--border);
		border-radius: 18px;
		background: color-mix(in srgb, var(--bg-elev) 82%, transparent);
		box-shadow: var(--shadow-sm);
	}
	table {
		width: 100%;
		min-width: 760px;
		border-collapse: collapse;
		font-size: 12px;
	}
	thead th {
		padding: 14px 12px;
		font-size: 11px;
		font-weight: 750;
		letter-spacing: 0.03em;
		color: var(--muted);
		text-align: center;
		border-bottom: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev-2) 60%, transparent);
		white-space: nowrap;
	}
	thead th.row-label {
		text-align: left;
		padding-left: 18px;
	}
	tbody th {
		padding: 12px 18px;
		text-align: left;
		font-weight: 600;
		color: var(--text-soft);
		white-space: nowrap;
		border-bottom: 1px solid var(--border-soft);
	}
	tbody td {
		padding: 10px 12px;
		text-align: center;
		border-bottom: 1px solid var(--border-soft);
		border-left: 1px solid var(--border-soft);
	}
	tbody tr:last-child th,
	tbody tr:last-child td {
		border-bottom: 0;
	}
	tbody tr:hover td,
	tbody tr:hover th {
		background: color-mix(in srgb, var(--accent-2) 4%, transparent);
	}
	.cell {
		width: 26px;
		height: 26px;
	}
	.half,
	.dash {
		font-size: 12px;
		line-height: 1;
	}
	.matrix-note {
		display: flex;
		align-items: flex-start;
		gap: 7px;
		margin-top: 14px;
		font-size: 11px;
		line-height: 1.65;
		color: var(--muted);
	}
	.matrix-note :global(svg) {
		flex: none;
		margin-top: 2px;
		color: var(--accent-3);
	}

	.protocol-list-section {
		padding-top: 44px;
	}
	.list-head {
		max-width: 640px;
		margin-bottom: 30px;
	}
	.protocol-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 15px;
	}
	.protocol-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 23px;
		border-radius: 20px;
		border: 1px solid var(--border);
		background: linear-gradient(155deg, color-mix(in srgb, var(--pcolor) 5%, var(--bg-elev)), var(--bg-elev) 55%);
		overflow: hidden;
		scroll-margin-top: 92px;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease,
			box-shadow 0.25s ease;
	}
	.protocol-card:hover {
		border-color: color-mix(in srgb, var(--pcolor) 42%, var(--border));
		transform: translateY(-3px);
		box-shadow: 0 18px 40px color-mix(in srgb, var(--pcolor) 10%, transparent);
	}
	.protocol-card:target {
		border-color: var(--pcolor);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--pcolor) 12%, transparent);
	}
	.card-accent {
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 3px;
		background: linear-gradient(180deg, var(--pcolor), transparent 80%);
	}
	.card-head {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.card-title {
		min-width: 0;
	}
	.title-row {
		display: flex;
		align-items: center;
		gap: 8px;
		flex-wrap: wrap;
	}
	.title-row h3 {
		font-size: 19px;
		letter-spacing: -0.03em;
	}
	.status-pill {
		font-size: 9.5px;
		font-weight: 700;
		color: var(--pcolor);
		background: var(--psoft);
		border-radius: 999px;
		padding: 2px 7px;
	}
	.tagline {
		display: block;
		margin-top: 1px;
		font-size: 11px;
		color: var(--muted);
	}
	.spec-link {
		margin-left: auto;
		display: inline-flex;
		align-items: center;
		gap: 4px;
		font-size: 10.5px;
		font-weight: 650;
		color: var(--muted);
		text-decoration: none;
		white-space: nowrap;
		padding: 5px 8px;
		border-radius: 8px;
		border: 1px solid transparent;
		transition:
			color 0.18s ease,
			border-color 0.18s ease,
			background 0.18s ease;
		flex: none;
	}
	.spec-link:hover {
		color: var(--text);
		border-color: var(--border);
		background: var(--bg-elev);
	}
	.card-desc {
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.75;
	}
	.card-columns {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
		gap: 14px;
		margin-top: auto;
		padding-top: 14px;
		border-top: 1px solid var(--border-soft);
	}
	.card-columns h4 {
		display: flex;
		align-items: center;
		gap: 5px;
		margin: 0 0 8px;
		font-size: 10px;
		font-weight: 750;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.card-columns h4 :global(svg) {
		color: var(--pcolor);
	}
	.caps-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 5px;
	}
	.caps-list li {
		display: flex;
		align-items: flex-start;
		gap: 6px;
		font-size: 11px;
		line-height: 1.5;
		color: var(--text-soft);
	}
	.cap-dot {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--pcolor);
		flex: none;
		margin-top: 6px;
	}
	.limits-box {
		padding: 11px 12px;
		border-radius: 12px;
		background: color-mix(in srgb, var(--bg) 48%, transparent);
		border: 1px solid var(--border-soft);
	}
	.limits-box ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 5px;
	}
	.limits-box li {
		position: relative;
		padding-left: 10px;
		font-size: 10.5px;
		line-height: 1.5;
		color: var(--muted);
	}
	.limits-box li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 6px;
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--muted);
	}

	.protocols-cta {
		padding-top: 16px;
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
		.protocol-list {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 560px) {
		.card-columns {
			grid-template-columns: 1fr;
		}
		.card-head {
			flex-wrap: wrap;
		}
		.spec-link {
			margin-left: 64px;
		}
		.cta-panel {
			padding: 24px 18px;
		}
	}
</style>
