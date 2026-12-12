import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Category groups that are shown as muted section labels, with their tracks promoted to the top level.
const CATEGORIES = new Set([
	'Technical Foundations',
	'Designing and Operating Systems',
	'Technical Leadership',
	'Specialization Paths',
	'Practice and Job Search',
]);

type Entry = { type: 'link' | 'group'; label: string; entries?: Entry[]; [key: string]: unknown };

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const flattened: Entry[] = [];
	for (const entry of route.sidebar as Entry[]) {
		if (entry.type === 'group' && CATEGORIES.has(entry.label) && entry.entries) {
			flattened.push({
				type: 'link',
				label: entry.label,
				href: '#',
				isCurrent: false,
				badge: undefined,
				attrs: { 'data-sidebar-heading': '', tabindex: '-1', 'aria-hidden': 'true' },
			});
			flattened.push(...entry.entries);
		} else {
			flattened.push(entry);
		}
	}
	route.sidebar = flattened as typeof route.sidebar;
});
