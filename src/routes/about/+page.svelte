<script lang="ts">
	import { resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions.ts';
	import { latestRelease } from '#lib/data/releases.ts';
	import Icon from '#lib/components/Icon.svelte';
	import Logo from '#lib/components/Logo.svelte';

	const APP_URL = 'https://knotia.studio-nosa.live';
	const GITHUB_URL = 'https://github.com/Keychrom/KNOTIA';

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					eyebrow: 'ABOUT KNOTIA',
					titleTop: 'KNOT = 結び目。',
					titleBottom: '分断の間に、新しい結び目を。',
					lead: 'ソーシャルネットワークは、ひとつのプロトコルのために存在するのではない。そこに集まる人々の関係のために存在する。KNOTIA は、分断された分散型 SNS の間に橋を架けるためのプラットフォームです。',
					open: 'KNOTIAを開く',
					manifesto: 'マニフェストを読む',
					storyTitle: 'なぜ KNOTIA を作るのか',
					story: [
						'現実の分散型 SNS は、プロトコルごとに分断されています。Mastodon にいる友人は Nostr から見えず、Bluesky の投稿は ActivityPub のタイムラインに届かない。誰もが「どこか別の場所」に取り残されています。',
						'KNOTIA は単なるマルチプロトコルクライアントではありません。独自のアカウント、ソーシャルグラフ、投稿、フェデレーション（KNP）を持つ独立した SNS でありながら、相互運用レイヤーで異なるプロトコルを結ぶ結節点です。',
						'KNOT = 結び目。異なるネットワークの結び目となり、独立したネットワーク同士をつなぐ。それが KNOTIA という名前の由来です。'
					],
					buildTitle: '私たちが作るもの',
					notTitle: '私たちが作らないもの',
					build: [
						'独自のアカウント・ソーシャルグラフ・投稿・フェデレーションを持つ独立した SNS',
						'ActivityPub・Nostr・AT Protocol・Concrnt・Matrix・RSS を結ぶ相互運用レイヤー',
						'誰でも自分のサーバーで運用できるオープンソース実装（AGPL-3.0）',
						'プロトコルの違いを明示し、公開範囲を決して広げない設計',
						'外部アカウントを所有証明で結ぶ、独立したアイデンティティの連携'
					],
					avoid: [
						'すべてのプロトコルを無理に一対一変換する「魔法」',
						'ユーザーの秘密鍵を預かることを前提としたサービス',
						'既存の分散型 SNS を置き換えることだけを目的にした対立軸'
					],
					principlesTitle: '私たちが信じること',
					principles: [
						{ title: 'Independence', desc: '特定の企業やプロトコルに依存しない。誰でもサーバーを立て、コミュニティを運営できる。' },
						{ title: 'Decentralization', desc: '単一の公式サーバーは存在しない。各インスタンスがデータを管理し、KNP で接続する。' },
						{ title: 'Interoperability', desc: 'プロトコルの個性を潰さずに越境する。完全な変換ではなく、できることを明示する。' },
						{ title: 'Openness', desc: '仕様は公開され、実装は AGPL-3.0 で共有される。参加も退出も自由。' },
						{ title: 'User Sovereignty', desc: 'アイデンティティはユーザーのもの。秘密鍵をサービスに預けることを必須にしない。' },
						{ title: 'Privacy by Design', desc: 'フォロワー限定の投稿が、変換の過程で公開投稿に変わることはあってはならない。' }
					],
					timelineTitle: 'これまでの歩み',
					timeline: [
						{ version: 'v0.1', title: 'Foundation & KNP', desc: 'プロトコル非依存のモデル、アダプター契約、KNP v0.1、REST API、SvelteKit クライアント。' },
						{ version: 'v0.3', title: 'ActivityPub federation', desc: 'WebFinger、Actor、HTTP Signatures、inbox/outbox、Create / Follow / Like / Announce の双方向連合。' },
						{ version: 'v0.4', title: 'Nostr', desc: 'リレープール、NIP-01 / 07 / 10 / 46、クライアント署名、所有証明、自動クロスポスト。' },
						{ version: 'v0.5', title: 'AT Protocol', desc: 'PDS セッション、レコード投稿、いいね・リポスト・フォロー・削除、DID 検証。' },
						{ version: 'v0.8', title: 'RSS / Atom & 大規模UI', desc: 'フィード購読、WebSub、PWA、マルチプロトコル UI、Concrnt、Matrix、管理機能を拡充。' },
						{ version: `v${latestRelease.version}`, title: '現在', desc: 'ライトボックス、絵文字、MFM、Concrnt 選択、タイムライン操作、プラグインサンドボックス、リモート引き継ぎまで。' }
					],
					ossTitle: 'AGPL-3.0 のオープンソース',
					ossDesc: 'KNOTIA のコードと仕様は公開されています。自分でインスタンスを立て、改変し、コミュニティを運営できます。改変版をネットワークサービスとして提供する場合は、変更したソースを同じ AGPL-3.0 で公開する必要があります。',
					license: 'ライセンスを読む',
					linksTitle: '参加する',
					links: [
						{ label: 'GitHub リポジトリ', href: GITHUB_URL, icon: 'github' as const, note: 'ソースコード、Issue、リリース' },
						{ label: 'ドキュメント', href: resolve('/docs'), icon: 'book' as const, note: 'API、SDK、アーキテクチャ' },
						{ label: '仕様書', href: `${GITHUB_URL}/tree/main/specifications`, icon: 'layers' as const, note: 'コア、KNP、各プロトコル仕様' },
						{ label: 'ロードマップ', href: `${GITHUB_URL}/blob/main/docs/roadmap.md`, icon: 'compass' as const, note: 'これから実装する機能' }
					],
					ctaTitle: '結び目に参加する。',
					ctaDesc: '動作中のインスタンスへアクセスするか、自分のサーバーを立ち上げてください。',
					ctaApp: 'KNOTIAを開く',
					ctaSelf: 'セルフホストする'
				}
			: {
					eyebrow: 'ABOUT KNOTIA',
					titleTop: 'KNOT means knot.',
					titleBottom: 'A new knot between networks.',
					lead: 'A social network does not exist for one protocol. It exists for the relationships between the people who gather there. KNOTIA bridges the fragmented decentralized social web.',
					open: 'Open KNOTIA',
					manifesto: 'Read the manifesto',
					storyTitle: 'Why KNOTIA exists',
					story: [
						'The decentralized social web is fragmented by protocol. Friends on Mastodon are invisible from Nostr; posts on Bluesky never reach an ActivityPub timeline. Everyone is left somewhere else.',
						'KNOTIA is not merely a multi-protocol client. It is an independent social network with its own accounts, social graph, posts and federation (KNP), and at the same time a junction that ties different protocols together through an interoperability layer.',
						'KNOT means knot. Becoming a knot between different networks and connecting independent networks — that is where the name KNOTIA comes from.'
					],
					buildTitle: 'What we build',
					notTitle: 'What we do not build',
					build: [
						'An independent social network with native accounts, social graph, posts and federation',
						'An interoperability layer connecting ActivityPub, Nostr, AT Protocol, Concrnt, Matrix and RSS',
						'An open-source implementation (AGPL-3.0) anyone can run on their own server',
						'Explicit protocol differences and a design that never widens visibility',
						'Identity linking based on proof of ownership for external accounts'
					],
					avoid: [
						'Magic that force-converts every protocol one-to-one',
						'A service that assumes custody of users’ secret keys',
						'An adversarial project whose only goal is replacing existing decentralized networks'
					],
					principlesTitle: 'What we believe',
					principles: [
						{ title: 'Independence', desc: 'No dependency on one company or protocol. Anyone can run a server and operate a community.' },
						{ title: 'Decentralization', desc: 'There is no single official server. Instances own their data and connect through KNP.' },
						{ title: 'Interoperability', desc: 'Cross boundaries without flattening protocol identity. State clearly what works.' },
						{ title: 'Openness', desc: 'Specs are public and code is shared under AGPL-3.0. Joining and leaving are free.' },
						{ title: 'User Sovereignty', desc: 'Identity belongs to the user. Custody of secret keys is never mandatory.' },
						{ title: 'Privacy by Design', desc: 'A followers-only post must never become public during conversion.' }
					],
					timelineTitle: 'How we got here',
					timeline: [
						{ version: 'v0.1', title: 'Foundation & KNP', desc: 'Protocol-agnostic models, adapter contracts, KNP v0.1, REST API and the SvelteKit client.' },
						{ version: 'v0.3', title: 'ActivityPub federation', desc: 'WebFinger, actor, HTTP Signatures, inbox/outbox and bidirectional Create / Follow / Like / Announce federation.' },
						{ version: 'v0.4', title: 'Nostr', desc: 'Relay pool, NIP-01 / 07 / 10 / 46, client signing, ownership proofs and automatic crossposting.' },
						{ version: 'v0.5', title: 'AT Protocol', desc: 'PDS sessions, record publishing, likes, reposts, follows, deletes and DID verification.' },
						{ version: 'v0.8', title: 'RSS / Atom & major UI', desc: 'Feed subscriptions, WebSub, PWA, multi-protocol UI, Concrnt, Matrix and admin features.' },
						{ version: `v${latestRelease.version}`, title: 'Today', desc: 'Lightbox, emoji, MFM, Concrnt selector, timeline gestures, plugin sandbox and remote account handover.' }
					],
					ossTitle: 'Open source under AGPL-3.0',
					ossDesc: 'KNOTIA’s code and specifications are public. Run an instance, modify it and operate your own community. If you offer a modified version as a network service, you must publish the modified source under the same AGPL-3.0 license.',
					license: 'Read the license',
					linksTitle: 'Get involved',
					links: [
						{ label: 'GitHub repository', href: GITHUB_URL, icon: 'github' as const, note: 'Source, issues and releases' },
						{ label: 'Documentation', href: resolve('/docs'), icon: 'book' as const, note: 'API, SDK and architecture' },
						{ label: 'Specifications', href: `${GITHUB_URL}/tree/main/specifications`, icon: 'layers' as const, note: 'Core, KNP and protocol specs' },
						{ label: 'Roadmap', href: `${GITHUB_URL}/blob/main/docs/roadmap.md`, icon: 'compass' as const, note: 'What comes next' }
					],
					ctaTitle: 'Join the knot.',
					ctaDesc: 'Visit the running instance or launch your own server.',
					ctaApp: 'Open KNOTIA',
					ctaSelf: 'Self-host it'
				}
	);
