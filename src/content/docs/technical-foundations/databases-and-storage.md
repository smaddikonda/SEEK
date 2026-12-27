---
title: "Databases, storage, and data platforms"
description: "Model, query, store, move, and govern data with explicit correctness and recovery guarantees."
sidebar:
  order: 6
---

Follow data from an operational schema through storage, replication, analytical models, and reliable pipelines. This track covers 47 topics across five areas. Use the checklists to locate gaps, the links to study, and the practice scenarios to produce evidence of understanding.

## Topic pages

### Database and storage foundations

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) | Entity identity; candidate, primary, natural, and surrogate keys | Apply | Core |
| [SQL](/technical-foundations/databases-and-storage/sql/) | SELECT, WHERE, ORDER BY, DISTINCT, LIMIT/OFFSET, and keyset pagination | Implement | Core |
| [Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/) | Inner/left/right/full/cross/self joins; semi-joins and anti-joins | Implement | Core |
| [Indexes](/technical-foundations/databases-and-storage/indexes/) | B-tree versus hash, inverted, spatial, and specialized indexes | Apply | Core |
| [Query plans](/technical-foundations/databases-and-storage/query-plans/) | Estimated versus actual cardinality, cost units, and statistics | Apply | Core |
| [Transactions](/technical-foundations/databases-and-storage/transactions/) | ACID scope; BEGIN/COMMIT/ROLLBACK and savepoints | Implement | Core |
| [Isolation](/technical-foundations/databases-and-storage/isolation/) | Isolation levels and engine-specific guarantees | Defend | Core |
| [Locking and MVCC](/technical-foundations/databases-and-storage/locking-and-mvcc/) | Row/table/range locks; shared/exclusive modes and lock compatibility | Apply | Core |
| [Constraints](/technical-foundations/databases-and-storage/constraints/) | Primary/unique/foreign keys, NOT NULL, and CHECK constraints | Implement | Core |
| [Replication](/technical-foundations/databases-and-storage/replication/) | Physical versus logical replication; leader/follower and multi-writer models | Defend | Core |
| [Partitioning](/technical-foundations/databases-and-storage/partitioning/) | Range/list/hash keys; logical versus physical partitions | Apply | Core |
| [Sharding](/technical-foundations/databases-and-storage/sharding/) | Hash/range/directory routing; shard keys and tenant locality | Defend | Role-dependent |
| [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/) | Access patterns, data shape, query flexibility, and integrity requirements | Defend | Core |
| [Key-value, document, wide-column, and graph models](/technical-foundations/databases-and-storage/database-models/) | Key design, item bounds, conditional operations, and hot keys | Apply | Core |
| [Object storage](/technical-foundations/databases-and-storage/object-storage/) | Object keys, prefixes, metadata, checksums, and multipart uploads | Apply | Core |
| [Search indexes](/technical-foundations/databases-and-storage/search-indexes/) | Inverted indexes, tokenization, analyzers, stemming, and relevance | Apply | Role-dependent |
| [Time-series storage](/technical-foundations/databases-and-storage/time-series-storage/) | Event versus ingest time; timestamps, precision, and time zones | Apply | Role-dependent |
| [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/) | Backward/forward compatibility and mixed-version deployments | Implement | Core |
| [Change-data capture (CDC)](/technical-foundations/databases-and-storage/cdc/) | Log-based capture versus polling and business events | Apply | Core |
| [Backups](/technical-foundations/databases-and-storage/backups/) | Full/incremental; physical/logical; snapshot and log-based recovery | Defend | Core |
| [Retention](/technical-foundations/databases-and-storage/retention/) | Data classification, policy ownership, minimum/maximum retention, and holds | Apply | Core |
| [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/) | Collection purpose, dataset ownership, classification, and contracts | Apply | Core |

