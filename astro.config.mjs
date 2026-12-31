// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import seekProgressManifest from './src/integrations/seek-progress-manifest.mjs';
import { satteri } from '@astrojs/markdown-satteri';
import { topicStructure } from './src/plugins/topic-structure.mjs';

export default defineConfig({
	site: 'https://seek.smaddikonda.com',
	markdown: { processor: satteri({ mdastPlugins: [topicStructure] }) },
	redirects: { '/start-here/paths': '/start-here/tracks' },
	vite: { plugins: [tailwindcss()] },
	integrations: [
		seekProgressManifest(),
		starlight({
			title: "SEEK",
			logo: { src: './src/assets/seek-icon.png', alt: '', replacesTitle: false },
			description: 'Software Engineer’s Essential Knowledge. A field guide to understanding, building, and reasoning about software.',
			routeMiddleware: './src/routeData.ts',
			customCss: ['./src/styles/custom.css'],
			components: { ThemeSelect: './src/components/ThemeSelect.astro', Sidebar: './src/components/Sidebar.astro', Hero: './src/components/HomeHero.astro', PageTitle: './src/components/TopicPageTitle.astro' },
			favicon: '/seek-favicon.png',
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/seek-apple-touch-icon.png' } },
				{ tag: 'script', attrs: { src: '/seek-progress.js', defer: true } },
			],
			lastUpdated: false,
			sidebar: [
			  {
			    label: "Start Here",
			    items: [
			      "start-here/how-to-use",
			      
			      "start-here/topic-format",
			      "start-here/tracks",
			    ],
			  },
{
  label: "Roles, scope, and preparation strategy",
  collapsed: true,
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
    "label": "Developer tooling and engineering workflow",
    "collapsed": true,
    "items": [
      {
        "slug": "technical-foundations/developer-tooling-and-workflow",
        "label": "Overview"
      },
      {
        "label": "Version control and collaboration",
        "collapsed": true,
        "items": [
          "technical-foundations/developer-tooling-and-workflow/git-fundamentals",
          "technical-foundations/developer-tooling-and-workflow/branching-merging-rebasing",
          "technical-foundations/developer-tooling-and-workflow/git-history-recovery",
          "technical-foundations/developer-tooling-and-workflow/collaborative-version-control",
          "technical-foundations/developer-tooling-and-workflow/branching-and-integration-strategies",
          "technical-foundations/developer-tooling-and-workflow/release-versioning"
        ]
      },
      {
        "label": "Command line and automation",
        "collapsed": true,
        "items": [
          "technical-foundations/developer-tooling-and-workflow/command-line-fundamentals",
          "technical-foundations/developer-tooling-and-workflow/streams-and-text-processing",
          "technical-foundations/developer-tooling-and-workflow/shell-scripting",
          "technical-foundations/developer-tooling-and-workflow/environment-configuration"
        ]
      },
      {
        "label": "Build and development workflow",
        "collapsed": true,
        "items": [
          "technical-foundations/developer-tooling-and-workflow/package-managers-and-dependencies",
          "technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners",
          "technical-foundations/developer-tooling-and-workflow/local-development-environments",
          "technical-foundations/developer-tooling-and-workflow/repository-organization"
        ]
      }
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
    "technical-foundations/software-construction-and-lld/hypothesis-driven-development",
    "technical-foundations/software-construction-and-lld/mvp-and-rapid-prototyping",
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
  "label": "Object-oriented design and design patterns",
  "collapsed": true,
  "items": [
    {
      "slug": "technical-foundations/object-oriented-design-and-design-patterns",
      "label": "Overview"
    },
    {
      "label": "Object-oriented programming fundamentals",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/classes-objects-and-object-identity",
        "technical-foundations/object-oriented-design-and-design-patterns/encapsulation-and-information-hiding",
        "technical-foundations/object-oriented-design-and-design-patterns/abstraction-and-abstract-classes",
        "technical-foundations/object-oriented-design-and-design-patterns/inheritance-and-subtyping",
        "technical-foundations/object-oriented-design-and-design-patterns/polymorphism-and-dynamic-dispatch",
        "technical-foundations/object-oriented-design-and-design-patterns/interfaces-and-contracts",
        "technical-foundations/object-oriented-design-and-design-patterns/association-aggregation-and-composition",
        "technical-foundations/object-oriented-design-and-design-patterns/composition-over-inheritance",
        "technical-foundations/object-oriented-design-and-design-patterns/coupling-and-cohesion",
        "technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability"
      ]
    },
    {
      "label": "SOLID principles",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/single-responsibility-principle",
        "technical-foundations/object-oriented-design-and-design-patterns/open-closed-principle",
        "technical-foundations/object-oriented-design-and-design-patterns/liskov-substitution-principle",
        "technical-foundations/object-oriented-design-and-design-patterns/interface-segregation-principle",
        "technical-foundations/object-oriented-design-and-design-patterns/dependency-inversion-principle"
      ]
    },
    {
      "label": "Other design principles",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/dry-kiss-and-yagni",
        "technical-foundations/object-oriented-design-and-design-patterns/separation-of-concerns",
        "technical-foundations/object-oriented-design-and-design-patterns/law-of-demeter",
        "technical-foundations/object-oriented-design-and-design-patterns/tell-dont-ask",
        "technical-foundations/object-oriented-design-and-design-patterns/favor-delegation-over-inheritance",
        "technical-foundations/object-oriented-design-and-design-patterns/dependency-injection-and-inversion-of-control",
        "technical-foundations/object-oriented-design-and-design-patterns/design-by-contract",
        "technical-foundations/object-oriented-design-and-design-patterns/grasp-principles"
      ]
    },
    {
      "label": "Creational design patterns",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/factory-method",
        "technical-foundations/object-oriented-design-and-design-patterns/abstract-factory",
        "technical-foundations/object-oriented-design-and-design-patterns/builder",
        "technical-foundations/object-oriented-design-and-design-patterns/prototype",
        "technical-foundations/object-oriented-design-and-design-patterns/singleton"
      ]
    },
    {
      "label": "Structural design patterns",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/adapter",
        "technical-foundations/object-oriented-design-and-design-patterns/bridge",
        "technical-foundations/object-oriented-design-and-design-patterns/composite",
        "technical-foundations/object-oriented-design-and-design-patterns/decorator",
        "technical-foundations/object-oriented-design-and-design-patterns/facade",
        "technical-foundations/object-oriented-design-and-design-patterns/flyweight",
        "technical-foundations/object-oriented-design-and-design-patterns/proxy"
      ]
    },
    {
      "label": "Behavioral design patterns",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/chain-of-responsibility",
        "technical-foundations/object-oriented-design-and-design-patterns/command",
        "technical-foundations/object-oriented-design-and-design-patterns/interpreter",
        "technical-foundations/object-oriented-design-and-design-patterns/iterator",
        "technical-foundations/object-oriented-design-and-design-patterns/mediator",
        "technical-foundations/object-oriented-design-and-design-patterns/memento",
        "technical-foundations/object-oriented-design-and-design-patterns/observer",
        "technical-foundations/object-oriented-design-and-design-patterns/state",
        "technical-foundations/object-oriented-design-and-design-patterns/strategy",
        "technical-foundations/object-oriented-design-and-design-patterns/template-method",
        "technical-foundations/object-oriented-design-and-design-patterns/visitor"
      ]
    },
    {
      "label": "Applied object-oriented design",
      "collapsed": true,
      "items": [
        "technical-foundations/object-oriented-design-and-design-patterns/uml-class-and-sequence-diagrams",
        "technical-foundations/object-oriented-design-and-design-patterns/domain-modeling-and-responsibility-assignment",
        "technical-foundations/object-oriented-design-and-design-patterns/entities-and-value-objects",
        "technical-foundations/object-oriented-design-and-design-patterns/object-oriented-design-anti-patterns",
        "technical-foundations/object-oriented-design-and-design-patterns/refactoring-towards-patterns",
        "technical-foundations/object-oriented-design-and-design-patterns/testability-and-object-oriented-design",
        "technical-foundations/object-oriented-design-and-design-patterns/object-oriented-vs-functional-design",
        "technical-foundations/object-oriented-design-and-design-patterns/design-pattern-selection-and-tradeoffs",
        "technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns"
      ]
    }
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
      "technical-foundations/cs-and-runtime-fundamentals/cpu-architecture",
      "technical-foundations/cs-and-runtime-fundamentals/processes-and-threads",
      "technical-foundations/cs-and-runtime-fundamentals/kernel-and-system-calls",
      "technical-foundations/cs-and-runtime-fundamentals/scheduling",
      "technical-foundations/cs-and-runtime-fundamentals/virtual-memory",
      "technical-foundations/cs-and-runtime-fundamentals/stack-and-heap",
      "technical-foundations/cs-and-runtime-fundamentals/memory-allocation",
      "technical-foundations/cs-and-runtime-fundamentals/synchronization",
      "technical-foundations/cs-and-runtime-fundamentals/deadlocks",
      "technical-foundations/cs-and-runtime-fundamentals/atomics",
      "technical-foundations/cs-and-runtime-fundamentals/memory-visibility",
      "technical-foundations/cs-and-runtime-fundamentals/file-descriptors-and-filesystems",
      "technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io",
      "technical-foundations/cs-and-runtime-fundamentals/event-loops",
      "technical-foundations/cs-and-runtime-fundamentals/garbage-collection",
      "technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior",
      "technical-foundations/cs-and-runtime-fundamentals/cpu-caches-and-locality",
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
      "technical-foundations/networking-and-web-foundations/network-layering",
      "technical-foundations/networking-and-web-foundations/ip-addressing-and-subnetting",
      "technical-foundations/networking-and-web-foundations/routing-and-nat",
      "technical-foundations/networking-and-web-foundations/firewalls-and-network-segmentation",
      "technical-foundations/networking-and-web-foundations/dns",
      "technical-foundations/networking-and-web-foundations/tcp-and-udp",
      "technical-foundations/networking-and-web-foundations/tls",
      "technical-foundations/networking-and-web-foundations/http-semantics-and-versions",
      "technical-foundations/networking-and-web-foundations/quic-and-http3",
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
      "technical-foundations/networking-and-web-foundations/network-diagnostics",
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
      {
        "label": "Data transformation and trust",
        "collapsed": true,
        "items": [
          "technical-foundations/databases-and-storage/sql-transformation-frameworks",
          "technical-foundations/databases-and-storage/data-contracts",
          "technical-foundations/databases-and-storage/data-observability",
          "technical-foundations/databases-and-storage/semantic-layers-and-metrics"
        ]
      },
      {
        "label": "Product analytics",
        "collapsed": true,
        "items": [
          "technical-foundations/databases-and-storage/product-analytics-instrumentation",
          "technical-foundations/databases-and-storage/funnels-adoption-and-retention"
        ]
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
      {
        "label": "Distributed data processing",
        "collapsed": true,
        "items": [
          "technical-foundations/distributed-systems/mapreduce",
          "technical-foundations/distributed-systems/distributed-execution-dags",
          "technical-foundations/distributed-systems/distributed-joins-and-shuffling",
          "technical-foundations/distributed-systems/data-skew-and-partitioning",
          "technical-foundations/distributed-systems/apache-spark",
          "technical-foundations/distributed-systems/apache-flink-and-stateful-processing"
        ]
      },
    ],
  }
]
			  },
			  {
    label: "Building and Running Systems",
    items: [
      {
        label: "High-level system design",
        collapsed: true,
        items: [
          { label: "Overview", slug: "designing-and-operating-systems/high-level-system-design" },
          "designing-and-operating-systems/high-level-system-design/requirements-clarification",
          "designing-and-operating-systems/high-level-system-design/quality-attributes",
          "designing-and-operating-systems/high-level-system-design/capacity-estimation",
          "designing-and-operating-systems/high-level-system-design/apis",
          "designing-and-operating-systems/high-level-system-design/data-models",
          "designing-and-operating-systems/high-level-system-design/architecture-decomposition",
          "designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows",
          "designing-and-operating-systems/high-level-system-design/caching",
          "designing-and-operating-systems/high-level-system-design/partitioning",
          "designing-and-operating-systems/high-level-system-design/hot-spots",
          "designing-and-operating-systems/high-level-system-design/fan-out",
          "designing-and-operating-systems/high-level-system-design/queues-and-streams",
          "designing-and-operating-systems/high-level-system-design/multi-tenancy",
          "designing-and-operating-systems/high-level-system-design/geographic-distribution",
          "designing-and-operating-systems/high-level-system-design/failure-analysis",
          "designing-and-operating-systems/high-level-system-design/cost-analysis",
          "designing-and-operating-systems/high-level-system-design/architecture-evolution",
          "designing-and-operating-systems/high-level-system-design/migration-planning",
          "designing-and-operating-systems/high-level-system-design/tradeoff-communication",
          "designing-and-operating-systems/high-level-system-design/representative-design-exercises",
        ],
      },
      {
        "label": "Cloud and infrastructure engineering",
        "collapsed": true,
        "items": [
          {
            "slug": "designing-and-operating-systems/cloud-and-infrastructure-engineering",
            "label": "Overview"
          },
          {
            "label": "Cloud foundations and compute",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-service-models",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/regions-and-availability-zones",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/autoscaling-and-elasticity",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/serverless-functions",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/managed-container-platforms"
            ]
          },
          {
            "label": "Storage and connectivity",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-storage",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-cloud-networks",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/private-and-hybrid-connectivity"
            ]
          },
          {
            "label": "Identity, provisioning, and governance",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/infrastructure-as-code",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/landing-zones-and-governance"
            ]
          },
          {
            "label": "Operations and architecture",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-resource-operations",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-cost-and-finops",
              "designing-and-operating-systems/cloud-and-infrastructure-engineering/hybrid-multicloud-and-managed-services"
            ]
          }
        ]
      },
      {
        label: "Reliability and production operations",
        collapsed: true,
        items: [
          { label: "Overview", slug: "designing-and-operating-systems/reliability-and-operations" },
          "designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas",
          "designing-and-operating-systems/reliability-and-operations/error-budgets",
          "designing-and-operating-systems/reliability-and-operations/availability-and-durability",
          "designing-and-operating-systems/reliability-and-operations/observability",
          "designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces",
          "designing-and-operating-systems/reliability-and-operations/alert-quality",
          "designing-and-operating-systems/reliability-and-operations/telemetry-cardinality",
          "designing-and-operating-systems/reliability-and-operations/incident-response",
          "designing-and-operating-systems/reliability-and-operations/mitigation",
          "designing-and-operating-systems/reliability-and-operations/root-cause-analysis",
          "designing-and-operating-systems/reliability-and-operations/postmortems",
          "designing-and-operating-systems/reliability-and-operations/retry-policies",
          "designing-and-operating-systems/reliability-and-operations/circuit-breakers",
          "designing-and-operating-systems/reliability-and-operations/bulkheads",
          "designing-and-operating-systems/reliability-and-operations/load-shedding",
          "designing-and-operating-systems/reliability-and-operations/queue-operations",
          "designing-and-operating-systems/reliability-and-operations/capacity-planning",
          "designing-and-operating-systems/reliability-and-operations/disaster-recovery",
          "designing-and-operating-systems/reliability-and-operations/recovery-objectives",
          "designing-and-operating-systems/reliability-and-operations/restore-testing",
          "designing-and-operating-systems/reliability-and-operations/runbooks",
          "designing-and-operating-systems/reliability-and-operations/operational-ownership",
        ],
      },
      {
        label: "Performance and efficiency",
        collapsed: true,
        items: [
          { label: "Overview", slug: "designing-and-operating-systems/performance-and-efficiency" },
          "designing-and-operating-systems/performance-and-efficiency/latency-and-throughput",
          "designing-and-operating-systems/performance-and-efficiency/percentiles",
          "designing-and-operating-systems/performance-and-efficiency/tail-amplification",
          "designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation",
          "designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals",
          "designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis",
          "designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing",
          "designing-and-operating-systems/performance-and-efficiency/benchmarking",
          "designing-and-operating-systems/performance-and-efficiency/profiling",
          "designing-and-operating-systems/performance-and-efficiency/batching",
          "designing-and-operating-systems/performance-and-efficiency/caching",
          "designing-and-operating-systems/performance-and-efficiency/concurrency-limits",
          "designing-and-operating-systems/performance-and-efficiency/connection-pools",
          "designing-and-operating-systems/performance-and-efficiency/memory-efficiency",
          "designing-and-operating-systems/performance-and-efficiency/storage-efficiency",
          "designing-and-operating-systems/performance-and-efficiency/cost-attribution",
          "designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs",
        ],
      },
      {
        "label": "Security, privacy, and trust",
        "collapsed": true,
        "items": [
          {
            "label": "Overview",
            "slug": "designing-and-operating-systems/security-privacy-and-trust"
          },
          {
            "label": "Principles and identity",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/security-privacy-and-trust/threat-modeling",
              "designing-and-operating-systems/security-privacy-and-trust/authentication",
              "designing-and-operating-systems/security-privacy-and-trust/authorization",
              "designing-and-operating-systems/security-privacy-and-trust/identity-federation",
              "designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts",
              "designing-and-operating-systems/security-privacy-and-trust/least-privilege",
              "designing-and-operating-systems/security-privacy-and-trust/security-design-principles",
              "designing-and-operating-systems/security-privacy-and-trust/identity-governance-and-privileged-access",
              "designing-and-operating-systems/security-privacy-and-trust/zero-trust-architecture"
            ]
          },
          {
            "label": "Application assurance and lifecycle",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/security-privacy-and-trust/tenant-isolation",
              "designing-and-operating-systems/security-privacy-and-trust/input-validation",
              "designing-and-operating-systems/security-privacy-and-trust/injection",
              "designing-and-operating-systems/security-privacy-and-trust/ssrf",
              "designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities",
              "designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks",
              "designing-and-operating-systems/security-privacy-and-trust/abuse-prevention",
              "designing-and-operating-systems/security-privacy-and-trust/secure-software-development-lifecycle",
              "designing-and-operating-systems/security-privacy-and-trust/security-testing-and-analysis",
              "designing-and-operating-systems/security-privacy-and-trust/api-security-assurance",
              "designing-and-operating-systems/security-privacy-and-trust/vulnerability-management"
            ]
          },
          {
            "label": "Cloud and infrastructure security",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/security-privacy-and-trust/secrets",
              "designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management",
              "designing-and-operating-systems/security-privacy-and-trust/cloud-security-posture-and-guardrails",
              "designing-and-operating-systems/security-privacy-and-trust/workload-and-runtime-hardening"
            ]
          },
          {
            "label": "Data protection and security operations",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/security-privacy-and-trust/audit-logging",
              "designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling",
              "designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion",
              "designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations",
              "designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment",
              "designing-and-operating-systems/security-privacy-and-trust/security-monitoring-and-detection-engineering"
            ]
          }
        ]
      },
      {
        label: "Delivery, testing, and platform engineering",
        collapsed: true,
        items: [
          { label: "Overview", slug: "designing-and-operating-systems/delivery-testing-and-platform" },
          {
            label: "Build and package",
            collapsed: true,
            items: [
              "designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds",
              "designing-and-operating-systems/delivery-testing-and-platform/containers-versus-vms",
              "designing-and-operating-systems/delivery-testing-and-platform/docker-fundamentals",
              "designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests",
              "designing-and-operating-systems/delivery-testing-and-platform/oci-and-registries",
              "designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups",
              "designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage",
              "designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle",
              "designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain",
              "designing-and-operating-systems/delivery-testing-and-platform/local-development",
            ],
          },
          {
            label: "Deploy and orchestrate",
            collapsed: true,
            items: [
              "designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac",
              "designing-and-operating-systems/delivery-testing-and-platform/test-strategy",
              "designing-and-operating-systems/delivery-testing-and-platform/test-levels",
              "designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing",
              "designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments",
              "designing-and-operating-systems/delivery-testing-and-platform/product-lifecycle-and-post-launch-ownership",
              "designing-and-operating-systems/delivery-testing-and-platform/orchestration",
              "designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture",
              "designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads",
              "designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets",
              "designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption",
              "designing-and-operating-systems/delivery-testing-and-platform/probes",
              "designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts",
              "designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads",
              "designing-and-operating-systems/delivery-testing-and-platform/workload-isolation",
            ],
          },
          {
            label: "Service connectivity",
            collapsed: true,
            items: [
              "designing-and-operating-systems/delivery-testing-and-platform/service-discovery-and-gateways",
              "designing-and-operating-systems/delivery-testing-and-platform/network-policies",
              "designing-and-operating-systems/delivery-testing-and-platform/service-mesh",
              "designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes",
              "designing-and-operating-systems/delivery-testing-and-platform/mesh-deployment-modes",
              "designing-and-operating-systems/delivery-testing-and-platform/mesh-identity",
              "designing-and-operating-systems/delivery-testing-and-platform/traffic-policies",
              "designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging",
              "designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection",
            ],
          },
          {
            label: "Developer platforms",
            collapsed: true,
            items: [
              "designing-and-operating-systems/delivery-testing-and-platform/developer-experience",
              "designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies",
              "designing-and-operating-systems/delivery-testing-and-platform/platform-adoption",
              "designing-and-operating-systems/delivery-testing-and-platform/platform-ownership",
              "designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy",
            ],
          },
        ],
      },
      {
        "label": "Software testing and quality engineering",
        "collapsed": true,
        "items": [
          {
            "label": "Overview",
            "slug": "designing-and-operating-systems/software-testing-and-quality-engineering"
          },
          {
            "label": "Foundations and test design",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/software-testing-and-quality-engineering/verification-and-validation",
              "designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments",
              "designing-and-operating-systems/software-testing-and-quality-engineering/interpreting-experimental-results",
              "designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing",
              "designing-and-operating-systems/software-testing-and-quality-engineering/test-case-design",
              "designing-and-operating-systems/software-testing-and-quality-engineering/exploratory-and-regression-testing"
            ]
          },
          {
            "label": "Generative and model-based testing",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing",
              "designing-and-operating-systems/software-testing-and-quality-engineering/mutation-testing",
              "designing-and-operating-systems/software-testing-and-quality-engineering/fuzz-testing",
              "designing-and-operating-systems/software-testing-and-quality-engineering/model-based-testing"
            ]
          },
          {
            "label": "Automation and interfaces",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/software-testing-and-quality-engineering/test-doubles",
              "designing-and-operating-systems/software-testing-and-quality-engineering/api-and-contract-testing",
              "designing-and-operating-systems/software-testing-and-quality-engineering/test-data-and-environments",
              "designing-and-operating-systems/software-testing-and-quality-engineering/test-automation-architecture"
            ]
          },
          {
            "label": "Trustworthy feedback and delivery",
            "collapsed": true,
            "items": [
              "designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests",
              "designing-and-operating-systems/software-testing-and-quality-engineering/code-coverage",
              "designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates"
            ]
          }
        ]
      },
    ],
  },
			  {
			    "label": "Technical Leadership", "items": [{
  "label": "Leadership and collaboration",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "technical-leadership/leadership-and-behavioral"
    },
    {
      "label": "Ownership and judgment",
      "collapsed": true,
      "items": [
        "technical-leadership/leadership-and-behavioral/ownership",
        "technical-leadership/leadership-and-behavioral/customer-focus",
        "technical-leadership/leadership-and-behavioral/product-discovery-and-user-research",
        "technical-leadership/leadership-and-behavioral/problem-framing-and-jobs-to-be-done",
        "technical-leadership/leadership-and-behavioral/ambiguity",
        "technical-leadership/leadership-and-behavioral/prioritization",
        "technical-leadership/leadership-and-behavioral/judgment"
      ]
    },
    {
      "label": "Working with people",
      "collapsed": true,
      "items": [
        "technical-leadership/leadership-and-behavioral/disagreement",
        "technical-leadership/leadership-and-behavioral/influence-without-authority",
        "technical-leadership/leadership-and-behavioral/stakeholder-alignment",
        "technical-leadership/leadership-and-behavioral/mentoring",
        "technical-leadership/leadership-and-behavioral/delegation",
        "technical-leadership/leadership-and-behavioral/conflict",
        "technical-leadership/leadership-and-behavioral/failure",
        "technical-leadership/leadership-and-behavioral/feedback"
      ]
    },
    {
      "label": "Outcomes and team practice",
      "collapsed": true,
      "items": [
        "technical-leadership/leadership-and-behavioral/ethical-decisions",
        "technical-leadership/leadership-and-behavioral/delivering-results",
        "technical-leadership/leadership-and-behavioral/improving-standards",
        "technical-leadership/leadership-and-behavioral/organizational-learning",
        "technical-leadership/leadership-and-behavioral/shared-goals-and-team-working-agreements",
        "technical-leadership/leadership-and-behavioral/collaborative-decision-making",
        "technical-leadership/leadership-and-behavioral/cross-functional-communication",
        "technical-leadership/leadership-and-behavioral/reflecting-on-decisions-and-outcomes"
      ]
    },
    "technical-leadership/leadership-and-behavioral/interview-application"
  ]
}, {
  "label": "Technical strategy and organizational influence",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "technical-leadership/technical-strategy-and-influence"
    },
    {
      "label": "Direction and investment",
      "collapsed": true,
      "items": [
        "technical-leadership/technical-strategy-and-influence/technical-vision",
        "technical-leadership/technical-strategy-and-influence/roadmaps",
        "technical-leadership/technical-strategy-and-influence/investment-prioritization",
        "technical-leadership/technical-strategy-and-influence/product-economics-and-unit-economics",
        "technical-leadership/technical-strategy-and-influence/technical-debt"
      ]
    },
    {
      "label": "Decisions and team boundaries",
      "collapsed": true,
      "items": [
        "technical-leadership/technical-strategy-and-influence/architecture-governance",
        "technical-leadership/technical-strategy-and-influence/decision-records",
        "technical-leadership/technical-strategy-and-influence/reversible-and-irreversible-decisions",
        "technical-leadership/technical-strategy-and-influence/cross-team-dependencies",
        "technical-leadership/technical-strategy-and-influence/organizational-boundaries"
      ]
    },
    {
      "label": "Adoption and lasting outcomes",
      "collapsed": true,
      "items": [
        "technical-leadership/technical-strategy-and-influence/migration-strategy",
        "technical-leadership/technical-strategy-and-influence/standardization",
        "technical-leadership/technical-strategy-and-influence/adoption-strategy",
        "technical-leadership/technical-strategy-and-influence/measuring-impact",
        "technical-leadership/technical-strategy-and-influence/product-success-metrics",
        "technical-leadership/technical-strategy-and-influence/succession-and-knowledge-transfer",
        "technical-leadership/technical-strategy-and-influence/balancing-local-and-organization-wide-needs"
      ]
    }
  ]
}, {
  "label": "Communicating technical work",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "technical-leadership/project-deep-dives-and-articulation"
    },
    {
      "label": "Project stories and evidence",
      "collapsed": true,
      "items": [
        "technical-leadership/project-deep-dives-and-articulation/elevator-pitches",
        "technical-leadership/project-deep-dives-and-articulation/career-narrative",
        "technical-leadership/project-deep-dives-and-articulation/project-selection",
        "technical-leadership/project-deep-dives-and-articulation/business-context",
        "technical-leadership/project-deep-dives-and-articulation/personal-contribution",
        "technical-leadership/project-deep-dives-and-articulation/alternatives-considered",
        "technical-leadership/project-deep-dives-and-articulation/evidence-and-metrics",
        "technical-leadership/project-deep-dives-and-articulation/failures-and-learning"
      ]
    },
    {
      "label": "Explanations and conversations",
      "collapsed": true,
      "items": [
        "technical-leadership/project-deep-dives-and-articulation/architecture-walkthroughs",
        "technical-leadership/project-deep-dives-and-articulation/explaining-complexity",
        "technical-leadership/project-deep-dives-and-articulation/executive-communication",
        "technical-leadership/project-deep-dives-and-articulation/adapting-explanations-to-different-audiences",
        "technical-leadership/project-deep-dives-and-articulation/handling-uncertainty",
        "technical-leadership/project-deep-dives-and-articulation/responding-to-probing-questions"
      ]
    },
    {
      "label": "Writing and visual communication",
      "collapsed": true,
      "items": [
        "technical-leadership/project-deep-dives-and-articulation/technical-writing",
        "technical-leadership/project-deep-dives-and-articulation/design-proposals-and-decision-records",
        "technical-leadership/project-deep-dives-and-articulation/documentation-and-knowledge-transfer",
        "technical-leadership/project-deep-dives-and-articulation/communicating-risks-progress-and-recommendations",
        "technical-leadership/project-deep-dives-and-articulation/diagrams"
      ]
    }
  ]
}]
			  },
			  {
			    "label": "Specialization Paths", "items": [
  {
  "label": "AI application and agent engineering",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/ai-application-and-agent-engineering"
    },
    {
      "label": "Model foundations and adaptation",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/model-fundamentals",
        "specialization-paths/ai-application-and-agent-engineering/tokens-and-context",
        "specialization-paths/ai-application-and-agent-engineering/prompt-engineering",
        "specialization-paths/ai-application-and-agent-engineering/context-engineering-and-memory",
        "specialization-paths/ai-application-and-agent-engineering/embeddings",
        "specialization-paths/ai-application-and-agent-engineering/inference",
        "specialization-paths/ai-application-and-agent-engineering/structured-outputs",
        "specialization-paths/ai-application-and-agent-engineering/model-selection-and-adaptation",
        "specialization-paths/ai-application-and-agent-engineering/multimodal-applications"
      ]
    },
    {
      "label": "RAG and knowledge systems",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/retrieval",
        "specialization-paths/ai-application-and-agent-engineering/document-ingestion-and-freshness",
        "specialization-paths/ai-application-and-agent-engineering/chunking",
        "specialization-paths/ai-application-and-agent-engineering/vector-indexing-and-search",
        "specialization-paths/ai-application-and-agent-engineering/hybrid-search",
        "specialization-paths/ai-application-and-agent-engineering/reranking",
        "specialization-paths/ai-application-and-agent-engineering/advanced-and-agentic-rag"
      ]
    },
    {
      "label": "Agents and execution",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/tool-calling",
        "specialization-paths/ai-application-and-agent-engineering/workflow-orchestration",
        "specialization-paths/ai-application-and-agent-engineering/agent-state-and-termination",
        "specialization-paths/ai-application-and-agent-engineering/agent-skills-and-sandboxed-execution",
        "specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination"
      ]
    },
    {
      "label": "Protocols and agent interfaces",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/model-context-protocol",
        "specialization-paths/ai-application-and-agent-engineering/a2a-protocol",
        "specialization-paths/ai-application-and-agent-engineering/agent-registries-and-discovery",
        "specialization-paths/ai-application-and-agent-engineering/agent-and-tool-gateways",
        "specialization-paths/ai-application-and-agent-engineering/a2ui-and-generative-interfaces",
        "specialization-paths/ai-application-and-agent-engineering/agent-ui-streaming"
      ]
    },
    {
      "label": "Frameworks and developer platforms",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/framework-selection",
        "specialization-paths/ai-application-and-agent-engineering/strands-agents",
        "specialization-paths/ai-application-and-agent-engineering/crewai",
        "specialization-paths/ai-application-and-agent-engineering/langchain-and-langgraph",
        "specialization-paths/ai-application-and-agent-engineering/langfuse"
      ]
    },
    {
      "label": "Evaluation and change",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/evaluation-datasets",
        "specialization-paths/ai-application-and-agent-engineering/quality-measurement",
        "specialization-paths/ai-application-and-agent-engineering/agentic-evaluation",
        "specialization-paths/ai-application-and-agent-engineering/model-changes",
        "specialization-paths/ai-application-and-agent-engineering/hallucination-handling"
      ]
    },
    {
      "label": "Security and human control",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/prompt-injection",
        "specialization-paths/ai-application-and-agent-engineering/permissions",
        "specialization-paths/ai-application-and-agent-engineering/data-leakage",
        "specialization-paths/ai-application-and-agent-engineering/guardrails-and-output-safety",
        "specialization-paths/ai-application-and-agent-engineering/human-oversight"
      ]
    },
    {
      "label": "Production operations",
      "collapsed": true,
      "items": [
        "specialization-paths/ai-application-and-agent-engineering/observability",
        "specialization-paths/ai-application-and-agent-engineering/latency",
        "specialization-paths/ai-application-and-agent-engineering/cost",
        "specialization-paths/ai-application-and-agent-engineering/caching",
        "specialization-paths/ai-application-and-agent-engineering/routing",
        "specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes"
      ]
    }
  ]
},
  {
  "label": "Frontend engineering and user experience",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/frontend-engineering-and-ux"
    },
    {
      "label": "Web platform",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/semantic-html",
        "specialization-paths/frontend-engineering-and-ux/forms-and-validation",
        "specialization-paths/frontend-engineering-and-ux/dom-events-and-delegation",
        "specialization-paths/frontend-engineering-and-ux/storage-and-navigation",
        "specialization-paths/frontend-engineering-and-ux/progressive-enhancement"
      ]
    },
    {
      "label": "CSS and layout",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/cascade-and-box-model",
        "specialization-paths/frontend-engineering-and-ux/positioning-and-stacking",
        "specialization-paths/frontend-engineering-and-ux/flexbox-and-grid",
        "specialization-paths/frontend-engineering-and-ux/responsive-layouts",
        "specialization-paths/frontend-engineering-and-ux/typography-tokens-and-themes",
        "specialization-paths/frontend-engineering-and-ux/animation-and-reduced-motion"
      ]
    },
    {
      "label": "Language and browser execution",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/browser-javascript-and-typescript",
        "specialization-paths/frontend-engineering-and-ux/runtime-boundary-validation",
        "specialization-paths/frontend-engineering-and-ux/browser-rendering-pipeline",
        "specialization-paths/frontend-engineering-and-ux/profiling-and-memory-leaks",
        "specialization-paths/frontend-engineering-and-ux/workers-and-off-main-thread-work"
      ]
    },
    {
      "label": "Application architecture",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/component-boundaries-and-composition",
        "specialization-paths/frontend-engineering-and-ux/state-ownership-and-transitions",
        "specialization-paths/frontend-engineering-and-ux/feature-and-dependency-boundaries",
        "specialization-paths/frontend-engineering-and-ux/framework-evaluation-and-migration"
      ]
    },
    {
      "label": "State and data",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/fetching-caching-and-invalidation",
        "specialization-paths/frontend-engineering-and-ux/pagination-and-async-races",
        "specialization-paths/frontend-engineering-and-ux/optimistic-updates-and-recovery",
        "specialization-paths/frontend-engineering-and-ux/realtime-and-collaboration"
      ]
    },
    {
      "label": "Rendering and delivery",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/rendering-strategies",
        "specialization-paths/frontend-engineering-and-ux/streaming-hydration-and-islands",
        "specialization-paths/frontend-engineering-and-ux/routing-code-splitting-and-seo"
      ]
    },
    {
      "label": "Accessibility and usability",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/accessible-names-and-aria",
        "specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs",
        "specialization-paths/frontend-engineering-and-ux/screen-readers-and-status",
        "specialization-paths/frontend-engineering-and-ux/contrast-zoom-and-reflow",
        "specialization-paths/frontend-engineering-and-ux/accessibility-testing",
        "specialization-paths/frontend-engineering-and-ux/interaction-and-recovery",
        "specialization-paths/frontend-engineering-and-ux/usability-and-user-testing",
        "specialization-paths/frontend-engineering-and-ux/internationalization-and-localization"
      ]
    },
    {
      "label": "Frontend system design",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/design-systems-and-governance",
        "specialization-paths/frontend-engineering-and-ux/workflows-and-data-heavy-tables",
        "specialization-paths/frontend-engineering-and-ux/virtualization-search-and-autocomplete",
        "specialization-paths/frontend-engineering-and-ux/offline-and-synchronization",
        "specialization-paths/frontend-engineering-and-ux/micro-frontends"
      ]
    },
    {
      "label": "Security and privacy",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/browser-security-and-safe-rendering",
        "specialization-paths/frontend-engineering-and-ux/sessions-third-parties-and-privacy"
      ]
    },
    {
      "label": "Testing and delivery",
      "collapsed": true,
      "items": [
        "specialization-paths/frontend-engineering-and-ux/behavior-tests-and-network-failures",
        "specialization-paths/frontend-engineering-and-ux/visual-and-cross-browser-testing",
        "specialization-paths/frontend-engineering-and-ux/web-vitals-and-performance-budgets",
        "specialization-paths/frontend-engineering-and-ux/bundle-images-and-fonts",
        "specialization-paths/frontend-engineering-and-ux/frontend-observability-and-releases",
        "specialization-paths/frontend-engineering-and-ux/frontend-tooling-and-workflow",
        "specialization-paths/frontend-engineering-and-ux/frontend-technical-leadership"
      ]
    }
  ]
},
  {
  "label": "Machine learning engineering and MLOps",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/machine-learning-engineering-and-mlops"
    },
    {
      "label": "Learning foundations",
      "collapsed": true,
      "items": [
        "specialization-paths/machine-learning-engineering-and-mlops/problem-framing-and-baselines",
        "specialization-paths/machine-learning-engineering-and-mlops/probability-and-statistical-uncertainty",
        "specialization-paths/machine-learning-engineering-and-mlops/supervised-learning",
        "specialization-paths/machine-learning-engineering-and-mlops/unsupervised-learning"
      ]
    },
    {
      "label": "Data and model development",
      "collapsed": true,
      "items": [
        "specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage",
        "specialization-paths/machine-learning-engineering-and-mlops/feature-engineering-and-preprocessing",
        "specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration",
        "specialization-paths/machine-learning-engineering-and-mlops/training-and-regularization",
        "specialization-paths/machine-learning-engineering-and-mlops/neural-networks-and-transfer-learning"
      ]
    },
    {
      "label": "MLOps and training systems",
      "collapsed": true,
      "items": [
        "specialization-paths/machine-learning-engineering-and-mlops/experiment-tracking-and-reproducibility",
        "specialization-paths/machine-learning-engineering-and-mlops/feature-pipelines-and-stores",
        "specialization-paths/machine-learning-engineering-and-mlops/model-registry-and-lineage",
        "specialization-paths/machine-learning-engineering-and-mlops/ml-pipelines-and-continuous-training",
        "specialization-paths/machine-learning-engineering-and-mlops/distributed-training"
      ]
    },
    {
      "label": "Serving and production reliability",
      "collapsed": true,
      "items": [
        "specialization-paths/machine-learning-engineering-and-mlops/model-serving-patterns",
        "specialization-paths/machine-learning-engineering-and-mlops/model-optimization-and-compression",
        "specialization-paths/machine-learning-engineering-and-mlops/inference-capacity-and-performance",
        "specialization-paths/machine-learning-engineering-and-mlops/model-rollouts-and-experiments",
        "specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift",
        "specialization-paths/machine-learning-engineering-and-mlops/retraining-and-feedback-loops",
        "specialization-paths/machine-learning-engineering-and-mlops/responsible-ml-and-governance"
      ]
    }
  ]
},
  {
  "label": "Mobile application engineering",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/mobile-application-engineering"
    },
    {
      "label": "App foundations",
      "collapsed": true,
      "items": [
        "specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death",
        "specialization-paths/mobile-application-engineering/mobile-app-architecture",
        "specialization-paths/mobile-application-engineering/adaptive-ui-and-state",
        "specialization-paths/mobile-application-engineering/main-thread-and-concurrency",
        "specialization-paths/mobile-application-engineering/navigation-and-deep-links"
      ]
    },
    {
      "label": "Data and connectivity",
      "collapsed": true,
      "items": [
        "specialization-paths/mobile-application-engineering/local-persistence-and-migrations",
        "specialization-paths/mobile-application-engineering/offline-first-and-sync",
        "specialization-paths/mobile-application-engineering/mobile-networking",
        "specialization-paths/mobile-application-engineering/background-execution",
        "specialization-paths/mobile-application-engineering/push-notifications"
      ]
    },
    {
      "label": "Device integration and trust",
      "collapsed": true,
      "items": [
        "specialization-paths/mobile-application-engineering/on-device-ml-and-device-capabilities",
        "specialization-paths/mobile-application-engineering/permissions-and-privacy",
        "specialization-paths/mobile-application-engineering/mobile-security-assurance",
        "specialization-paths/mobile-application-engineering/identity-and-secure-storage"
      ]
    },
    {
      "label": "Quality and operations",
      "collapsed": true,
      "items": [
        "specialization-paths/mobile-application-engineering/mobile-performance",
        "specialization-paths/mobile-application-engineering/battery-and-energy",
        "specialization-paths/mobile-application-engineering/accessibility-and-localization",
        "specialization-paths/mobile-application-engineering/mobile-testing",
        "specialization-paths/mobile-application-engineering/app-signing-and-release",
        "specialization-paths/mobile-application-engineering/mobile-observability",
        "specialization-paths/mobile-application-engineering/native-and-cross-platform"
      ]
    }
  ]
},
  {
  "label": "Java refresher",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/java-refresher"
    },
    {
      "label": "Language and correctness",
      "collapsed": true,
      "items": [
        "specialization-paths/java-refresher/syntax-types-and-methods",
        "specialization-paths/java-refresher/collections-and-complexity",
        "specialization-paths/java-refresher/sorting-and-comparators",
        "specialization-paths/java-refresher/equality-hashing-and-mutation",
        "specialization-paths/java-refresher/numbers-overflow-and-boxing",
        "specialization-paths/java-refresher/object-design-and-immutability",
        "specialization-paths/java-refresher/generics-and-exceptions"
      ]
    },
    {
      "label": "Modern Java and runtime",
      "collapsed": true,
      "items": [
        "specialization-paths/java-refresher/lambdas-streams-and-collectors",
        "specialization-paths/java-refresher/records-patterns-and-modern-java",
        "specialization-paths/java-refresher/concurrency-and-memory-model",
        "specialization-paths/java-refresher/executors-and-virtual-threads",
        "specialization-paths/java-refresher/jvm-diagnostics"
      ]
    },
    {
      "label": "Practice and evidence",
      "collapsed": true,
      "items": [
        "specialization-paths/java-refresher/testing-and-tooling",
        "specialization-paths/java-refresher/implementation-milestone"
      ]
    }
  ]
},
  {
  "label": "Python refresher",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/python-refresher"
    },
    {
      "label": "Language and correctness",
      "collapsed": true,
      "items": [
        "specialization-paths/python-refresher/syntax-functions-and-errors",
        "specialization-paths/python-refresher/collections-and-operation-costs",
        "specialization-paths/python-refresher/heaps-and-bisect",
        "specialization-paths/python-refresher/sorting-and-key-functions",
        "specialization-paths/python-refresher/identity-copying-and-mutation",
        "specialization-paths/python-refresher/equality-and-hashability",
        "specialization-paths/python-refresher/numeric-semantics",
        "specialization-paths/python-refresher/defaults-closures-and-scope",
        "specialization-paths/python-refresher/iterators-generators-and-comprehensions",
        "specialization-paths/python-refresher/recursion-and-memoization",
        "specialization-paths/python-refresher/classes-dataclasses-and-types"
      ]
    },
    {
      "label": "Concurrency and tooling",
      "collapsed": true,
      "items": [
        "specialization-paths/python-refresher/threads-processes-and-free-threading",
        "specialization-paths/python-refresher/asyncio-and-cancellation",
        "specialization-paths/python-refresher/testing-environments-and-profiling"
      ]
    },
    {
      "label": "Practice and evidence",
      "collapsed": true,
      "items": [
        "specialization-paths/python-refresher/implementation-milestone"
      ]
    }
  ]
},
  {
  "label": "JavaScript refresher",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "specialization-paths/javascript-refresher"
    },
    {
      "label": "Language and correctness",
      "collapsed": true,
      "items": [
        "specialization-paths/javascript-refresher/syntax-functions-and-modules",
        "specialization-paths/javascript-refresher/arrays-maps-and-sets",
        "specialization-paths/javascript-refresher/queues-heaps-and-priorities",
        "specialization-paths/javascript-refresher/sorting-and-comparators",
        "specialization-paths/javascript-refresher/equality-coercion-and-mutation",
        "specialization-paths/javascript-refresher/numbers-bigint-and-bitwise",
        "specialization-paths/javascript-refresher/scope-this-and-prototypes",
        "specialization-paths/javascript-refresher/functional-tools-and-iteration"
      ]
    },
    {
      "label": "Asynchrony, runtime, and tools",
      "collapsed": true,
      "items": [
        "specialization-paths/javascript-refresher/promises-and-event-loop",
        "specialization-paths/javascript-refresher/async-errors-and-cancellation",
        "specialization-paths/javascript-refresher/runtime-memory-and-workers",
        "specialization-paths/javascript-refresher/typescript-contracts",
        "specialization-paths/javascript-refresher/testing-debugging-and-tooling"
      ]
    },
    {
      "label": "Practice and evidence",
      "collapsed": true,
      "items": [
        "specialization-paths/javascript-refresher/implementation-milestone"
      ]
    }
  ]
}
]
			  },
			  {
			    label: "Practice and Job Search", items: [
  {
    "label": "Interview practice and calibration",
    "collapsed": true,
    "items": [
      {
        "label": "Overview",
        "slug": "practice-and-job-search/interview-practice-and-calibration"
      },
      {
        "label": "Round rehearsals",
        "collapsed": true,
        "items": [
          "practice-and-job-search/interview-practice-and-calibration/coding-mocks",
          "practice-and-job-search/interview-practice-and-calibration/design-mocks",
          "practice-and-job-search/interview-practice-and-calibration/behavioral-mocks",
          "practice-and-job-search/interview-practice-and-calibration/project-deep-dives",
          "practice-and-job-search/interview-practice-and-calibration/practical-coding-and-debugging",
          "practice-and-job-search/interview-practice-and-calibration/take-homes"
        ]
      },
      {
        "label": "Execution and collaboration",
        "collapsed": true,
        "items": [
          "practice-and-job-search/interview-practice-and-calibration/allowed-tool-policies",
          "practice-and-job-search/interview-practice-and-calibration/time-management",
          "practice-and-job-search/interview-practice-and-calibration/interviewer-collaboration"
        ]
      },
      {
        "label": "Feedback and durable learning",
        "collapsed": true,
        "items": [
          "practice-and-job-search/interview-practice-and-calibration/feedback-rubrics",
          "practice-and-job-search/interview-practice-and-calibration/error-logs",
          "practice-and-job-search/interview-practice-and-calibration/spaced-repetition"
        ]
      },
      {
        "label": "Loop and readiness",
        "collapsed": true,
        "items": [
          "practice-and-job-search/interview-practice-and-calibration/full-loop-simulations",
          "practice-and-job-search/interview-practice-and-calibration/readiness-reviews"
        ]
      }
    ]
  },
{
  "label": "Job search and role selection",
  "collapsed": true,
  "items": [
    {
      "label": "Overview",
      "slug": "practice-and-job-search/job-search-and-role-selection"
    },
    {
      "label": "Evidence and positioning",
      "collapsed": true,
      "items": [
        "practice-and-job-search/job-search-and-role-selection/resume-evidence",
        "practice-and-job-search/job-search-and-role-selection/portfolio-case-studies"
      ]
    },
    {
      "label": "Professional presence and discoverability",
      "collapsed": true,
      "items": [
        "practice-and-job-search/job-search-and-role-selection/linkedin-profile",
        "practice-and-job-search/job-search-and-role-selection/github-profile",
        "practice-and-job-search/job-search-and-role-selection/personal-website",
        "practice-and-job-search/job-search-and-role-selection/google-seo",
        "practice-and-job-search/job-search-and-role-selection/technical-blog"
      ]
    },
    {
      "label": "Finding and qualifying opportunities",
      "collapsed": true,
      "items": [
        "practice-and-job-search/job-search-and-role-selection/referrals-and-networking",
        "practice-and-job-search/job-search-and-role-selection/recruiter-conversations",
        "practice-and-job-search/job-search-and-role-selection/target-company-research",
        "practice-and-job-search/job-search-and-role-selection/role-fit",
        "practice-and-job-search/job-search-and-role-selection/level-calibration"
      ]
    },
    {
      "label": "Running the process",
      "collapsed": true,
      "items": [
        "practice-and-job-search/job-search-and-role-selection/interview-logistics",
        "practice-and-job-search/job-search-and-role-selection/application-tracking"
      ]
    },
    {
      "label": "Due diligence and decisions",
      "collapsed": true,
      "items": [
        "practice-and-job-search/job-search-and-role-selection/evaluating-team-health",
        "practice-and-job-search/job-search-and-role-selection/hiring-manager-questions",
        "practice-and-job-search/job-search-and-role-selection/offer-comparison",
        "practice-and-job-search/job-search-and-role-selection/negotiation-preparation"
      ]
    }
  ]
},
  { slug: "practice-and-job-search/templates", badge: { text: "Resource", variant: "note" } }
]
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
			    items: [
			      "resources/ai-assisted-learning",
{
  "label": "Copyable AI prompts",
  "collapsed": true,
  "badge": {
    "text": "Resource",
    "variant": "note"
  },
  "items": [
    {
      "label": "Overview",
      "slug": "resources/ai-prompts"
    },
    "resources/ai-prompts/learning-and-understanding",
    "resources/ai-prompts/preparation-and-review",
    "resources/ai-prompts/coding-practice",
    "resources/ai-prompts/system-design",
    "resources/ai-prompts/engineering-work",
    "resources/ai-prompts/technical-communication",
    "resources/ai-prompts/behavioral-stories",
    "resources/ai-prompts/job-search",
    "resources/ai-prompts/professional-presence",
    "resources/ai-prompts/ai-application-work"
  ]
},
"start-here/curation",
"start-here/resource-catalog"
],
			  },
			],
		}),
	],
});

