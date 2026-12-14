// Writes dist/seek-progress-manifest.json after the build. It lists every topic's checklist items,
// grouped by track, so track pages can show progress for topics a reader has not opened yet.
// Items are read from the rendered HTML so their text, and therefore their ids, match what the
// browser sees.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };

function decode(text) {
	return text
		.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
		.replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
		.replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name.toLowerCase()] ?? match);
}

function normalize(text) {
	return text.normalize('NFC').replace(/\s+/g, ' ').trim();
}

// Must match hash() in public/seek-progress.js.
function hash(text) {
	let h = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 0x01000193) >>> 0;
	}
	return h.toString(36);
}

function* walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(full);
		else if (entry.name === 'index.html') yield full;
	}
}

export default function seekProgressManifest() {
	return {
		name: 'seek-progress-manifest',
		hooks: {
			'astro:build:done': ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const tracks = {};
				let items = 0;
				for (const file of walk(root)) {
					const route = '/' + path.relative(root, path.dirname(file)).split(path.sep).join('/') + '/';
					const parts = route.split('/').filter(Boolean);
					// Topic pages live at /<section>/<track>/<topic>/.
					if (parts.length !== 3) continue;
					const html = fs.readFileSync(file, 'utf8');
					const ids = [];
					for (const match of html.matchAll(/<li class="task-list-item">([\s\S]*?)<\/li>/g)) {
						const text = normalize(decode(match[1].replace(/<[^>]+>/g, '')));
						if (text) ids.push(hash(text));
					}
					if (!ids.length) continue;
					const track = '/' + parts.slice(0, 2).join('/') + '/';
					(tracks[track] ??= { topics: {} }).topics[route] = ids;
					items += ids.length;
				}
				fs.writeFileSync(path.join(root, 'seek-progress-manifest.json'), JSON.stringify({ version: 1, tracks }));
				logger.info(`Progress manifest: ${Object.keys(tracks).length} tracks, ${items} checklist items`);
			},
		},
	};
}
