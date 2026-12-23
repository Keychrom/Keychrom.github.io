<script lang="ts">
	let {
		eyebrow = '',
		title,
		description = '',
		align = 'center'
	}: { eyebrow?: string; title: string; description?: string; align?: 'left' | 'center' } = $props();
</script>

<header class="section-head {align}">
	{#if eyebrow}
		<span class="eyebrow">{eyebrow}</span>
	{/if}
	<h2>{title}</h2>
	{#if description}
		<p class="lead">{description}</p>
	{/if}
</header>

<style>
	.section-head {
		max-width: 720px;
		margin-bottom: 48px;
	}
	.section-head.center {
		margin-left: auto;
		margin-right: auto;
		text-align: center;
	}
	h2 {
		margin: 12px 0 0;
		font-size: clamp(1.75rem, 3.4vw, 2.65rem);
		line-height: 1.18;
		letter-spacing: -0.035em;
		font-weight: 800;
		text-wrap: balance;
	}
	.lead {
		margin: 16px 0 0;
		color: var(--muted);
		font-size: 1rem;
		line-height: 1.75;
		text-wrap: pretty;
	}
	.section-head.center .lead {
		margin-left: auto;
		margin-right: auto;
	}
</style>
