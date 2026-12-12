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
			components: { ThemeSelect: './src/components/ThemeSelect.astro', Sidebar: './src/components/Sidebar.astro' },
			favicon: '/seek-favicon.png',
			head: [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/seek-apple-touch-icon.png' } }],
			lastUpdated: false,
			sidebar: [
			  {
			    label: "Start Here",
			    items: [
			      "start-here/how-to-use",
			      
			      "start-here/topic-format",
			      "start-here/paths",
			    ],
			  },
{
  label: "Roles, scope, and preparation strategy",
  items: [
    { slug: "start-here/roles-scope-and-strategy", label: "Overview" },
    "start-here/roles-scope-and-strategy/senior-versus-staff-versus-principal",
    "start-here/roles-scope-and-strategy/company-specific-leveling",
    "start-here/roles-scope-and-strategy/technical-versus-management-paths",
    "start-here/roles-scope-and-strategy/team-versus-organization-scope",
    "start-here/roles-scope-and-strategy/generalist-versus-specialist-roles",
    "start-here/roles-scope-and-strategy/interpreting-job-descriptions",
    "start-here/roles-scope-and-strategy/interview-formats",
    "start-here/roles-scope-and-strategy/baseline-assessments",
    "start-here/roles-scope-and-strategy/gap-analysis",
    "start-here/roles-scope-and-strategy/preparation-prioritization",
    "start-here/roles-scope-and-strategy/study-schedules",
    "start-here/roles-scope-and-strategy/readiness-criteria",
  ],
},
			  {
			    label: "Technical Foundations", items: [
  {
  "label": "Coding and problem solving",
  "collapsed": true,
  "items": [
    {
      "slug": "technical-foundations/coding-and-problem-solving",
      "label": "Overview"
    },
    "technical-foundations/coding-and-problem-solving/complexity-analysis",
    "technical-foundations/coding-and-problem-solving/correctness-and-invariants",
    "technical-foundations/coding-and-problem-solving/arrays-and-strings",
    "technical-foundations/coding-and-problem-solving/hashing",
    "technical-foundations/coding-and-problem-solving/two-pointers",
    "technical-foundations/coding-and-problem-solving/sliding-windows",
    "technical-foundations/coding-and-problem-solving/prefix-sums",
    "technical-foundations/coding-and-problem-solving/intervals",
    "technical-foundations/coding-and-problem-solving/linked-lists",
    "technical-foundations/coding-and-problem-solving/stacks-and-queues",
    "technical-foundations/coding-and-problem-solving/monotonic-structures",
    "technical-foundations/coding-and-problem-solving/binary-search",
    "technical-foundations/coding-and-problem-solving/sorting-and-selection",
    "technical-foundations/coding-and-problem-solving/trees-and-bsts",
    "technical-foundations/coding-and-problem-solving/heaps",
    "technical-foundations/coding-and-problem-solving/graphs",
    "technical-foundations/coding-and-problem-solving/bfs-and-dfs",
    "technical-foundations/coding-and-problem-solving/topological-sorting",
    "technical-foundations/coding-and-problem-solving/union-find",
    "technical-foundations/coding-and-problem-solving/shortest-paths",
    "technical-foundations/coding-and-problem-solving/recursion",
    "technical-foundations/coding-and-problem-solving/backtracking",
    "technical-foundations/coding-and-problem-solving/greedy-algorithms",
    "technical-foundations/coding-and-problem-solving/dynamic-programming",
    "technical-foundations/coding-and-problem-solving/tries",
    "technical-foundations/coding-and-problem-solving/bit-manipulation",
    "technical-foundations/coding-and-problem-solving/testing",
    "technical-foundations/coding-and-problem-solving/explaining-solutions",
    "technical-foundations/coding-and-problem-solving/timed-practice"
  ]
},
  {
  "label": "Programming language fluency",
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
  "label": "Software construction and low-level design",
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
    "label": "Computer science and runtime fundamentals",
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
  {
    label: "Networking and web foundations",
    collapsed: true,
    items: [
      { label: "Overview", slug: "technical-foundations/networking-and-web-foundations" },
      "technical-foundations/networking-and-web-foundations/dns",
      "technical-foundations/networking-and-web-foundations/tcp-and-udp",
      "technical-foundations/networking-and-web-foundations/tls",
      "technical-foundations/networking-and-web-foundations/http-semantics-and-versions",
      "technical-foundations/networking-and-web-foundations/connection-management",
      "technical-foundations/networking-and-web-foundations/proxies",
      "technical-foundations/networking-and-web-foundations/load-balancing",
      "technical-foundations/networking-and-web-foundations/cdns",
      "technical-foundations/networking-and-web-foundations/caching-semantics",
      "technical-foundations/networking-and-web-foundations/cookies-and-sessions",
      "technical-foundations/networking-and-web-foundations/websockets",
      "technical-foundations/networking-and-web-foundations/server-sent-events",
      "technical-foundations/networking-and-web-foundations/rpc",
      "technical-foundations/networking-and-web-foundations/serialization",
      "technical-foundations/networking-and-web-foundations/timeouts",
      "technical-foundations/networking-and-web-foundations/connection-pooling",
      "technical-foundations/networking-and-web-foundations/network-failures",
      "technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle",
    ],
  },
  {
    label: "Databases, storage, and data platforms",
    collapsed: true,
    items: [
      { label: "Overview", slug: "technical-foundations/databases-and-storage" },
      {
        label: "Database and storage foundations",
        collapsed: true,
        items: [
          "technical-foundations/databases-and-storage/relational-modeling",
          "technical-foundations/databases-and-storage/sql",
          "technical-foundations/databases-and-storage/joins-and-window-functions",
          "technical-foundations/databases-and-storage/indexes",
          "technical-foundations/databases-and-storage/query-plans",
          "technical-foundations/databases-and-storage/transactions",
          "technical-foundations/databases-and-storage/isolation",
          "technical-foundations/databases-and-storage/locking-and-mvcc",
          "technical-foundations/databases-and-storage/constraints",
          "technical-foundations/databases-and-storage/replication",
          "technical-foundations/databases-and-storage/partitioning",
          "technical-foundations/databases-and-storage/sharding",
          "technical-foundations/databases-and-storage/sql-versus-nosql",
          "technical-foundations/databases-and-storage/database-models",
          "technical-foundations/databases-and-storage/object-storage",
          "technical-foundations/databases-and-storage/search-indexes",
          "technical-foundations/databases-and-storage/time-series-storage",
          "technical-foundations/databases-and-storage/schema-evolution",
          "technical-foundations/databases-and-storage/cdc",
          "technical-foundations/databases-and-storage/backups",
          "technical-foundations/databases-and-storage/retention",
          "technical-foundations/databases-and-storage/data-lifecycle",
        ],
      },
      {
        label: "Analytical storage and data platforms",
        collapsed: true,
        items: [
          "technical-foundations/databases-and-storage/oltp-versus-olap",
          "technical-foundations/databases-and-storage/row-and-columnar-storage",
          "technical-foundations/databases-and-storage/data-warehouses",
          "technical-foundations/databases-and-storage/dimensional-modeling",
          "technical-foundations/databases-and-storage/storage-compute-separation",
          "technical-foundations/databases-and-storage/data-lakes",
          "technical-foundations/databases-and-storage/file-formats",
          "technical-foundations/databases-and-storage/file-layout-and-compaction",
          "technical-foundations/databases-and-storage/data-catalogs",
          "technical-foundations/databases-and-storage/lakehouse-table-formats",
          "technical-foundations/databases-and-storage/table-maintenance",
        ],
      },
      {
        label: "Data pipelines and governance",
        collapsed: true,
        items: [
          "technical-foundations/databases-and-storage/etl-versus-elt",
          "technical-foundations/databases-and-storage/batch-and-streaming-pipelines",
          "technical-foundations/databases-and-storage/incremental-processing",
          "technical-foundations/databases-and-storage/pipeline-orchestration",
          "technical-foundations/databases-and-storage/data-quality",
          "technical-foundations/databases-and-storage/data-lineage",
          "technical-foundations/databases-and-storage/data-governance",
          "technical-foundations/databases-and-storage/data-platform-operations",
        ],
      },
    ],
  },
  {
    label: "Distributed systems",
    collapsed: true,
    items: [
      { label: "Overview", slug: "technical-foundations/distributed-systems" },
      {
        label: "Distributed systems foundations",
        collapsed: true,
        items: [
          "technical-foundations/distributed-systems/partial-failure",
          "technical-foundations/distributed-systems/clocks-and-ordering",
          "technical-foundations/distributed-systems/consistency-models",
          "technical-foundations/distributed-systems/replication",
          "technical-foundations/distributed-systems/quorums",
          "technical-foundations/distributed-systems/consensus-fundamentals",
          "technical-foundations/distributed-systems/leader-election",
          "technical-foundations/distributed-systems/distributed-coordination",
          "technical-foundations/distributed-systems/delivery-semantics",
          "technical-foundations/distributed-systems/idempotency",
          "technical-foundations/distributed-systems/deduplication",
          "technical-foundations/distributed-systems/distributed-transactions",
          "technical-foundations/distributed-systems/sagas",
          "technical-foundations/distributed-systems/transactional-outbox",
          "technical-foundations/distributed-systems/event-sourcing",
          "technical-foundations/distributed-systems/cqrs",
          "technical-foundations/distributed-systems/stream-processing",
          "technical-foundations/distributed-systems/ordering-guarantees",
          "technical-foundations/distributed-systems/reconciliation",
          "technical-foundations/distributed-systems/split-brain-behavior",
          "technical-foundations/distributed-systems/overload-and-backpressure",
        ],
      },
      {
        label: "Messaging and streaming platforms",
        collapsed: true,
        items: [
          "technical-foundations/distributed-systems/messaging-patterns",
          "technical-foundations/distributed-systems/kafka-fundamentals",
          "technical-foundations/distributed-systems/kafka-durability",
          "technical-foundations/distributed-systems/kafka-producers",
          "technical-foundations/distributed-systems/kafka-consumer-groups",
          "technical-foundations/distributed-systems/kafka-offsets-and-recovery",
          "technical-foundations/distributed-systems/kafka-partition-ordering",
          "technical-foundations/distributed-systems/kafka-external-effects",
          "technical-foundations/distributed-systems/kafka-exactly-once",
          "technical-foundations/distributed-systems/kafka-retention-and-compaction",
          "technical-foundations/distributed-systems/event-schemas-and-registries",
          "technical-foundations/distributed-systems/kafka-throughput-and-backpressure",
          "technical-foundations/distributed-systems/event-time-and-watermarks",
          "technical-foundations/distributed-systems/dead-letter-handling",
          "technical-foundations/distributed-systems/messaging-selection",
        ],
      },
    ],
  }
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
                label: "Further Reading",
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
			  {
			    label: "Resources",
			    items: ["start-here/resource-catalog"],
			  },
			],
		}),
	],
});
