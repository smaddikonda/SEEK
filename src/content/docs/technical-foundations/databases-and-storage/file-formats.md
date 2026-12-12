---
title: "File formats: Parquet, ORC, and Avro"
description: "A field guide to File formats: Parquet, ORC, and Avro."
sidebar:
  order: 29
---

## Definition

File formats define how data and metadata are encoded for storage and exchange. Parquet and ORC use columnar layouts optimized for analytical projection, compression, and data skipping. Avro uses a schema-based record representation and is common in serialization and row-oriented data exchange.

The best choice follows the read/write pattern, schema evolution needs, ecosystem, and file sizes. Compression codec and format are separate choices. A file's internal statistics can help readers skip work, but only if the engine uses them. None of these formats alone coordinates a transaction spanning many files; table formats provide a separate metadata layer.

## Why it matters

Format selection affects interoperability, scan cost, encoding correctness, and long-term evolution.

## What to know

- [ ] Columnar Parquet/ORC versus Avro records; schema and ecosystem fit
- [ ] Compression codecs versus encodings; row groups, stripes, pages, and blocks
- [ ] Projection/predicate pushdown, statistics, logical types, and timestamps
- [ ] Schema resolution, nullability, decimals, compatibility, and tool support
- [ ] File format versus table format; size, splittability, and benchmarking

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Serialization; row-oriented versus columnar storage.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Storage Models & Compression](https://www.youtube.com/watch?v=nhlpwmOBEiE) — University video · Select row/column layout and compression sections. Full lecture is optional.
- [CMU Database Group: Database Storage I](https://www.youtube.com/watch?v=dSxV5Sob5V8) — University video · Focus on pages, tuples, and physical organization. Full lecture is optional.

### Read and practice

- **Start here:** [Apache Parquet: File format](https://parquet.apache.org/docs/file-format/) — Illustrated guide · Study row groups, column chunks, pages, and metadata.
- **Explore:** [Apache Avro: Getting started with Java](https://avro.apache.org/docs/current/getting-started-java/) — Tutorial · Write and read records; focus on writer/reader schema resolution.
- **Explore:** [DuckDB: Querying Parquet files](https://duckdb.org/docs/stable/data/parquet/overview) — Hands-on tutorial · Inspect projection/filter pushdown and row-group metadata.
- **Explore:** [DuckDB: File formats performance guide](https://duckdb.org/docs/stable/guides/performance/file_formats) — Practical guide · Test file sizes, row groups, parallelism, and compression.

### Further reading and reference

- **Reference:** [Apache Parquet: Overview](https://parquet.apache.org/docs/overview/) — Study columnar representation, row groups, metadata, and encoding through linked format documentation. <a class="resource-details" href="/start-here/resource-catalog/#db-parquet-doc" aria-label="Resource details for Apache Parquet: Overview">Resource details</a>
- **Reference:** [Apache ORC: Documentation](https://orc.apache.org/docs/) — Study stripes, indexes, types, and compression through the documentation sections; compare with your engine's supported features. <a class="resource-details" href="/start-here/resource-catalog/#db-orc-doc" aria-label="Resource details for Apache ORC: Documentation">Resource details</a>
- **Reference:** [Apache Avro: Specification](https://avro.apache.org/docs/current/specification/) — Read schemas, encoding, logical types, object container files, and schema resolution selectively; not a line-by-line implementation assignment. <a class="resource-details" href="/start-here/resource-catalog/#db-avro-doc" aria-label="Resource details for Apache Avro: Specification">Resource details</a>

## Practice

- Encode the same dataset in Parquet, ORC, and Avro. Compare size and selected-column versus full-record reads using compatible tools.
- Round-trip decimal money, nullable fields, and timestamps through two engines. Check logical-type and time-zone behavior.
- Add a field and change a type in test datasets. Document which old/new readers can interpret each combination.

## Readiness check

Select a format using measured query and compatibility requirements, and distinguish compression, files, and table metadata.

## Related topics

[Row-oriented versus columnar storage](/technical-foundations/databases-and-storage/row-and-columnar-storage/) · [Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

