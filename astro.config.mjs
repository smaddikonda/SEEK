// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	site: 'https://seek.smaddikonda.com',
	vite: { plugins: [tailwindcss()] },
	integrations: [
		starlight({
			title: "SEEK",
			logo: { src: './src/assets/seek-icon.png', alt: '', replacesTitle: false },
			description: 'Software Engineer’s Essential Knowledge. A field guide to understanding, building, and reasoning about software.',
			customCss: ['./src/styles/custom.css'],
			components: { ThemeSelect: './src/components/ThemeSelect.astro' },
			favicon: '/seek-favicon.png',
			head: [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/seek-apple-touch-icon.png' } }],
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
  {
  "label": "03. Programming language fluency",
  "collapsed": true,
  "items": [
    {
      "slug": "technical-foundations/programming-language-fluency",
      "label": "Overview"
    },
    "technical-foundations/programming-language-fluency/choosing-a-language",
    "technical-foundations/programming-language-fluency/standard-collections",
    "technical-foundations/programming-language-fluency/equality-and-hashing",
    "technical-foundations/programming-language-fluency/mutability",
    "technical-foundations/programming-language-fluency/value-and-reference-semantics",
    "technical-foundations/programming-language-fluency/generics-and-types",
    "technical-foundations/programming-language-fluency/error-handling",
    "technical-foundations/programming-language-fluency/numeric-behavior-and-overflow",
    "technical-foundations/programming-language-fluency/sorting-and-comparators",
    "technical-foundations/programming-language-fluency/memory-management",
    "technical-foundations/programming-language-fluency/concurrency-apis",
    "technical-foundations/programming-language-fluency/testing-tools",
    "technical-foundations/programming-language-fluency/interview-environment-constraints",
    "technical-foundations/programming-language-fluency/optional-language-specific-refreshers"
  ]
},
  {
  "label": "04. Software construction and low-level design",
  "collapsed": true,
  "items": [
    {
      "slug": "technical-foundations/software-construction-and-lld",
      "label": "Overview"
    },
    "technical-foundations/software-construction-and-lld/requirements-decomposition",
    "technical-foundations/software-construction-and-lld/domain-modeling",
    "technical-foundations/software-construction-and-lld/interfaces-and-contracts",
    "technical-foundations/software-construction-and-lld/encapsulation",
    "technical-foundations/software-construction-and-lld/composition-and-inheritance",
    "technical-foundations/software-construction-and-lld/cohesion-and-coupling",
    "technical-foundations/software-construction-and-lld/dependency-management",
    "technical-foundations/software-construction-and-lld/invariants",
    "technical-foundations/software-construction-and-lld/state-machines",
    "technical-foundations/software-construction-and-lld/api-design",
    "technical-foundations/software-construction-and-lld/extensibility",
    "technical-foundations/software-construction-and-lld/error-models",
    "technical-foundations/software-construction-and-lld/resource-ownership",
    "technical-foundations/software-construction-and-lld/thread-safety",
    "technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs",
    "technical-foundations/software-construction-and-lld/refactoring",
    "technical-foundations/software-construction-and-lld/code-review",
    "technical-foundations/software-construction-and-lld/testing-strategy",
    "technical-foundations/software-construction-and-lld/practical-implementation-exercises"
  ]
},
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
                label: "21. Further Reading",
                items: [
                  { slug: "further-reading", label: "Overview" },
                  "further-reading/foundational-papers",
                  "further-reading/engineering-case-studies",
                ],
              },
			  {
			    label: "For Contributors",
			    items: ["start-here/contributing"],
			  },
			],
		}),
	],
});
