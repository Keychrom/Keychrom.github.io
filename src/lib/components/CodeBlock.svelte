<script lang="ts">
	import Icon from './Icon.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	let { code, label = '', language = 'bash' }: { code: string; label?: string; language?: string } = $props();
	let copied = $state(false);

	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			setTimeout(() => (copied = false), 1600);
		} catch {
			copied = false;
		}
	}
</script>

<div class="code-card">
	<div class="code-head">
		<span class="code-label">
			<span class="dot"></span>
			{label || language}
		</span>
		<button class="copy-btn" type="button" onclick={copy} aria-label={i18n.locale === 'ja' ? 'コードをコピー' : 'Copy code'}>
			<Icon name={copied ? 'check' : 'copy'} size={14} />
			<span>{copied ? (i18n.locale === 'ja' ? 'コピーしました' : 'Copied') : i18n.locale === 'ja' ? 'コピー' : 'Copy'}</span>
		</button>
	</div>
	<pre><code>{code}</code></pre>
</div>

<style>
	.code-card {
		border: 1px solid var(--border);
		border-radius: 16px;
		background: var(--code-bg);
		overflow: hidden;
		box-shadow: var(--shadow-sm);
	}
	.code-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 9px 12px 9px 15px;
		border-bottom: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 65%, transparent);
	}
	.code-label {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--accent), var(--accent-2));
		box-shadow: 0 0 10px color-mix(in srgb, var(--accent-2) 60%, transparent);
	}
	.copy-btn {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 5px 9px;
		border-radius: 8px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--muted);
		font-size: 11px;
		font-weight: 600;
		transition:
			color 0.18s ease,
			background 0.18s ease,
			border-color 0.18s ease;
	}
	.copy-btn:hover {
		color: var(--text);
		background: var(--bg-elev);
		border-color: var(--border);
	}
	pre {
		margin: 0;
		padding: 18px;
		overflow-x: auto;
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1.7;
		color: var(--code-text);
		tab-size: 2;
	}
	code {
		font-family: inherit;
	}
</style>
