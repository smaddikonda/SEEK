---
title: "Shell scripting and automation"
description: "Turn repeatable, bounded command sequences into reliable scripts."
sidebar:
  order: 9
---

## What it is

Shell scripting is useful for orchestrating programs, files, and pipelines. A script combines command execution with parameters, conditionals, loops, functions, and failure handling. It is not always the best language for complex structured logic or concurrency.

Automation should make failures explicit, avoid unsafe expansion, handle repeated execution, and clean up temporary resources. Test with unusual filenames and failed subcommands; do not rely on a single shell option for correctness.

## Why it matters

Turn repeatable, bounded command sequences into reliable scripts.

## What to know

- [ ] Arguments, expansions, quoting, and arrays
- [ ] Exit status, conditionals, loops, functions, and traps
- [ ] Pipelines and error propagation; limits of errexit
- [ ] Idempotence, temporary files, dry runs, and cleanup
- [ ] Portable shell versus shell-specific features; static analysis

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Command-line and pipes.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MIT Missing Semester: Shell Tools and Scripting](https://missing.csail.mit.edu/2020/shell-tools/) — Practice flags, quoting, control flow, search, and command composition.
- **Watch · YouTube:** [MIT Missing Semester: Shell Tools and Scripting](https://www.youtube.com/watch?v=kgII-YWo3Zw) — Select quoting, exit status, control flow, and file-search examples.
- **Watch · YouTube:** [MIT Missing Semester: Command-line Environment (2026)](https://www.youtube.com/watch?v=ccBGsPedE9Q) — Select CLI arguments, streams, environment variables, signals, and return codes.
- **Read · guide:** [MIT Missing Semester: Command-line Environment](https://missing.csail.mit.edu/2026/command-line-environment/) — Read arguments, streams, return codes, environment, and signals.
- **Read · focused reference:** [GNU Bash manual: Exit Status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html) — Interpret success, nonzero failure, and signal termination.
- **Read · focused reference:** [GNU Bash manual: Conditional Constructs](https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html) — Compare conditionals and tests without depending on unquoted expansion.
- **Read · focused reference:** [GNU Bash manual: Shell Expansions](https://www.gnu.org/software/bash/manual/html_node/Shell-Expansions.html) — Review expansion order, globbing and quoting interactions.
- **Practice · tool:** [ShellCheck: interactive analyzer](https://www.shellcheck.net/) — Paste a small script, investigate diagnostics, and test the corrected behavior.

## Practice

- Write a script that accepts a file path, validates input, emits a summary, and returns a meaningful status for missing input.
- Run it twice and with spaces in filenames; introduce a failing command and inspect diagnostics.

## Readiness check

Demonstrate a script that fails visibly, preserves input data, and behaves consistently when rerun.

## Related topics

- [Linux and command-line fundamentals](/technical-foundations/developer-tooling-and-workflow/command-line-fundamentals/)
- [Pipes, redirection, and text-processing utilities](/technical-foundations/developer-tooling-and-workflow/streams-and-text-processing/)
- [Environment variables and application configuration](/technical-foundations/developer-tooling-and-workflow/environment-configuration/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
