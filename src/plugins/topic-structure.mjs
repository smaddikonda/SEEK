// Gives topic pages their structure without changing the Markdown source:
//  - "What to know" checklists record how many items they hold, so CSS can show it.
//  - "Depth and priority" moves to the shared page title on topic pages.
//  - The resource marked "Start with this" is flagged so CSS can highlight it.
//  - Each topic page ends with the result of the latest automated link check.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineMdastPlugin } from 'satteri';

const DEPTHS = ['explain', 'apply', 'implement', 'defend'];
const PRIORITIES = { core: 'Core', 'role-dependent': 'Role-dependent', advanced: 'Advanced' };
const META = /^Depth:\s*(\w+)\.\s*Priority:\s*([\w-]+)( for this track)?\.\s*Prerequisites:\s*(.+)$/s;

function parseTopicMetaLine(text) {
	const match = META.exec(text.trim());
	if (!match) return null;
	const depth = match[1].toLowerCase();
	const priority = match[2].toLowerCase();
	const level = DEPTHS.indexOf(depth);
	if (level === -1 || !Object.hasOwn(PRIORITIES, priority)) return null;
	return {
		depth,
		depthLabel: depth[0].toUpperCase() + depth.slice(1),
		dots: DEPTHS.map((_, i) => (i <= level ? '●' : '○')).join(''),
		priority,
		priorityLabel: PRIORITIES[priority],
		trackScoped: Boolean(match[3]),
		prerequisites: match[4].trim(),
	};
}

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

	before(root, ctx) {
		const route = routeOf(ctx.fileURL);
		if (!route || route.split('/').filter(Boolean).length !== 3) return;
		const frontmatter = ctx.data.astro?.frontmatter;
		if (!frontmatter) return;

		const children = root.children ?? [];
		const start = children.findIndex((node) =>
			node.type === 'heading' && node.depth === 2 && ctx.textContent(node).trim() === 'Depth and priority');
		if (start === -1) return;
		const nextHeading = children.findIndex((node, index) =>
			index > start && node.type === 'heading' && node.depth <= 2);
		const section = children.slice(start + 1, nextHeading === -1 ? children.length : nextHeading);
		if (!section.length || section.some((node) => node.type !== 'paragraph')) return;
		const [metadata, ...guidance] = section;
		const meta = parseTopicMetaLine(ctx.textContent(metadata));
		if (!meta) return;

		// Leave richer Markdown in place instead of flattening it into plain text.
		if (metadata.children.some((node) => node.type !== 'text' &&
			!(node.type === 'strong' && /^(Depth|Priority|Prerequisites):$/.test(ctx.textContent(node))))) return;
		if (guidance.some((node) => node.children.some((child) => child.type !== 'text'))) return;

		// Pass the extracted metadata to the shared title via Astro's rendered
		// frontmatter (not the source file). Only remove the section when we can
		// render it in the header; cached and unsupported pages remain intact.
		frontmatter.seekTopicMeta = { ...meta, notes: guidance.map((node) => ctx.textContent(node)) };
		for (const node of [children[start], ...section]) ctx.removeNode(node);
	},

	paragraph(node, ctx) {
		// Retain the existing inline badges for non-topic or unsupported sections.
		const meta = parseTopicMetaLine(ctx.textContent(node));
		if (!meta) return;
		return {
			raw:
				`<p data-topic-meta>` +
				`<span class="meta-item"><span class="meta-label">Depth</span>` +
				`<span class="badge badge-depth badge-depth-${meta.depth}"><span class="depth-dots" aria-hidden="true">${meta.dots}</span>${meta.depthLabel}</span></span>` +
				`<span class="meta-item"><span class="meta-label">Priority</span>` +
				`<span class="badge badge-priority badge-priority-${meta.priority}">${meta.priorityLabel}</span></span>` +
				`<span class="meta-item meta-prereq"><span class="meta-label">Prerequisites</span>` +
				`<span class="meta-text">${escapeHtml(meta.prerequisites)}</span></span>` +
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