### Analytical storage and data platforms

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [OLTP versus OLAP workloads](/technical-foundations/databases-and-storage/oltp-versus-olap/) | Point lookups/short writes versus scans/aggregates; latency and throughput | Apply | Core |
| [Row-oriented versus columnar storage](/technical-foundations/databases-and-storage/row-and-columnar-storage/) | Row stores, column stores, hybrid layouts, and workload fit | Apply | Core |
| [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/) | Staging, integration, marts, semantic definitions, and metric ownership | Apply | Core |
| [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/) | Fact grain; transaction, periodic snapshot, and accumulating snapshot facts | Implement | Core |
| [Separation of storage and compute](/technical-foundations/databases-and-storage/storage-compute-separation/) | Durable shared storage, ephemeral workers, and metadata/control planes | Apply | Role-dependent |
| [Data lakes](/technical-foundations/databases-and-storage/data-lakes/) | Raw/validated/curated zones and source-preserving ingestion | Apply | Core |
| [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) | Columnar Parquet/ORC versus Avro records; schema and ecosystem fit | Apply | Core |
| [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/) | Partition pruning versus file/row-group skipping and predicate pushdown | Apply | Core |
| [Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/) | Catalog versus database/schema/namespace; business versus technical metadata | Apply | Core |
| [Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) | File formats versus table formats; lakehouse scope and transaction boundaries | Defend | Role-dependent |
| [Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/) | Snapshot references, branches/tags where supported, and time-travel limits | Apply | Role-dependent |

### Data pipelines and governance

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [ETL versus ELT](/technical-foundations/databases-and-storage/etl-versus-elt/) | Extraction boundaries, raw landing, staging, transformations, and publication | Apply | Core |
| [Batch versus streaming pipelines](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/) | Bounded/unbounded input, micro-batches, and freshness tradeoffs | Apply | Core |
| [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) | Source positions versus timestamp watermarks; ties and late commits | Implement | Core |
| [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/) | DAGs, task dependencies, logical intervals, schedules, and data readiness | Implement | Core |
| [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) | Schema/type/domain checks; key uniqueness and referential integrity | Implement | Core |
| [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) | Dataset/table/column lineage; static versus runtime capture | Apply | Core |
| [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) | Classification, purpose, ownership, least privilege, and identity lifecycle | Defend | Core |
| [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/) | Event/source/ingest/publish timestamps; lag and freshness definitions | Defend | Core |


The [topic format](/start-here/topic-format/) explains depth and priority labels. Core means a foundation for this track; it does not require memorizing every product's configuration. Role-dependent topics need deeper practice when the workload is part of your responsibilities.

## Data engineering specialization

### Data transformation and trust

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [SQL transformation frameworks and analytics engineering](/technical-foundations/databases-and-storage/sql-transformation-frameworks/) | Staging, intermediate and consumption model boundaries | Apply | Role-dependent |
| [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/) | Producer, consumers, ownership and discoverability | Defend | Role-dependent |
| [Data observability and quality incident response](/technical-foundations/databases-and-storage/data-observability/) | Dataset signals versus infrastructure and job health | Defend | Role-dependent |
| [Semantic layers and consistent metrics](/technical-foundations/databases-and-storage/semantic-layers-and-metrics/) | Grain, entities, dimensions, measures and named metrics | Defend | Role-dependent |

### Product analytics

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Product analytics and event instrumentation](/technical-foundations/databases-and-storage/product-analytics-instrumentation/) | Capture trustworthy, privacy-conscious evidence of customer behavior. | Implement | Role-dependent |
| [Conversion funnels, adoption, engagement, and retention](/technical-foundations/databases-and-storage/funnels-adoption-and-retention/) | Explain where customers find value, encounter friction, or stop returning. | Apply | Role-dependent |

## Product Engineer focus

