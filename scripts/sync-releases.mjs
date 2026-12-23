#!/usr/bin/env node
// Sync KNOTIA release notes from the main repository into the site.
// Usage: node scripts/sync-releases.mjs [path/to/releases]
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceDir = process.argv[2]
	? path.resolve(process.argv[2])
	: path.resolve(__dirname, '../../KNOTIA/server/release/releases');
const outFile = path.resolve(__dirname, '../src/lib/data/releases.json');

function compareVersion(a, b) {
	const pa = String(a.version).split('.').map(Number);
	const pb = String(b.version).split('.').map(Number);
	for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
		const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
		if (diff !== 0) return diff;
	}
	return 0;
}

const files = (await readdir(sourceDir)).filter((name) => name.endsWith('.json'));
const releases = [];
for (const file of files) {
	try {
		const raw = JSON.parse(await readFile(path.join(sourceDir, file), 'utf8'));
		if (!raw.version) continue;
		releases.push({
			version: String(raw.version),
			released_at: raw.released_at ?? '',
			title: raw.title ?? '',
			summary: raw.summary ?? '',
			sections: Array.isArray(raw.sections) ? raw.sections : []
		});
	} catch (error) {
		console.warn(`skip ${file}: ${error.message}`);
	}
}
releases.sort(compareVersion);

await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, JSON.stringify(releases, null, 2) + '\n', 'utf8');
console.log(`Wrote ${releases.length} releases (${releases[0]?.version ?? 'none'} … ${releases.at(-1)?.version ?? 'none'}) to ${outFile}`);
