<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { protocols } from '#lib/data/protocols.ts';

	const defs = [
		{ id: 'knp', left: '50%', top: '3%', path: 'M50 50 C 53 36, 50 20, 50 7', delay: '0s' },
		{ id: 'activitypub', left: '89%', top: '24%', path: 'M50 50 C 65 44, 79 34, 90 23', delay: '-0.7s' },
		{ id: 'nostr', left: '85%', top: '77%', path: 'M50 50 C 63 58, 76 70, 86 78', delay: '-1.4s' },
		{ id: 'atproto', left: '50%', top: '96%', path: 'M50 50 C 47 64, 50 82, 50 95', delay: '-2.1s' },
		{ id: 'concrnt', left: '15%', top: '77%', path: 'M50 50 C 37 58, 24 70, 14 78', delay: '-2.8s' },
		{ id: 'matrix', left: '11%', top: '24%', path: 'M50 50 C 35 44, 21 34, 10 23', delay: '-3.5s' }
	];

	const nodes = defs.map((def) => ({
		...def,
		protocol: protocols.find((p) => p.id === def.id)!
	}));
</script>

<div class="orbit-wrap" aria-label={i18n.locale === 'ja' ? 'KNOTIAが複数のプロトコルをつなぐ様子' : 'KNOTIA connecting multiple protocols'} role="img">
	<div class="orbit-halo" aria-hidden="true"></div>
	<svg class="orbit-lines" viewBox="0 0 100 100" aria-hidden="true">
		<defs>
			<linearGradient id="orbit-line-grad" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#8b6cff" stop-opacity="0.75" />
				<stop offset="50%" stop-color="#4f8cff" stop-opacity="0.55" />
				<stop offset="100%" stop-color="#35c7ff" stop-opacity="0.75" />
			</linearGradient>
		</defs>
		{#each nodes as node (node.id)}
			<path class="orbit-base" d={node.path} />
			<path
				class="orbit-flow"
				d={node.path}
				pathLength="100"
				style={`animation-delay:${node.delay}`}
			/>
		{/each}
	</svg>

	<div class="orbit-rings" aria-hidden="true">
		<span class="ring ring-a"></span>
		<span class="ring ring-b"></span>
		<span class="ring ring-c"></span>
	</div>

	<div class="orbit-core" aria-hidden="true">
		<span class="core-glow"></span>
		<span class="core-ring"></span>
		<span class="core-logo">
			<img src={asset('logo.png')} alt="" width="132" height="132" loading="eager" decoding="async" />
		</span>
		<span class="core-label">KNOTIA</span>
	</div>

	{#each nodes as node (node.id)}
		<a
			class="orbit-node"
			href={`${resolve('/protocols')}#${node.id}`}
			style={`left:${node.left};top:${node.top};--pcolor:${node.protocol.color};--psoft:${node.protocol.soft}`}
			aria-label={node.protocol.name}
		>
			<span class="node-dot"></span>
			<span class="node-glyph">{node.protocol.glyph}</span>
			<span class="node-name">{node.protocol.name}</span>
		</a>
	{/each}
</div>

<style>
	.orbit-wrap {
		position: relative;
		width: 100%;
		max-width: 560px;
		aspect-ratio: 1 / 1;
		margin: 0 auto;
		isolation: isolate;
	}
	.orbit-halo {
		position: absolute;
		inset: 6%;
		border-radius: 50%;
		background:
			radial-gradient(circle at 50% 50%, rgba(79, 140, 255, 0.2), transparent 58%),
			radial-gradient(circle at 32% 30%, rgba(139, 108, 255, 0.16), transparent 46%),
			radial-gradient(circle at 70% 72%, rgba(53, 199, 255, 0.14), transparent 48%);
		filter: blur(8px);
		animation: halo-breathe 8s ease-in-out infinite;
		z-index: -1;
	}
	.orbit-lines {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.orbit-base {
		fill: none;
		stroke: var(--orbit-base);
		stroke-width: 0.45;
		vector-effect: non-scaling-stroke;
	}
	.orbit-flow {
		fill: none;
		stroke: url(#orbit-line-grad);
		stroke-width: 1.3;
		stroke-linecap: round;
		stroke-dasharray: 14 86;
		stroke-dashoffset: 100;
		animation: orbit-flow 4.2s linear infinite;
		filter: drop-shadow(0 0 3px rgba(79, 140, 255, 0.55));
	}
	.orbit-rings {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.ring {
		position: absolute;
		left: 50%;
		top: 50%;
		border-radius: 50%;
		border: 1px dashed var(--orbit-ring);
		transform: translate(-50%, -50%);
	}
	.ring-a {
		width: 68%;
		height: 68%;
		animation: spin 26s linear infinite;
	}
	.ring-b {
		width: 86%;
		height: 86%;
		border-style: solid;
		border-color: var(--orbit-ring-soft);
		animation: spin-reverse 40s linear infinite;
	}
	.ring-c {
		width: 50%;
		height: 50%;
		border-color: color-mix(in srgb, var(--accent-3) 18%, transparent);
		animation: spin 18s linear infinite;
	}
	.orbit-core {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 31%;
		aspect-ratio: 1;
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
		z-index: 3;
	}
	.core-glow {
		position: absolute;
		inset: -26%;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(79, 140, 255, 0.35), rgba(53, 199, 255, 0.12) 45%, transparent 70%);
		filter: blur(12px);
		animation: halo-breathe 5s ease-in-out infinite;
	}
	.core-ring {
		position: absolute;
		inset: -9%;
		border-radius: 50%;
		background: conic-gradient(
			from 0deg,
			transparent 0 52%,
			rgba(139, 108, 255, 0.85) 72%,
			rgba(53, 199, 255, 0.95) 90%,
			transparent 100%
		);
		-webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
		mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
		opacity: 0.9;
		animation: core-spin 9s linear infinite;
	}
	.core-logo {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background: radial-gradient(circle at 50% 35%, #1a2136, #0a0e18 72%);
		border: 1px solid rgba(120, 170, 255, 0.35);
		box-shadow:
			0 0 42px rgba(53, 199, 255, 0.26),
			inset 0 1px 0 rgba(255, 255, 255, 0.12);
		display: grid;
		place-items: center;
		overflow: hidden;
	}
	.core-logo img {
		width: 82%;
		height: 82%;
		object-fit: contain;
		animation: core-float 6s ease-in-out infinite;
		filter: drop-shadow(0 0 18px rgba(53, 199, 255, 0.38));
	}
	.core-label {
		position: absolute;
		bottom: -18%;
		font-size: 9px;
		font-weight: 800;
		letter-spacing: 0.26em;
		color: var(--accent-3);
		text-transform: uppercase;
	}
	.orbit-node {
		position: absolute;
		z-index: 4;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 5px 9px 5px 6px;
		border-radius: 999px;
		background: color-mix(in srgb, var(--bg-elev) 88%, transparent);
		border: 1px solid color-mix(in srgb, var(--pcolor) 32%, var(--border));
		color: var(--text);
		text-decoration: none;
		font-size: 11px;
		font-weight: 650;
		white-space: nowrap;
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
		backdrop-filter: blur(8px);
		transform: translate(-50%, -50%);
		animation: node-float 7s ease-in-out infinite;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease,
			background 0.2s ease;
	}
	.orbit-node:nth-of-type(odd) {
		animation-delay: -2.5s;
	}
	.orbit-node:nth-of-type(3n) {
		animation-delay: -4.5s;
	}
	.orbit-node:hover {
		border-color: var(--pcolor);
		background: color-mix(in srgb, var(--pcolor) 14%, var(--bg-elev));
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--pcolor) 12%, transparent), 0 10px 26px rgba(0, 0, 0, 0.28);
	}
	.node-dot {
		position: absolute;
		left: 2px;
		top: 2px;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--pcolor);
		box-shadow: 0 0 8px var(--pcolor);
		animation: dot-blink 2.4s ease-in-out infinite;
	}
	.node-glyph {
		display: grid;
		place-items: center;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: var(--psoft);
		color: var(--pcolor);
		font-size: 9px;
		font-weight: 850;
		letter-spacing: -0.04em;
	}
	.node-name {
		font-size: 11px;
		letter-spacing: 0.01em;
	}
	@keyframes orbit-flow {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes halo-breathe {
		0%,
		100% {
			opacity: 0.72;
			transform: scale(1);
		}
		50% {
			opacity: 1;
			transform: scale(1.06);
		}
	}
	@keyframes core-float {
		0%,
		100% {
			transform: translateY(0) scale(1);
		}
		50% {
			transform: translateY(-3px) scale(1.02);
		}
	}
	@keyframes node-float {
		0%,
		100% {
			translate: 0 0;
		}
		50% {
			translate: 0 -5px;
		}
	}
	@keyframes dot-blink {
		0%,
		100% {
			opacity: 0.5;
		}
		50% {
			opacity: 1;
		}
	}
	@keyframes spin {
		to {
			transform: translate(-50%, -50%) rotate(360deg);
		}
	}
	@keyframes core-spin {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes spin-reverse {
		to {
			transform: translate(-50%, -50%) rotate(-360deg);
		}
	}
	@media (max-width: 560px) {
		.orbit-wrap {
			max-width: 370px;
		}
		.orbit-node {
			padding: 4px 7px 4px 4px;
			gap: 4px;
			font-size: 10px;
		}
		.node-glyph {
			width: 20px;
			height: 20px;
			font-size: 8px;
		}
		.core-label {
			bottom: -24%;
		}
	}
</style>