</script>

<svelte:head>
	<title>About — KNOTIA</title>
	<meta name="description" content={copy.lead} />
</svelte:head>

<section class="page-hero about-hero">
	<div class="container">
		<div class="about-hero-grid">
			<div>
				<span class="eyebrow">{copy.eyebrow}</span>
				<h1>
					{copy.titleTop}<br />
					<span class="gradient-text">{copy.titleBottom}</span>
				</h1>
				<p class="lead">{copy.lead}</p>
				<div class="hero-actions">
					<a class="btn btn-primary btn-lg" href={APP_URL} target="_blank" rel="noopener noreferrer">
						{copy.open}
						<Icon name="arrow-up-right" size={17} />
					</a>
					<a class="btn btn-ghost btn-lg" href={`${GITHUB_URL}/blob/main/docs/manifesto.md`} target="_blank" rel="noopener noreferrer">
						<Icon name="book" size={17} />
						{copy.manifesto}
					</a>
				</div>
			</div>
			<div class="about-logo" aria-hidden="true">
				<span class="logo-orbit o1"></span>
				<span class="logo-orbit o2"></span>
				<span class="logo-glow"></span>
				<Logo size={190} />
			</div>
		</div>
	</div>
</section>

<section class="section story-section">
	<div class="container story-grid">
		<div class="story-head" {@attach reveal()}>
			<span class="eyebrow">STORY</span>
			<h2>{copy.storyTitle}</h2>
		</div>
		<div class="story-body">
			{#each copy.story as paragraph, i (paragraph)}
				<p {@attach reveal({ delay: i * 80 })}>{paragraph}</p>
			{/each}
		</div>
	</div>
</section>

<section class="section build-section">
	<div class="container">
		<div class="build-grid">
			<article class="build-card build" {@attach reveal()}>
				<h2><span class="card-icon good"><Icon name="check" size={15} /></span>{copy.buildTitle}</h2>
				<ul>
					{#each copy.build as item (item)}
						<li><Icon name="check" size={14} /><span>{item}</span></li>
					{/each}
				</ul>
			</article>
			<article class="build-card avoid" {@attach reveal({ delay: 90 })}>
				<h2><span class="card-icon bad"><Icon name="close" size={15} /></span>{copy.notTitle}</h2>
				<ul>
					{#each copy.avoid as item (item)}
						<li><Icon name="close" size={14} /><span>{item}</span></li>
					{/each}
				</ul>
			</article>
		</div>
	</div>
</section>

<section class="section principles-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">PRINCIPLES</span>
			<h2>{copy.principlesTitle}</h2>
		</div>
		<div class="principles-grid">
			{#each copy.principles as principle, i (principle.title)}
				<article class="principle-card" {@attach reveal({ delay: (i % 3) * 70 })}>
					<span class="principle-num">0{i + 1}</span>
					<h3>{principle.title}</h3>
					<p>{principle.desc}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section timeline-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">HISTORY</span>
			<h2>{copy.timelineTitle}</h2>
		</div>
		<div class="timeline-grid">
			{#each copy.timeline as item, i (item.version)}
				<article class="timeline-card" {@attach reveal({ delay: (i % 3) * 70 })}>
					<span class="timeline-version">{item.version}</span>
					<h3>{item.title}</h3>
					<p>{item.desc}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section oss-section">
	<div class="container">
		<div class="oss-panel" {@attach reveal()}>
			<span class="oss-icon"><Icon name="shield" size={24} /></span>
			<div class="oss-copy">
				<h2>{copy.ossTitle}</h2>
				<p>{copy.ossDesc}</p>
			</div>
			<a class="btn btn-ghost" href={`${GITHUB_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
				<Icon name="external" size={15} />
				{copy.license}
			</a>
		</div>
	</div>
</section>

<section class="section links-section">
	<div class="container">
		<div class="section-head" {@attach reveal()}>
			<span class="eyebrow">COMMUNITY</span>
			<h2>{copy.linksTitle}</h2>
		</div>
		<div class="links-grid">
			{#each copy.links as link, i (link.label)}
				<a
					class="link-card"
					href={link.href}
					target={link.href.startsWith('http') ? '_blank' : undefined}
					rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
					{@attach reveal({ delay: (i % 4) * 60 })}
				>
					<span class="link-icon"><Icon name={link.icon} size={20} /></span>
					<div>
						<strong>{link.label}</strong>
						<span>{link.note}</span>
					</div>
					<Icon name="arrow-up-right" size={15} />
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section about-cta">
	<div class="container">
		<div class="cta-panel" {@attach reveal()}>
			<div>
				<h2>{copy.ctaTitle}</h2>
				<p>{copy.ctaDesc}</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-primary btn-lg" href={APP_URL} target="_blank" rel="noopener noreferrer">
					{copy.ctaApp}
					<Icon name="arrow-up-right" size={17} />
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
	.about-hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
		gap: 30px;
		align-items: center;
	}
	.about-logo {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 250px;
	}
	.about-logo :global(img) {
		position: relative;
		z-index: 2;
		animation: float-y 7s ease-in-out infinite;
	}
	.logo-glow {
		position: absolute;
		width: 230px;
		height: 230px;
		border-radius: 50%;
		background: radial-gradient(circle, color-mix(in srgb, var(--accent-2) 32%, transparent), transparent 68%);
		filter: blur(26px);
		animation: pulse-glow 6s ease-in-out infinite;
	}
	.logo-orbit {
		position: absolute;
		border-radius: 50%;
		border: 1px dashed var(--orbit-ring);
	}
	.logo-orbit.o1 {
		width: 250px;
		height: 250px;
		animation: spin-slow 28s linear infinite;
	}
	.logo-orbit.o2 {
		width: 310px;
		height: 310px;
		border-color: var(--orbit-ring-soft);
		animation: spin-slow 44s linear infinite reverse;
	}
	@keyframes spin-slow {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes pulse-glow {
		0%,
		100% {
			opacity: 0.7;
			transform: scale(0.96);
		}
		50% {
			opacity: 1;
			transform: scale(1.06);
		}
	}
	.story-section {
		border-top: 1px solid var(--border-soft);
		padding-top: 64px;
	}
	.story-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
		gap: 48px;
		align-items: start;
	}
	.story-head,
	.section-head {
		max-width: 640px;
	}
	.story-head h2,
	.section-head h2 {
		margin-top: 12px;
		font-size: clamp(1.65rem, 3vw, 2.35rem);
		letter-spacing: -0.035em;
	}
	.section-head {
		margin-bottom: 32px;
	}
	.story-body {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.story-body p {
		color: var(--muted);
		font-size: 14px;
		line-height: 1.95;
	}
	.story-body p:first-child {
		color: var(--text-soft);
		font-size: 15px;
	}
	.build-grid {
		display: grid;
		grid-template-columns: 1.15fr 0.85fr;
		gap: 15px;
	}
	.build-card {
		padding: 26px;
		border-radius: 20px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 78%, transparent);
	}
	.build-card.build {
		border-color: color-mix(in srgb, var(--ok) 24%, var(--border));
		background: linear-gradient(150deg, color-mix(in srgb, var(--ok) 6%, var(--bg-elev)), var(--bg-elev));
	}
	.build-card.avoid {
		border-color: color-mix(in srgb, var(--err) 20%, var(--border));
		background: linear-gradient(150deg, color-mix(in srgb, var(--err) 5%, var(--bg-elev)), var(--bg-elev));
	}
	.build-card h2 {
		display: flex;
		align-items: center;
		gap: 9px;
		font-size: 17px;
		letter-spacing: -0.025em;
		margin-bottom: 16px;
	}
	.card-icon {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 9px;
		flex: none;
	}
	.card-icon.good {
		color: var(--ok);
		background: color-mix(in srgb, var(--ok) 13%, transparent);
	}
	.card-icon.bad {
		color: var(--err);
		background: color-mix(in srgb, var(--err) 12%, transparent);
	}
	.build-card ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.build-card li {
		display: flex;
		align-items: flex-start;
		gap: 8px;
		font-size: 12.5px;
		line-height: 1.65;
		color: var(--text-soft);
	}
	.build li :global(svg) {
		color: var(--ok);
		flex: none;
		margin-top: 3px;
	}
	.avoid li :global(svg) {
		color: var(--err);
		flex: none;
		margin-top: 3px;
	}
	.principles-section {
		border-top: 1px solid var(--border-soft);
		border-bottom: 1px solid var(--border-soft);
		background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-elev) 24%, transparent), transparent);
	}
	.principles-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 13px;
	}
	.principle-card {
		padding: 22px;
		border-radius: 17px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 76%, transparent);
	}
	.principle-num {
		display: block;
		margin-bottom: 13px;
		font-family: var(--font-mono);
		font-size: 10.5px;
		font-weight: 700;
		color: var(--accent-3);
		letter-spacing: 0.07em;
	}
	.principle-card h3 {
		font-size: 15px;
		margin-bottom: 6px;
	}
	.principle-card p {
		color: var(--muted);
		font-size: 12px;
		line-height: 1.7;
	}
	.timeline-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 13px;
	}
	.timeline-card {
		padding: 21px;
		border-radius: 17px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 74%, transparent);
		transition:
			border-color 0.22s ease,
			transform 0.22s ease;
	}
	.timeline-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 36%, var(--border));
		transform: translateY(-3px);
	}
	.timeline-version {
		display: inline-block;
		margin-bottom: 11px;
		font-family: var(--font-mono);
		font-size: 10.5px;
		font-weight: 700;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 10%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 20%, transparent);
		border-radius: 6px;
		padding: 2px 7px;
	}
	.timeline-card h3 {
		font-size: 14.5px;
		margin-bottom: 6px;
	}
	.timeline-card p {
		color: var(--muted);
		font-size: 11.5px;
		line-height: 1.7;
	}
	.oss-section {
		padding-top: 24px;
		padding-bottom: 24px;
	}
	.oss-panel {
		display: flex;
		align-items: center;
		gap: 18px;
		padding: 26px 28px;
		border-radius: 20px;
		border: 1px solid color-mix(in srgb, var(--accent-2) 26%, var(--border));
		background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 8%, var(--bg-elev)), var(--bg-elev) 62%, color-mix(in srgb, var(--accent-3) 6%, var(--bg-elev)));
		flex-wrap: wrap;
	}
	.oss-icon {
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		border-radius: 14px;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-2) 22%, transparent);
		flex: none;
	}
	.oss-copy {
		flex: 1;
		min-width: 240px;
	}
	.oss-copy h2 {
		font-size: 17px;
		letter-spacing: -0.025em;
	}
	.oss-copy p {
		margin-top: 6px;
		color: var(--muted);
		font-size: 12.5px;
		line-height: 1.7;
		max-width: 700px;
	}
	.links-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
	}
	.link-card {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 16px 18px;
		border-radius: 15px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 76%, transparent);
		text-decoration: none;
		transition:
			border-color 0.2s ease,
			transform 0.2s ease,
			background 0.2s ease;
	}
	.link-card:hover {
		border-color: color-mix(in srgb, var(--accent-2) 40%, var(--border));
		background: var(--bg-elev);
		transform: translateY(-2px);
	}
	.link-icon {
		display: grid;
		place-items: center;
		width: 38px;
		height: 38px;
		border-radius: 11px;
		color: var(--accent-3);
		background: color-mix(in srgb, var(--accent-2) 10%, transparent);
		flex: none;
	}
	.link-card div {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.link-card strong {
		font-size: 13px;
	}
	.link-card span:not(.link-icon) {
		font-size: 11px;
		color: var(--muted);
	}
	.link-card > :global(svg) {
		margin-left: auto;
		color: var(--muted);
		flex: none;
	}
	.about-cta {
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
		color: var(--muted);
		font-size: 13px;
	}
	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	@media (max-width: 900px) {
		.about-hero-grid {
			grid-template-columns: 1fr;
		}
		.about-logo {
			min-height: 190px;
			order: -1;
		}
		.about-logo :global(img) {
			width: 140px !important;
			height: 140px !important;
		}
		.logo-orbit.o1 {
			width: 180px;
			height: 180px;
		}
		.logo-orbit.o2 {
			width: 220px;
			height: 220px;
		}
		.story-grid,
		.build-grid {
			grid-template-columns: 1fr;
		}
		.principles-grid,
		.timeline-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 600px) {
		.principles-grid,
		.timeline-grid,
		.links-grid {
			grid-template-columns: 1fr;
		}
		.cta-panel {
			padding: 24px 18px;
		}
	}
</style>
