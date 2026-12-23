<script lang="ts">
	export type IconName =
		| 'arrow-right'
		| 'arrow-up-right'
		| 'github'
		| 'sun'
		| 'moon'
		| 'globe'
		| 'menu'
		| 'close'
		| 'check'
		| 'shield'
		| 'link'
		| 'layers'
		| 'message'
		| 'image'
		| 'bell'
		| 'lock'
		| 'key'
		| 'server'
		| 'plug'
		| 'rss'
		| 'copy'
		| 'external'
		| 'chevron-down'
		| 'play'
		| 'send'
		| 'zap'
		| 'code'
		| 'users'
		| 'sparkles'
		| 'activity'
		| 'compass'
		| 'radio'
		| 'grid'
		| 'feather'
		| 'refresh'
		| 'search'
		| 'terminal'
		| 'book'
		| 'box'
		| 'heart'
		| 'repeat'
		| 'sliders'
		| 'database'
		| 'cpu'
		| 'cloud'
		| 'git-branch'
		| 'eye';

	let {
		name,
		size = 20,
		strokeWidth = 1.8,
		label = ''
	}: { name: IconName; size?: number; strokeWidth?: number; label?: string } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={strokeWidth}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden={label ? undefined : 'true'}
	role={label ? 'img' : undefined}
	aria-label={label || undefined}
	class="icon"
>
	{#if name === 'github'}
		<path
			fill="currentColor"
			stroke="none"
			d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
		/>
	{:else if name === 'arrow-right'}
		<path d="M5 12h14M13 6l6 6-6 6" />
	{:else if name === 'arrow-up-right'}
		<path d="M7 17 17 7M7 7h10v10" />
	{:else if name === 'sun'}
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
	{:else if name === 'moon'}
		<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
	{:else if name === 'globe'}
		<circle cx="12" cy="12" r="9" />
		<path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
	{:else if name === 'menu'}
		<path d="M4 7h16M4 12h16M4 17h16" />
	{:else if name === 'close'}
		<path d="M6 6l12 12M18 6 6 18" />
	{:else if name === 'check'}
		<path d="M20 6 9 17l-5-5" />
	{:else if name === 'shield'}
		<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
		<path d="m9 12 2 2 4-4" />
	{:else if name === 'link'}
		<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
		<path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
	{:else if name === 'layers'}
		<path d="m12 2 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5" />
	{:else if name === 'message'}
		<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
	{:else if name === 'image'}
		<rect x="3" y="3" width="18" height="18" rx="2" />
		<circle cx="8.5" cy="8.5" r="1.5" />
		<path d="m21 15-5-5L5 21" />
	{:else if name === 'bell'}
		<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
	{:else if name === 'lock'}
		<rect x="4" y="11" width="16" height="10" rx="2" />
		<path d="M8 11V7a4 4 0 0 1 8 0v4" />
	{:else if name === 'key'}
		<circle cx="7.5" cy="15.5" r="4.5" />
		<path d="m10.5 12.5 8-8M15 8l3 3M17.5 5.5l3 3" />
	{:else if name === 'server'}
		<rect x="3" y="4" width="18" height="7" rx="2" />
		<rect x="3" y="13" width="18" height="7" rx="2" />
		<path d="M7 8h.01M7 17h.01" />
	{:else if name === 'plug'}
		<path d="M12 22v-5M9 7V2M15 7V2M6 7h12v4a6 6 0 0 1-12 0V7z" />
	{:else if name === 'rss'}
		<path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
		<circle cx="5" cy="19" r="1" fill="currentColor" />
	{:else if name === 'copy'}
		<rect x="9" y="9" width="12" height="12" rx="2" />
		<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
	{:else if name === 'external'}
		<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
	{:else if name === 'chevron-down'}
		<path d="m6 9 6 6 6-6" />
	{:else if name === 'play'}
		<path d="m7 4 13 8-13 8V4z" fill="currentColor" stroke="none" />
	{:else if name === 'send'}
		<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
	{:else if name === 'zap'}
		<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
	{:else if name === 'code'}
		<path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16" />
	{:else if name === 'users'}
		<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
		<circle cx="9" cy="7" r="4" />
		<path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
	{:else if name === 'sparkles'}
		<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15zM5 14l.6 1.6L7 16l-1.4.6L5 18l-.6-1.4L3 16l1.4-.4L5 14z" />
	{:else if name === 'activity'}
		<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
	{:else if name === 'compass'}
		<circle cx="12" cy="12" r="9" />
		<path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8z" />
	{:else if name === 'radio'}
		<circle cx="12" cy="12" r="2" />
		<path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2" />
	{:else if name === 'grid'}
		<rect x="3" y="3" width="7" height="7" rx="1" />
		<rect x="14" y="3" width="7" height="7" rx="1" />
		<rect x="3" y="14" width="7" height="7" rx="1" />
		<rect x="14" y="14" width="7" height="7" rx="1" />
	{:else if name === 'feather'}
		<path d="M20.2 3.8a5 5 0 0 0-7 0L5 12v7h7l8.2-8.2a5 5 0 0 0 0-7zM16 8 2 22M17.5 15H9" />
	{:else if name === 'refresh'}
		<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M3 16v-4h4M21 8V4h-4" />
	{:else if name === 'search'}
		<circle cx="11" cy="11" r="7" />
		<path d="m21 21-4.3-4.3" />
	{:else if name === 'terminal'}
		<path d="m4 17 6-6-6-6M12 19h8" />
	{:else if name === 'book'}
		<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" />
	{:else if name === 'box'}
		<path d="m21 8-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" />
	{:else if name === 'heart'}
		<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
	{:else if name === 'repeat'}
		<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />
	{:else if name === 'sliders'}
		<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
	{:else if name === 'database'}
		<ellipse cx="12" cy="5" rx="9" ry="3" />
		<path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
	{:else if name === 'cpu'}
		<rect x="6" y="6" width="12" height="12" rx="2" />
		<path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
	{:else if name === 'cloud'}
		<path d="M17.5 19H7a5 5 0 0 1-.9-9.9A7 7 0 0 1 19.6 11 4 4 0 0 1 17.5 19z" />
	{:else if name === 'git-branch'}
		<circle cx="6" cy="4" r="2" />
		<circle cx="6" cy="20" r="2" />
		<circle cx="18" cy="8" r="2" />
		<path d="M6 6v12M6 12h6a6 6 0 0 0 6-6" />
	{:else if name === 'eye'}
		<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
		<circle cx="12" cy="12" r="3" />
	{/if}
</svg>

<style>
	.icon {
		flex: none;
		display: inline-block;
		vertical-align: middle;
	}
</style>
