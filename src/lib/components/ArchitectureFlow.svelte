<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import Icon from './Icon.svelte';

	const layers = $derived(
		i18n.locale === 'ja'
			? [
					{
						index: '01',
						name: 'KNOTIA Core',
						tag: 'Protocol-agnostic',
						description: 'アカウント、ソーシャルグラフ、投稿、インタラクション、通知、メディア、モデレーション。外部プロトコルに依存しないドメインの中核です。',
						chips: ['Identity', 'Social Graph', 'Posts', 'Interactions', 'Notifications', 'Media', 'Moderation'],
						color: '#8b6cff'
					},
					{
						index: '02',
						name: 'Interoperability Layer',
						tag: 'Boundary control',
						description: 'ID解決、オブジェクト変換、Activityルーティング、ケイパビリティ判定、配送キュー。公開範囲を広げない安全境界として機能します。',
						chips: ['Identity Resolver', 'Object Mapper', 'Activity Router', 'Capability Manager', 'Delivery Queue'],
						color: '#4f8cff'
					},
					{
						index: '03',
						name: 'Protocol Adapters',
						tag: 'Plug in, plug out',
						description: 'KNP、ActivityPub、Nostr、AT Protocol、Concrnt、Matrix、RSS / Atom、そしてサンドボックス化されたカスタムHTTPアダプター。',
						chips: ['KNP', 'ActivityPub', 'Nostr', 'AT Protocol', 'Concrnt', 'Matrix', 'RSS / Atom', 'Custom Adapter'],
						color: '#35c7ff'
					}
				]
			: [
					{
						index: '01',
						name: 'KNOTIA Core',
						tag: 'Protocol-agnostic',
						description: 'Accounts, social graph, posts, interactions, notifications, media and moderation. A domain core that never depends on an external protocol.',
						chips: ['Identity', 'Social Graph', 'Posts', 'Interactions', 'Notifications', 'Media', 'Moderation'],
						color: '#8b6cff'
					},
					{
						index: '02',
						name: 'Interoperability Layer',
						tag: 'Boundary control',
						description: 'Identity resolution, object mapping, activity routing, capability checks and the delivery queue. Acts as the safety boundary that never widens visibility.',
						chips: ['Identity Resolver', 'Object Mapper', 'Activity Router', 'Capability Manager', 'Delivery Queue'],
						color: '#4f8cff'
					},
					{
						index: '03',
						name: 'Protocol Adapters',
						tag: 'Plug in, plug out',
						description: 'KNP, ActivityPub, Nostr, AT Protocol, Concrnt, Matrix, RSS / Atom, and sandboxed custom HTTP adapter plugins.',
						chips: ['KNP', 'ActivityPub', 'Nostr', 'AT Protocol', 'Concrnt', 'Matrix', 'RSS / Atom', 'Custom Adapter'],
						color: '#35c7ff'
					}
				]
	);
</script>

<div class="arch-flow">
	{#each layers as layer, index (layer.index)}
		<article class="arch-layer" style={`--lc:${layer.color}`}>
			<div class="layer-rail" aria-hidden="true">
				<span class="layer-num">{layer.index}</span>
				<span class="layer-node"></span>
			</div>
			<div class="layer-body">
				<div class="layer-head">
					<h3>{layer.name}</h3>
					<span class="layer-tag">{layer.tag}</span>
				</div>
				<p>{layer.description}</p>
				<div class="layer-chips">
					{#each layer.chips as chip (chip)}
						<span>{chip}</span>
					{/each}
				</div>
			</div>
		</article>
		{#if index < layers.length - 1}
			<div class="arch-link" aria-hidden="true">
				<span class="link-line"></span>
				<span class="link-dot"></span>
				<Icon name="chevron-down" size={16} />
			</div>
		{/if}
	{/each}
</div>

<style>
	.arch-flow {
		display: flex;
		flex-direction: column;
		gap: 0;
	}
	.arch-layer {
		display: grid;
		grid-template-columns: 52px minmax(0, 1fr);
		gap: 16px;
		position: relative;
	}
	.layer-rail {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}
	.layer-num {
		display: grid;
		place-items: center;
		width: 38px;
		height: 38px;
		border-radius: 12px;
		background: color-mix(in srgb, var(--lc) 12%, var(--bg-elev));
		border: 1px solid color-mix(in srgb, var(--lc) 38%, var(--border));
		color: var(--lc);
		font-size: 11px;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		box-shadow: 0 0 20px color-mix(in srgb, var(--lc) 14%, transparent);
	}
	.layer-node {
		flex: 1;
		width: 1px;
		background: linear-gradient(180deg, color-mix(in srgb, var(--lc) 45%, transparent), transparent);
	}
	.layer-body {
		padding: 22px 24px;
		border: 1px solid var(--border);
		border-radius: 18px;
		background: linear-gradient(135deg, color-mix(in srgb, var(--lc) 5%, var(--bg-elev)), var(--bg-elev));
		transition:
			border-color 0.25s ease,
			transform 0.25s ease,
			box-shadow 0.25s ease;
	}
	.layer-body:hover {
		border-color: color-mix(in srgb, var(--lc) 38%, var(--border));
		transform: translateX(3px);
		box-shadow: 0 12px 32px color-mix(in srgb, var(--lc) 10%, transparent);
	}
	.layer-head {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-wrap: wrap;
	}
	.layer-head h3 {
		margin: 0;
		font-size: 17px;
		font-weight: 800;
		letter-spacing: -0.02em;
	}
	.layer-tag {
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--lc);
		background: color-mix(in srgb, var(--lc) 11%, transparent);
		border: 1px solid color-mix(in srgb, var(--lc) 24%, transparent);
		border-radius: 999px;
		padding: 2px 8px;
	}
	.layer-body p {
		margin: 10px 0 14px;
		color: var(--muted);
		font-size: 13px;
		line-height: 1.7;
	}
	.layer-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.layer-chips span {
		padding: 3px 8px;
		border-radius: 7px;
		background: var(--bg);
		border: 1px solid var(--border);
		font-size: 10.5px;
		font-weight: 600;
		color: var(--text-soft);
		font-family: var(--font-mono);
	}
	.arch-link {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 46px;
		margin-left: 19px;
		width: 14px;
		color: var(--muted);
		overflow: visible;
	}
	.link-line {
		position: absolute;
		top: -6px;
		bottom: -6px;
		width: 1px;
		background: linear-gradient(180deg, transparent, var(--border-strong), transparent);
	}
	.link-dot {
		position: absolute;
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--accent-3);
		box-shadow: 0 0 10px var(--accent-3);
		animation: flow-down 2.6s ease-in-out infinite;
	}
	@keyframes flow-down {
		0% {
			top: 2px;
			opacity: 0;
		}
		20% {
			opacity: 1;
		}
		80% {
			opacity: 1;
		}
		100% {
			top: calc(100% - 4px);
			opacity: 0;
		}
	}
	@media (max-width: 560px) {
		.arch-layer {
			grid-template-columns: 38px minmax(0, 1fr);
			gap: 10px;
		}
		.layer-num {
			width: 32px;
			height: 32px;
			border-radius: 10px;
			font-size: 10px;
		}
		.layer-body {
			padding: 17px 16px;
		}
		.arch-link {
			margin-left: 15px;
			height: 36px;
		}
	}
</style>
