<script lang="ts">
	import type { Protocol } from '#lib/data/protocols.ts';

	let {
		protocol,
		size = 'md'
	}: { protocol: Pick<Protocol, 'glyph' | 'color' | 'soft' | 'name'>; size?: 'sm' | 'md' | 'lg' } = $props();
</script>

<span
	class="protocol-mark {size}"
	style={`--pcolor:${protocol.color};--psoft:${protocol.soft}`}
	aria-hidden="true"
>
	<span>{protocol.glyph}</span>
</span>

<style>
	.protocol-mark {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: none;
		width: 38px;
		height: 38px;
		border-radius: 12px;
		background: var(--psoft);
		border: 1px solid color-mix(in srgb, var(--pcolor) 36%, transparent);
		color: var(--pcolor);
		font-weight: 800;
		font-size: 13px;
		letter-spacing: -0.03em;
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
	}
	.protocol-mark.sm {
		width: 28px;
		height: 28px;
		border-radius: 9px;
		font-size: 10px;
	}
	.protocol-mark.lg {
		width: 52px;
		height: 52px;
		border-radius: 16px;
		font-size: 17px;
	}
</style>
