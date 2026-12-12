---
title: "Row-oriented versus columnar storage"
description: "A field guide to Row-oriented versus columnar storage."
sidebar:
  order: 24
---

## Definition

Row-oriented layouts place values from the same record together; columnar layouts group values from the same column. Row layouts often suit record-oriented reads and updates, while columnar layouts can scan selected fields efficiently and compress similar values. Actual performance depends on engine design and workload.

Columnar execution may use vectorized batches, encodings, and statistics to skip irrelevant data. Row groups and pages shape how much data must be read. Updates, point lookups, and wide scans have different costs, and hybrid systems may maintain several representations. A column-oriented file is not itself a complete transactional database.

## Why it matters

Physical layout explains why the same logical schema can have very different scan, compression, and update costs.

## What to know

- [ ] Row stores, column stores, hybrid layouts, and workload fit
- [ ] Projection, compression, dictionary/delta/run-length encodings
- [ ] Vectorized execution, row groups, pages, and data-skipping statistics
- [ ] Point reads, updates, deletes, and write amplification
- [ ] Benchmarking scan bytes, CPU, I/O, and realistic query selectivity

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SQL; indexes; basic storage.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Storage Models & Compression](https://www.youtube.com/watch?v=nhlpwmOBEiE) — University video · Select row/column layout and compression sections. Full lecture is optional.
- [CMU Database Group: Database Storage I](https://www.youtube.com/watch?v=dSxV5Sob5V8) — University video · Focus on pages, tuples, and physical organization. Full lecture is optional.

- [CMU Database Group: Query Execution II](https://www.youtube.com/watch?v=Vy2t_wZx4Is) — University video · Select vectorization and parallel execution. Full lecture is optional.

### Read and practice

- **Start here:** [Apache Parquet: File format](https://parquet.apache.org/docs/file-format/) — Illustrated guide · Study row groups, column chunks, pages, and metadata.
- **Explore:** [DuckDB: Querying Parquet files](https://duckdb.org/docs/stable/data/parquet/overview) — Hands-on tutorial · Inspect projection/filter pushdown and row-group metadata.
- **Explore:** [DuckDB: File formats performance guide](https://duckdb.org/docs/stable/guides/performance/file_formats) — Practical guide · Test file sizes, row groups, parallelism, and compression.
- **Explore:** [Apache ORC: Introduction](https://orc.apache.org/docs/) — Short guide · Compare stripes, lightweight indexes, and encoding.

### Further reading and reference

- **Reference:** [DuckDB: Storage Format](https://duckdb.org/docs/stable/internals/storage) — Study column-oriented storage, row groups, and compression as an implementation example; storage internals can change across versions. <a class="resource-details" href="/start-here/resource-catalog/#db-column-doc" aria-label="Resource details for DuckDB: Storage Format">Resource details</a>

## Practice

- Compare a query reading three fields from a wide row store and a columnar export. Measure scanned bytes and elapsed time.
- Test sorted and unsorted data with selective filters. Explain which statistics allow skipping and which reads remain.
- Choose layouts for transactional account updates and a monthly financial aggregate. Include ingestion and correction costs.

## Readiness check

Predict layout costs for contrasting access patterns and confirm the prediction with measured scan behavior.

## Related topics

[File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) · [OLTP versus OLAP workloads](/technical-foundations/databases-and-storage/oltp-versus-olap/) · [Query plans](/technical-foundations/databases-and-storage/query-plans/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

