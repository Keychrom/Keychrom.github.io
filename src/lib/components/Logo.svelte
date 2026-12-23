<script lang="ts">
	import { asset } from '$app/paths';

	let { size = 36, alt = '', class: className = '' }: { size?: number; alt?: string; class?: string } = $props();
</script>

<img
	src={asset('logo.png')}
	{alt}
	width={size}
	height={size}
	class="knotia-logo {className}"
	loading="eager"
	decoding="async"
/>

<style>
	.knotia-logo {
		display: block;
		object-fit: contain;
		filter: drop-shadow(0 0 14px rgba(53, 199, 255, 0.28));
	}
</style>
