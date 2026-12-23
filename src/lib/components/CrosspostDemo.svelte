<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { i18n } from '#lib/i18n.svelte.ts';
	import Icon from './Icon.svelte';

	type TargetId = 'knotia' | 'activitypub' | 'nostr' | 'atproto' | 'concrnt';
	type Status = 'idle' | 'sending' | 'done' | 'skipped';

	interface Target {
		id: TargetId;
		name: string;
		glyph: string;
		color: string;
		soft: string;
		note: { ja: string; en: string };
	}

	const targets: Target[] = [
		{ id: 'knotia', name: 'KNOTIA', glyph: 'K', color: '#8b6cff', soft: 'rgba(139,108,255,.14)', note: { ja: 'ネイティブ投稿 + KNP 配信', en: 'Native post + KNP delivery' } },
		{ id: 'activitypub', name: 'ActivityPub', glyph: 'A', color: '#5b8def', soft: 'rgba(91,141,239,.14)', note: { ja: 'Create Note を署名配信', en: 'Signed Create Note' } },
		{ id: 'nostr', name: 'Nostr', glyph: 'N', color: '#f59e0b', soft: 'rgba(245,158,11,.14)', note: { ja: 'kind 1 をクライアント署名', en: 'Client-signed kind 1' } },
		{ id: 'atproto', name: 'AT Protocol', glyph: 'AT', color: '#38bdf8', soft: 'rgba(56,189,248,.14)', note: { ja: 'PDS にレコード作成', en: 'Record created on PDS' } },
		{ id: 'concrnt', name: 'Concrnt', glyph: 'C', color: '#34d399', soft: 'rgba(52,211,153,.14)', note: { ja: 'サブキー署名でコミット', en: 'Subkey-signed commit' } }
	];

	const copy = $derived(
		i18n.locale === 'ja'
			? {
					kicker: 'CROSSPOST DEMO',
					title: 'ひとつの投稿を、すべてのネットワークへ。',
					body: '投稿先を選んで「投稿をシミュレート」を押すと、KNOTIA が各プロトコルへどう配信するかを確認できます。',
					placeholder: 'いま、何を共有する？',
					defaultText: 'KNOTIA から、はじめてのクロスポスト。',
					targetsLabel: '投稿先',
					privacy: '公開範囲: Public',
					run: '投稿をシミュレート',
					running: '配信中…',
					again: 'もう一度',
					hint: 'UI デモです。実際の投稿は行われません。',
					deliveryTitle: '配信の様子',
					empty: '投稿先を1つ以上選んでください。',
					logEmpty: 'まだ配信していません。',
					delivered: '配信完了',
					sending: '署名して配信中…',
					skipped: '対象外',
					total: '投稿先'
				}
			: {
					kicker: 'CROSSPOST DEMO',
					title: 'One post. Every network.',
					body: 'Pick your destinations and run the simulation to see how KNOTIA delivers to each protocol.',
					placeholder: 'What do you want to share?',
					defaultText: 'My first crosspost from KNOTIA.',
					targetsLabel: 'Destinations',
					privacy: 'Visibility: Public',
					run: 'Simulate post',
					running: 'Delivering…',
					again: 'Run again',
					hint: 'UI demo only. Nothing is actually published.',
					deliveryTitle: 'Delivery',
					empty: 'Choose at least one destination.',
					logEmpty: 'No deliveries yet.',
					delivered: 'Delivered',
					sending: 'Signing & sending…',
					skipped: 'Skipped',
					total: 'targets'
				}
	);

	let text = $state('KNOTIA から、はじめてのクロスポスト。');
	let selected = $state<TargetId[]>(['knotia', 'activitypub', 'nostr', 'atproto']);
	let status = $state<Record<string, Status>>({});
	let running = $state(false);
	let started = $state(false);
	let log = $state<{ id: TargetId; name: string; color: string; state: 'sending' | 'done' }[]>([]);
	let progress = $state(0);

	function toggle(id: TargetId) {
		if (running) return;
		selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
		status = {};
		started = false;
		log = [];
		progress = 0;
	}

	function sleep(ms: number) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	async function run() {
		if (running || selected.length === 0) return;
		running = true;
		started = true;
		status = {};
		log = [];
		progress = 0;

		const ordered = targets.filter((t) => selected.includes(t.id));
		for (const target of ordered) {
			status = { ...status, [target.id]: 'sending' };
			log = [...log, { id: target.id, name: target.name, color: target.color, state: 'sending' }];
			await sleep(520);
			status = { ...status, [target.id]: 'done' };
			log = log.map((entry) => (entry.id === target.id ? { ...entry, state: 'done' } : entry));
			progress = Math.round(((ordered.indexOf(target) + 1) / ordered.length) * 100);
			await sleep(170);
		}

		for (const target of targets) {
			if (!selected.includes(target.id)) {
				status = { ...status, [target.id]: 'skipped' };
			}
		}
		running = false;
	}

	const charCount = $derived(text.length);
