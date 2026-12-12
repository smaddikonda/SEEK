// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	vite: { plugins: [tailwindcss()] },
	integrations: [
		starlight({
			title: "The Software Engineer's Field Guide",
			description: 'A map of what experienced software engineers know, for leveling up, refreshing, self-checking, and staying market-ready.',
			logo: { src: './src/assets/logo.png', alt: 'SM' },
			customCss: ['./src/styles/custom.css'],
			components: { ThemeSelect: './src/components/ThemeSelect.astro' },
			favicon: '/favicon.png',
			head: [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } }],
			lastUpdated: false,
			sidebar: [
			  {
			    label: "Start Here",
			    items: [
			      "start-here/how-to-use",
			      "start-here/roles-scope-and-strategy",
			      "start-here/topic-format",
			      "start-here/paths",
			      "start-here/resource-catalog",
			    ],
			  },
			  {
			    label: "Technical Foundations", items: [
  "technical-foundations/coding-and-problem-solving",
  "technical-foundations/programming-language-fluency",
  "technical-foundations/software-construction-and-lld",
  {
    "label": "05. Computer science and runtime fundamentals",
    "collapsed": true,
    "items": [
      {
        "slug": "technical-foundations/cs-and-runtime-fundamentals",
        "label": "Overview"
      },
      "technical-foundations/cs-and-runtime-fundamentals/processes-and-threads",
      "technical-foundations/cs-and-runtime-fundamentals/scheduling",
      "technical-foundations/cs-and-runtime-fundamentals/virtual-memory",
      "technical-foundations/cs-and-runtime-fundamentals/stack-and-heap",
      "technical-foundations/cs-and-runtime-fundamentals/synchronization",
      "technical-foundations/cs-and-runtime-fundamentals/deadlocks",
      "technical-foundations/cs-and-runtime-fundamentals/atomics",
      "technical-foundations/cs-and-runtime-fundamentals/memory-visibility",
      "technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io",
      "technical-foundations/cs-and-runtime-fundamentals/event-loops",
      "technical-foundations/cs-and-runtime-fundamentals/garbage-collection",
      "technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior",
      "technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks",
      "technical-foundations/cs-and-runtime-fundamentals/profiling",
      "technical-foundations/cs-and-runtime-fundamentals/debugging"
    ]
  },
  "technical-foundations/networking-and-web-foundations",
  "technical-foundations/databases-and-storage",
  "technical-foundations/distributed-systems"
]
			  },
			  {
			    "label": "Designing and Operating Systems", "items": [{ "autogenerate": {
			      "directory": "designing-and-operating-systems"
			    } }]
			  },
			  {
			    "label": "Technical Leadership", "items": [{ "autogenerate": {
			      "directory": "technical-leadership"
			    } }]
			  },
			  {
			    "label": "Specialization Paths", "items": [{ "autogenerate": {
			      "directory": "specialization-paths"
			    } }]
			  },
			  {
			    "label": "Practice and Job Search", "items": [{ "autogenerate": {
			      "directory": "practice-and-job-search"
			    } }]
			  },
			  {
			    label: "For Contributors",
			    items: ["start-here/contributing"],
			  },
			],
		}),
	],
});
