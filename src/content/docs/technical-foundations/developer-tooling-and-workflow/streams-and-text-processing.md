---
title: "Pipes, redirection, and text-processing utilities"
description: "Compose small commands to inspect and transform data without losing diagnostic information."
sidebar:
  order: 8
---

## What it is

Unix programs commonly read standard input and write standard output or standard error. Pipes connect programs; redirection changes where streams go. A pipeline can stream large data without building an in-memory collection, but failures and incorrect assumptions about formatting can silently corrupt results.

Use structured parsers for structured input, account for delimiters and encoding, and verify exit statuses as well as output.

## Why it matters

Compose small commands to inspect and transform data without losing diagnostic information.

## What to know

- [ ] Standard input, output, error, and file descriptors
- [ ] Pipes, append versus overwrite, and redirection order
- [ ] grep, sort, uniq, cut, and aggregation patterns
- [ ] JSON-aware filtering versus brittle regular expressions
- [ ] Pipeline failures, buffering, and quoting

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Command-line fundamentals.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MIT Missing Semester: Data Wrangling](https://missing.csail.mit.edu/2020/data-wrangling/) — Try the filtering and aggregation examples on synthetic logs.
- **Watch · YouTube:** [MIT Missing Semester: Data Wrangling](https://www.youtube.com/watch?v=sz_dsktIjt4) — Follow the pipeline examples for filtering, transforming, and aggregating logs.
- **Watch · YouTube:** [MIT Missing Semester: Course Overview + The Shell](https://www.youtube.com/watch?v=Z56Jmr9Z34Q) — Focus on command invocation, paths, streams, and shell basics.
- **Read · focused reference:** [GNU Bash manual: Redirections](https://www.gnu.org/software/bash/manual/html_node/Redirections.html) — Trace descriptor order, stdout and stderr, and append versus overwrite.
- **Read · focused reference:** [GNU Coreutils: sort invocation](https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html) — Use sort keys and numeric ordering; note locale dependence.
- **Read · focused reference:** [GNU Coreutils: uniq invocation](https://www.gnu.org/software/coreutils/manual/html_node/uniq-invocation.html) — Recognize adjacent duplicates and count occurrences.
- **Read · guide:** [GNU Grep manual: Usage](https://www.gnu.org/software/grep/manual/html_node/Usage.html) — Follow quoting and pattern examples; note regex dialects.
- **Read · guide:** [jq manual: Basic filters](https://jqlang.org/manual/) — Use Basic filters and pipes for structured JSON rather than string parsing.

## Practice

- Generate sample logs with repeated levels; count by level and compare the result against a known total.
- Extract fields from JSON with jq, redirect diagnostics separately, and deliberately fail one pipeline stage.

## Readiness check

Construct a command pipeline that handles quoted data and report how you know its output is complete.

## Related topics

- [Linux and command-line fundamentals](/technical-foundations/developer-tooling-and-workflow/command-line-fundamentals/)
- [Shell scripting and automation](/technical-foundations/developer-tooling-and-workflow/shell-scripting/)
- [File descriptors, filesystems, and durable I/O](/technical-foundations/cs-and-runtime-fundamentals/file-descriptors-and-filesystems/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