</script>

<div class="demo-card">
	<div class="composer-side">
		<span class="kicker">{copy.kicker}</span>
		<h3>{copy.title}</h3>
		<p class="demo-desc">{copy.body}</p>

		<div class="mini-composer">
			<div class="composer-head">
				<span class="avatar">K</span>
				<div>
					<strong>KNOTIA</strong>
					<span class="handle">@you@knotia.example</span>
				</div>
				<span class="privacy"><Icon name="lock" size={12} /> {copy.privacy}</span>
			</div>
			<label class="sr-only" for="demo-text">{copy.placeholder}</label>
			<textarea
				id="demo-text"
				bind:value={text}
				placeholder={copy.placeholder}
				rows="2"
				maxlength="140"
				disabled={running}
			></textarea>
			<div class="composer-foot">
				<span class="counter">{charCount}/140</span>
				<span class="composer-hint"><Icon name="sparkles" size={13} /> {copy.hint}</span>
			</div>
		</div>

		<div class="targets-head">
			<span>{copy.targetsLabel}</span>
			<span class="target-count">{selected.length} / {targets.length} {copy.total}</span>
		</div>
		<div class="target-chips" role="group" aria-label={copy.targetsLabel}>
			{#each targets as target (target.id)}
				<button
					type="button"
					class={`target-chip${selected.includes(target.id) ? ' active' : ''}`}
					disabled={running}
					aria-pressed={selected.includes(target.id)}
					onclick={() => toggle(target.id)}
					style={`--pcolor:${target.color};--psoft:${target.soft}`}
				>
					<span class="chip-glyph">{target.glyph}</span>
					<span>{target.name}</span>
					<Icon name={selected.includes(target.id) ? 'check' : 'box'} size={13} />
				</button>
			{/each}
		</div>

		<div class="run-row">
			<button class="btn btn-primary" type="button" onclick={run} disabled={running || selected.length === 0}>
				{#if running}
					<span class="spinner" aria-hidden="true"></span>
					{copy.running}
				{:else}
					<Icon name={started ? 'refresh' : 'send'} size={16} />
					{started ? copy.again : copy.run}
				{/if}
			</button>
			{#if selected.length === 0}
				<span class="empty-warn">{copy.empty}</span>
			{/if}
		</div>
	</div>

	<div class="delivery-side" aria-live="polite">
		<div class="delivery-head">
			<span>{copy.deliveryTitle}</span>
			<span class="progress-label">{progress}%</span>
		</div>
		<div class="progress-track" aria-hidden="true">
			<span class="progress-fill" style={`width:${progress}%`}></span>
		</div>

		<div class="delivery-list">
			{#each targets as target (target.id)}
				<div
					class={`delivery-row${!selected.includes(target.id) ? ' dim' : ''}${(status[target.id] ?? 'idle') === 'done' ? ' done' : ''}${(status[target.id] ?? 'idle') === 'sending' ? ' sending' : ''}`}
					style={`--pcolor:${target.color};--psoft:${target.soft}`}
				>
					<span class="row-glyph">{target.glyph}</span>
					<div class="row-main">
						<strong>{target.name}</strong>
						<span class="row-note">
							{#if (status[target.id] ?? 'idle') === 'sending'}
								{copy.sending}
							{:else if (status[target.id] ?? 'idle') === 'done'}
								{copy.delivered}
							{:else if (status[target.id] ?? 'idle') === 'skipped'}
								{copy.skipped}
							{:else}
								{target.note[i18n.locale]}
							{/if}
						</span>
					</div>
					<span class={`row-status${(status[target.id] ?? 'idle') === 'done' ? ' is-done' : ''}${(status[target.id] ?? 'idle') === 'sending' ? ' is-sending' : ''}`}>
						{#if (status[target.id] ?? 'idle') === 'sending'}
							<span class="spinner" aria-hidden="true"></span>
						{:else if (status[target.id] ?? 'idle') === 'done'}
							<Icon name="check" size={14} />
						{:else if (status[target.id] ?? 'idle') === 'skipped'}
							<Icon name="close" size={13} />
						{:else}
							<span class="idle-dot"></span>
						{/if}
					</span>
				</div>
			{/each}
		</div>

		{#if started}
			<div class="log" aria-live="polite">
				{#each log as entry (entry.id)}
					<div class="log-line" transition:fly={{ x: 10, duration: 200 }}>
						<span class="log-dot" style={`background:${entry.color};box-shadow:0 0 8px ${entry.color}`}></span>
						<span class="log-name">{entry.name}</span>
						<span class={`log-state${entry.state === 'done' ? ' done' : ''}`}>
							{entry.state === 'done' ? copy.delivered : copy.sending}
						</span>
					</div>
				{/each}
				{#if log.length === 0}
					<p class="log-empty" transition:fade>{copy.logEmpty}</p>
				{/if}
			</div>
		{:else}
			<p class="log-empty">{copy.logEmpty}</p>
		{/if}
	</div>
</div>

<style>
	.demo-card {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		gap: 0;
		border: 1px solid var(--border);
		border-radius: 24px;
		background: linear-gradient(145deg, color-mix(in srgb, var(--bg-elev) 94%, transparent), color-mix(in srgb, var(--bg-elev-2) 72%, transparent));
		box-shadow: var(--shadow);
		overflow: hidden;
	}
	.composer-side {
		padding: 28px;
		border-right: 1px solid var(--border);
	}
	.kicker {
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.16em;
		color: var(--accent-3);
	}
	.composer-side h3 {
		margin: 10px 0 8px;
		font-size: clamp(1.2rem, 2.2vw, 1.5rem);
		line-height: 1.3;
		letter-spacing: -0.025em;
		font-weight: 800;
	}
	.demo-desc {
		margin: 0 0 18px;
		color: var(--muted);
		font-size: 13px;
		line-height: 1.7;
	}
	.mini-composer {
		border: 1px solid var(--border);
		border-radius: 16px;
		background: var(--input-bg);
		padding: 13px;
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
	}
	.composer-head {
		display: flex;
		align-items: center;
		gap: 9px;
		margin-bottom: 9px;
	}
	.avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		font-size: 12px;
		font-weight: 850;
		color: white;
		background: linear-gradient(135deg, var(--accent), var(--accent-2), var(--accent-3));
		flex: none;
	}
	.composer-head div {
		display: flex;
		flex-direction: column;
		line-height: 1.25;
		min-width: 0;
	}
	.composer-head strong {
		font-size: 12.5px;
	}
	.handle {
		font-size: 10.5px;
		color: var(--muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.privacy {
		margin-left: auto;
		display: inline-flex;
		align-items: center;
		gap: 4px;
		font-size: 10px;
		font-weight: 600;
		color: var(--muted);
		border: 1px solid var(--border);
		border-radius: 999px;
		padding: 3px 7px;
		white-space: nowrap;
	}
	textarea {
		width: 100%;
		resize: none;
		border: 0;
		outline: none;
		background: transparent;
		color: var(--text);
		font-size: 14px;
		line-height: 1.65;
		padding: 2px 0;
	}
	textarea::placeholder {
		color: var(--muted);
	}
	.composer-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		margin-top: 8px;
		padding-top: 8px;
		border-top: 1px solid var(--border-soft);
	}
	.counter {
		font-size: 10.5px;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.composer-hint {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		font-size: 10px;
		color: var(--muted);
		text-align: right;
	}
	.targets-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 16px 0 8px;
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: var(--muted);
	}
	.target-count {
		font-weight: 600;
		color: var(--muted);
	}
	.target-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 7px;
	}
	.target-chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 5px 8px 5px 5px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--bg-elev);
		color: var(--muted);
		font-size: 11.5px;
		font-weight: 600;
		transition:
			border-color 0.18s ease,
			color 0.18s ease,
			background 0.18s ease,
			transform 0.18s ease;
	}
	.target-chip:hover:not(:disabled) {
		transform: translateY(-1px);
		color: var(--text);
	}
	.target-chip.active {
		color: var(--text);
		border-color: color-mix(in srgb, var(--pcolor) 55%, transparent);
		background: color-mix(in srgb, var(--pcolor) 12%, var(--bg-elev));
	}
	.target-chip:disabled {
		cursor: default;
	}
	.chip-glyph {
		display: grid;
		place-items: center;
		width: 21px;
		height: 21px;
		border-radius: 50%;
		background: var(--psoft);
		color: var(--pcolor);
		font-size: 8.5px;
		font-weight: 850;
	}
	.run-row {
		display: flex;
		align-items: center;
		gap: 12px;
		flex-wrap: wrap;
		margin-top: 18px;
	}
	.empty-warn {
		font-size: 11px;
		color: var(--warn);
	}
	.spinner {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		border: 2px solid currentColor;
		border-top-color: transparent;
		animation: spin 0.7s linear infinite;
		flex: none;
	}
	.delivery-side {
		padding: 28px;
		background: color-mix(in srgb, var(--bg) 35%, transparent);
		display: flex;
		flex-direction: column;
	}
	.delivery-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 11px;
		font-weight: 750;
		letter-spacing: 0.08em;
		color: var(--muted);
	}
	.progress-label {
		font-variant-numeric: tabular-nums;
		color: var(--accent-3);
	}
	.progress-track {
		height: 4px;
		border-radius: 4px;
		background: var(--border);
		margin: 9px 0 18px;
		overflow: hidden;
	}
	.progress-fill {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3));
		transition: width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.delivery-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.delivery-row {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 9px 10px;
		border-radius: 12px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg-elev) 78%, transparent);
		transition:
			border-color 0.25s ease,
			background 0.25s ease,
			opacity 0.25s ease;
	}
	.delivery-row.dim {
		opacity: 0.45;
	}
	.delivery-row.sending {
		border-color: color-mix(in srgb, var(--pcolor) 55%, transparent);
		background: color-mix(in srgb, var(--pcolor) 9%, var(--bg-elev));
	}
	.delivery-row.done {
		border-color: color-mix(in srgb, var(--pcolor) 38%, var(--border));
	}
	.row-glyph {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 9px;
		background: var(--psoft);
		color: var(--pcolor);
		font-size: 10px;
		font-weight: 850;
		flex: none;
	}
	.row-main {
		display: flex;
		flex-direction: column;
		min-width: 0;
		line-height: 1.3;
	}
	.row-main strong {
		font-size: 12.5px;
	}
	.row-note {
		font-size: 10.5px;
		color: var(--muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.row-status {
		margin-left: auto;
		display: grid;
		place-items: center;
		width: 24px;
		height: 24px;
		border-radius: 50%;
		color: var(--muted);
		flex: none;
	}
	.row-status.is-done {
		color: var(--pcolor);
		background: var(--psoft);
		animation: pop 0.35s cubic-bezier(0.2, 1.4, 0.4, 1);
	}
	.row-status.is-sending {
		color: var(--pcolor);
	}
	.idle-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--border);
	}
	.log {
		margin-top: 14px;
		padding-top: 12px;
		border-top: 1px dashed var(--border);
		display: flex;
		flex-direction: column;
		gap: 5px;
		min-height: 32px;
	}
	.log-line {
		display: flex;
		align-items: center;
		gap: 7px;
		font-size: 10.5px;
		color: var(--muted);
		font-family: var(--font-mono);
	}
	.log-dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
		flex: none;
	}
	.log-name {
		color: var(--text-soft);
	}
	.log-state {
		margin-left: auto;
	}
	.log-state.done {
		color: var(--ok);
	}
	.log-empty {
		margin: 14px 0 0;
		font-size: 11px;
		color: var(--muted);
	}
	@keyframes pop {
		0% {
			transform: scale(0.6);
		}
		100% {
			transform: scale(1);
		}
	}
	@keyframes spin {
		to {
			rotate: 360deg;
		}
	}
	@media (max-width: 900px) {
		.demo-card {
			grid-template-columns: 1fr;
		}
		.composer-side {
			border-right: 0;
			border-bottom: 1px solid var(--border);
		}
	}
	@media (max-width: 560px) {
		.composer-side,
		.delivery-side {
			padding: 20px 18px;
		}
	}
</style>