Use these topics with the [Product Engineer roadmap](/start-here/tracks/#product-engineer) to connect engineering decisions to customer outcomes.

- [Product analytics and event instrumentation](/technical-foundations/databases-and-storage/product-analytics-instrumentation/)
- [Conversion funnels, adoption, engagement, and retention](/technical-foundations/databases-and-storage/funnels-adoption-and-retention/)

## Suggested routes

- **Analytics engineering:** [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/) → [SQL transformation frameworks and analytics engineering](/technical-foundations/databases-and-storage/sql-transformation-frameworks/) → [Semantic layers and consistent metrics](/technical-foundations/databases-and-storage/semantic-layers-and-metrics/).
- **Data trust:** [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/) → [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) → [Data observability and quality incident response](/technical-foundations/databases-and-storage/data-observability/) → [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/).
- **Compute at scale:** [Distributed execution and DAGs](/technical-foundations/distributed-systems/distributed-execution-dags/) → [Distributed joins and shuffling](/technical-foundations/distributed-systems/distributed-joins-and-shuffling/) → [Apache Spark and distributed batch execution](/technical-foundations/distributed-systems/apache-spark/) → [Apache Flink and stateful stream processing](/technical-foundations/distributed-systems/apache-flink-and-stateful-processing/).

- **Build a relational foundation:** [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) → [Constraints](/technical-foundations/databases-and-storage/constraints/) → [SQL](/technical-foundations/databases-and-storage/sql/) → [Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/) → [Indexes](/technical-foundations/databases-and-storage/indexes/) → [Query plans](/technical-foundations/databases-and-storage/query-plans/).
- **Protect correctness and recoverability:** [Transactions](/technical-foundations/databases-and-storage/transactions/) → [Isolation](/technical-foundations/databases-and-storage/isolation/) → [Locking and MVCC](/technical-foundations/databases-and-storage/locking-and-mvcc/) → [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/) → [Replication](/technical-foundations/databases-and-storage/replication/) → [Backups](/technical-foundations/databases-and-storage/backups/).
- **Choose and scale storage:** [Database models](/technical-foundations/databases-and-storage/database-models/) → [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/) → [Partitioning](/technical-foundations/databases-and-storage/partitioning/) → [Sharding](/technical-foundations/databases-and-storage/sharding/). Add [Object storage](/technical-foundations/databases-and-storage/object-storage/), [Search indexes](/technical-foundations/databases-and-storage/search-indexes/), or [Time-series storage](/technical-foundations/databases-and-storage/time-series-storage/) when the access pattern calls for them.
- **Build analytical platforms:** [OLTP versus OLAP](/technical-foundations/databases-and-storage/oltp-versus-olap/) → [Row and columnar storage](/technical-foundations/databases-and-storage/row-and-columnar-storage/) → [Dimensional modeling](/technical-foundations/databases-and-storage/dimensional-modeling/) → [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/). Then study [File formats](/technical-foundations/databases-and-storage/file-formats/), [Data lakes](/technical-foundations/databases-and-storage/data-lakes/), [Catalogs](/technical-foundations/databases-and-storage/data-catalogs/), and [Transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/).
- **Operate data products:** [CDC](/technical-foundations/databases-and-storage/cdc/) → [ETL versus ELT](/technical-foundations/databases-and-storage/etl-versus-elt/) → [Batch versus streaming](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/) → [Incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) → [Orchestration and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/) → [Data quality](/technical-foundations/databases-and-storage/data-quality/) → [Lineage](/technical-foundations/databases-and-storage/data-lineage/) → [Governance](/technical-foundations/databases-and-storage/data-governance/) → [Platform operations](/technical-foundations/databases-and-storage/data-platform-operations/).

These are study routes rather than strict prerequisites. Read each page's prerequisites and revisit connected concepts as needed.

## SQL and RDBMS practice

The [SQL practice list](/technical-foundations/databases-and-storage/sql/#leetcode-sql-practice) and [Joins and window functions practice list](/technical-foundations/databases-and-storage/joins-and-window-functions/#leetcode-sql-practice) contain **13 LeetCode problems grouped as Easy, Medium, and Hard**. They cover filtering, aggregation, anti-joins, dates, ranking, ties, and consecutive groups. Work through them in SQL rather than choosing the alternative dataframe exercises.

For broader RDBMS readiness, also practice with a local disposable database: inspect an execution plan, reproduce a concurrency anomaly with two sessions, stage a compatible migration, and restore a backup. LeetCode does not test those operational and design skills.

## Learning resources

Primary links favor original documentation and engineering sources. PostgreSQL provides a concrete relational example; concepts are broader than its exact implementation. Other products illustrate particular storage or platform models, with their scope recorded in the [resource catalog](/start-here/resource-catalog/). SQL and modeling pages also include freeCodeCamp YouTube courses for a structured refresher.

Use disposable environments for mutation, concurrency, deletion, and recovery exercises. No paid service is required to complete the core database exercises.


## Books for deeper study

Books provide a continuous treatment across this track. Choose one by your goal; they are optional companions to the short topic resources. Commercial books may be available through a library; a linked author or publisher page does not imply the full book is free.

| Book | Best for | Suggested route |
|---|---|---|
| [Designing Data-Intensive Applications — Martin Kleppmann](https://dataintensive.net/) | Comparing storage models, replication, partitioning, transactions, and batch/stream processing | Read the chapters matching your current cluster; return to the broader architecture after the exercises. |
| [Database Internals — Alex Petrov](https://www.databass.dev/) | Storage engines, B-trees, log-structured storage, logs, and distributed data systems | Start with the storage-engine chapters; implementation details are a deeper pass. |
| [Database System Concepts — Silberschatz, Korth, and Sudarshan](https://www.db-book.com/) | Relational theory, SQL, query processing, transactions, and recovery | Use the SQL, indexing, concurrency, and recovery chapters with the authors' slides and labs. Textbook is commercial; selected online material is free. |
| [The Data Warehouse Toolkit — Ralph Kimball and Margy Ross](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/) | Fact grain, dimensions, slowly changing dimensions, and dimensional modeling | Start with basic techniques, then choose a worked business-domain example. |
| [Fundamentals of Data Engineering — Joe Reis and Matt Housley](https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/) | End-to-end lifecycle, architecture, orchestration and stewardship | Paid book; use the lifecycle and serving chapters |

## Courses and resources across the track

| Resource | Format and scope | How to use it |
|---|---|---|
| [CMU 15-445/645: Introduction to Database Systems](https://15445.courses.cs.cmu.edu/fall2024/schedule.html) | Free university lectures, notes, and projects | The archived 2024 schedule links each lecture directly. Select SQL, indexes, execution, concurrency, and recovery; a full semester is optional. |
| [Use The Index, Luke](https://use-the-index-luke.com/) | Free online book | Work through index anatomy, WHERE, joins, sorting, and pagination with your own queries. |
| [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html) | Free hands-on documentation | Use one disposable database to connect modeling, SQL, constraints, and transactions. |
| [Kimball dimensional modeling techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) | Free original concept explanations | Look up grain, fact types, dimensions, and history alongside warehouse exercises. |
| [Google SRE: Data processing pipelines](https://sre.google/workbook/data-processing/) | Free open book chapter | Connect pipeline correctness with freshness, observability, capacity, and recovery. |
| [dbt: SQL models](https://docs.getdbt.com/docs/build/sql-models) and [data tests](https://docs.getdbt.com/docs/build/data-tests) | Free focused guides | Model and verify a small transformation graph; compare materializations. |

## Track readiness

- [ ] Model a business domain with explicit keys, relationships, grain, constraints, and history.
- [ ] Write correct SQL under duplicates, NULLs, ties, empty inputs, and date boundaries; inspect a measured execution plan.
- [ ] Demonstrate transaction and isolation behavior with concurrent sessions, and stage a safe schema change.
- [ ] Defend storage, indexing, partitioning, and replication choices from access patterns and recovery needs.
- [ ] Restore a backup and verify data integrity against stated recovery objectives.
- [ ] Explain the boundaries between a warehouse, lake, file format, table format, catalog, and processing engine.
- [ ] Design a rerunnable pipeline with explicit snapshot/change boundaries, late-data policy, reconciliation, and backfill limits.
- [ ] Show how freshness, completeness, lineage, permissions, deletion, and cost are governed across derived copies.

Keep a schema, query/plan analysis, concurrency experiment, restore record, and pipeline design as evidence. For broker ordering, replay, and event-time processing foundations, continue with [Distributed systems](/technical-foundations/distributed-systems/#messaging-and-streaming-platforms). The [further reading lists](/further-reading/) include storage and data-processing papers and case studies.


## Connected track

- [Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
