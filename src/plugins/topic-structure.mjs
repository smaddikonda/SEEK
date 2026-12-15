// Gives topic pages their structure without changing the Markdown source:
//  - "What to know" checklists record how many items they hold, so CSS can show it.
//  - The "Depth and priority" line renders Depth and Priority as badges.
//  - The resource marked "Start with this" is flagged so CSS can highlight it.
//  - Each topic page ends with the result of the latest automated link check.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineMdastPlugin } from 'satteri';

const DEPTHS = ['explain', 'apply', 'implement', 'defend'];
const PRIORITIES = { core: 'Core', 'role-dependent': 'Role-dependent', advanced: 'Advanced' };
const META = /^Depth:\s*(\w+)\.\s*Priority:\s*([\w-]+)(?: for this track)?\.\s*Prerequisites:\s*(.+)$/s;

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The latest link-check record, written by scripts/check-links.mjs. Pages without a record show no footer.
let record = null;
try {
	record = JSON.parse(fs.readFileSync(new URL('../data/link-check.json', import.meta.url), 'utf8'));
} catch {
	record = null;
}

const blockedByRoute = new Map();
if (record) {
	for (const issue of record.issues ?? []) {
		if (issue.status !== 'blocked' && issue.status !== 'unverified') continue;
		const host = new URL(issue.url).hostname.replace(/^www\./, '');
		for (const route of issue.pages) {
			const entry = blockedByRoute.get(route) ?? { hosts: new Map(), unverified: 0 };
			if (issue.status === 'blocked') entry.hosts.set(host, (entry.hosts.get(host) ?? 0) + 1);
			else entry.unverified++;
			blockedByRoute.set(route, entry);
		}
	}
}

function routeOf(fileURL) {
	if (!fileURL) return null;
	const file = fileURLToPath(fileURL).split('\\').join('/');
	const marker = '/src/content/docs/';
	const at = file.indexOf(marker);
	if (at === -1) return null;
	return '/' + file.slice(at + marker.length).replace(/\.mdx?$/, '').replace(/\/index$/, '') + '/';
}

function formatDate(isoDate) {
	return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });
}

function verificationFooter(route) {
	const page = record?.pages?.[route];
	if (!page) return null;
	const date = formatDate(page.checkedAt ?? record.checkedAt);
	const parts = [];
	if (page.ok === page.total) {
		parts.push(`all ${page.total} links reachable`);
	} else {
		parts.push(`${page.ok} of ${page.total} links reachable`);
		const extra = blockedByRoute.get(route);
		if (page.broken) parts.push(`${page.broken} need${page.broken === 1 ? 's' : ''} attention`);
		if (extra) {
			const hosts = [...extra.hosts.entries()].sort((a, b) => b[1] - a[1]);
			if (hosts.length) {
				const names = hosts.map(([host, n]) => `${n} on ${host}`).join(', ');
				parts.push(`${page.blocked} could not be checked automatically because the site blocks automated requests (${names})`);
			}
			if (extra.unverified) parts.push(`${extra.unverified} could not be verified`);
		}
	}
	return `<p class="verification-note">Links checked ${date}: ${parts.join('; ')}. <a href="/start-here/curation/#how-links-are-checked">How links are checked</a></p>`;
}

export const topicStructure = defineMdastPlugin({
	name: 'seek-topic-structure',

	paragraph(node, ctx) {
		const match = META.exec(ctx.textContent(node).trim());
		if (!match) return;
		const depth = match[1].toLowerCase();
		const priority = match[2].toLowerCase();
		const level = DEPTHS.indexOf(depth);
		if (level === -1 || !(priority in PRIORITIES)) return;

		const dots = DEPTHS.map((_, i) => (i <= level ? '\u25cf' : '\u25cb')).join('');
		const depthLabel = depth[0].toUpperCase() + depth.slice(1);
		return {
			raw:
				`<p data-topic-meta>` +
				`<span class="meta-item"><span class="meta-label">Depth</span>` +
				`<span class="badge badge-depth badge-depth-${depth}"><span class="depth-dots" aria-hidden="true">${dots}</span>${depthLabel}</span></span>` +
				`<span class="meta-item"><span class="meta-label">Priority</span>` +
				`<span class="badge badge-priority badge-priority-${priority}">${PRIORITIES[priority]}</span></span>` +
				`<span class="meta-item meta-prereq"><span class="meta-label">Prerequisites</span>` +
				`<span class="meta-text">${escapeHtml(match[3].trim())}</span></span>` +
				`</p>`,
		};
	},

	list(node, ctx) {
		const items = node.children ?? [];
		if (!items.length || !items.every((item) => typeof item.checked === 'boolean')) return;
		const count = items.length;
		ctx.setProperty(node, 'data', {
			hProperties: { 'data-know': String(count), 'data-label': `${count} ${count === 1 ? 'item' : 'items'} to cover` },
		});
	},

	listItem(node, ctx) {
		if (!ctx.textContent(node).trimStart().startsWith('Start with this')) return;
		ctx.setProperty(node, 'data', { hProperties: { 'data-pick': '' } });
	},

	after(root, ctx) {
		const route = routeOf(ctx.fileURL);
		if (!route || route.split('/').filter(Boolean).length !== 3) return;
		const footer = verificationFooter(route);
		const last = root.children?.[root.children.length - 1];
		if (footer && last) ctx.insertAfter(last, { raw: footer });
	},
});
