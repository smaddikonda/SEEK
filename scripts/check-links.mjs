// Checks every external link on the topic pages and writes a verification record to
// src/data/link-check.json. The site shows a short per-page summary from this record.
//
// Usage: node scripts/check-links.mjs
//
// Results per link:
//   ok          the page or video responded successfully
//   blocked     the host refused an automated request (403, 429, bot walls); the link may still work in a browser
//   unverified  the request timed out or failed in a way that does not prove the link is gone
//   broken      the page is gone (404, 410) or the host name does not exist
// YouTube videos are checked with YouTube's oEmbed endpoint, which reports removed or private videos.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'src/content/docs');
const OUT = path.join(ROOT, 'src/data/link-check.json');
const USER_AGENT = 'SEEK-link-checker/1.0 (+https://seek.smaddikonda.com)';
const TIMEOUT_MS = 20000;
const CONCURRENCY = 24;
const PER_HOST = 3;

function* walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(full);
		else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) yield full;
	}
}

function routeFor(file) {
	const rel = path.relative(DOCS, file).replace(/\.mdx?$/, '').split(path.sep).join('/');
	return '/' + rel.replace(/\/index$/, '') + '/';
}

// Collect links and the pages that use them.
const pagesByUrl = new Map();
const linkCount = {};
for (const file of walk(DOCS)) {
	const route = routeFor(file);
	if (route.split('/').filter(Boolean).length !== 3) continue; // topic pages only
	const text = fs.readFileSync(file, 'utf8');
	for (const match of text.matchAll(/\]\((https?:\/\/[^)\s]+)\)|href="(https?:\/\/[^"]+)"/g)) {
		const url = (match[1] ?? match[2]).replace(/[.,;]+$/, '');
		if (!pagesByUrl.has(url)) pagesByUrl.set(url, new Set());
		pagesByUrl.get(url).add(route);
		linkCount[route] = (linkCount[route] ?? 0) + 1;
	}
}

const urls = [...pagesByUrl.keys()];
console.log(`Checking ${urls.length} unique links from ${Object.keys(linkCount).length} topic pages`);

async function request(url, method) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
	try {
		return await fetch(url, {
			method,
			redirect: 'follow',
			signal: controller.signal,
			headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml,*/*;q=0.8', ...(method === 'GET' ? { range: 'bytes=0-1023' } : {}) },
		});
	} finally {
		clearTimeout(timer);
	}
}

function classify(status) {
	if (status >= 200 && status < 400) return 'ok';
	if (status === 404 || status === 410) return 'broken';
	if ([401, 403, 405, 406, 429, 451, 999].includes(status)) return 'blocked';
	return 'unverified';
}

async function checkYouTube(url) {
	const endpoint = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`;
	try {
		const res = await request(endpoint, 'GET');
		if (res.status === 200) return { status: 'ok', code: 200 };
		if (res.status === 404 || res.status === 400) return { status: 'broken', code: res.status };
		// 401 means the video exists but is not embeddable; it still loads on YouTube.
		if (res.status === 401) return { status: 'ok', code: 401, note: 'exists, embedding disabled' };
		return { status: 'unverified', code: res.status };
	} catch (error) {
		return { status: 'unverified', code: 0, note: String(error.cause?.code ?? error.name) };
	}
}

async function checkUrl(url) {
	if (/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(url) && !/\/(playlist|channel|@)/.test(url)) {
		return checkYouTube(url);
	}
	for (const attempt of [0, 1]) {
		try {
			let res = await request(url, 'HEAD');
			if (res.status >= 400) res = await request(url, 'GET');
			return { status: classify(res.status), code: res.status };
		} catch (error) {
			const code = String(error.cause?.code ?? error.name);
			if (code === 'ENOTFOUND') return { status: 'broken', code: 0, note: 'host not found' };
			if (attempt === 1) return { status: 'unverified', code: 0, note: code };
		}
	}
}

// Per-host limit so no single site receives a burst of requests.
const active = new Map();
async function withHostSlot(url, fn) {
	const host = new URL(url).hostname;
	while ((active.get(host) ?? 0) >= PER_HOST) await new Promise((r) => setTimeout(r, 100));
	active.set(host, (active.get(host) ?? 0) + 1);
	try {
		return await fn();
	} finally {
		active.set(host, active.get(host) - 1);
	}
}

const results = new Map();
let cursor = 0;
let done = 0;
async function worker() {
	while (cursor < urls.length) {
		const url = urls[cursor++];
		results.set(url, await withHostSlot(url, () => checkUrl(url)));
		done++;
		if (done % 250 === 0) console.log(`  ${done}/${urls.length}`);
	}
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

// Summarize per page and overall.
const pages = {};
const summary = { ok: 0, blocked: 0, unverified: 0, broken: 0 };
const issues = [];
for (const [url, result] of results) {
	summary[result.status]++;
	if (result.status !== 'ok') {
		issues.push({ url, status: result.status, code: result.code, ...(result.note ? { note: result.note } : {}), pages: [...pagesByUrl.get(url)].sort() });
	}
	for (const route of pagesByUrl.get(url)) {
		const p = (pages[route] ??= { total: 0, ok: 0, blocked: 0, unverified: 0, broken: 0 });
		p.total++;
		p[result.status]++;
	}
}
issues.sort((a, b) => a.status.localeCompare(b.status) || a.url.localeCompare(b.url));

const record = {
	checkedAt: new Date().toLocaleDateString('en-CA'), // local date, YYYY-MM-DD
	tool: 'scripts/check-links.mjs',
	uniqueLinks: urls.length,
	summary,
	pages,
	issues,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(record, null, 1) + '\n');
console.log(`Done. ${JSON.stringify(summary)}; wrote ${path.relative(ROOT, OUT)}`);
