---
title: "Environment variables and application configuration"
description: "Separate environment-specific settings and secrets from versioned source code."
sidebar:
  order: 10
---

## What it is

Processes inherit environment variables from their parent. Configuration describes how software runs in a deployment; it should be distinct from the artifact when possible. Files, environment variables, command-line flags, and managed configuration services can all participate, but precedence and validation must be deliberate.

Secrets require stronger handling than ordinary configuration. Avoid committing credentials, leaking them in logs, or assuming that every environment variable is private.

## Why it matters

Separate environment-specific settings and secrets from versioned source code.

## What to know

- [ ] Environment inheritance, export, PATH, and startup files
- [ ] Configuration sources, precedence, defaults, and validation
- [ ] Development versus production settings and deploy-time configuration
- [ ] Secrets, redaction, scoped access, and rotation
- [ ] Reproducible configuration and safe change/rollback

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Command-line fundamentals.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [The Twelve-Factor App: Config](https://12factor.net/config) — Separate deploy-specific configuration from code.
- **Watch · YouTube:** [MIT Missing Semester: Command-line Environment (2026)](https://www.youtube.com/watch?v=ccBGsPedE9Q) — Select CLI arguments, streams, environment variables, signals, and return codes.
- **Watch · YouTube:** [MIT Missing Semester: Command-line Environment](https://www.youtube.com/watch?v=e8BO_dYxk5c) — Focus on jobs, terminal sessions, environment configuration, and remote work.
- **Read · focused reference:** [GNU Bash manual: Environment](https://www.gnu.org/software/bash/manual/html_node/Environment.html) — Understand inheritance and exported variables.
- **Read · guide:** [MIT Missing Semester: Command-line Environment](https://missing.csail.mit.edu/2026/command-line-environment/) — Read arguments, streams, return codes, environment, and signals.
- **Read · guide:** [MIT Missing Semester: Command-line Environment (2020)](https://missing.csail.mit.edu/2020/command-line/) — Focus on terminal jobs, dotfiles, and remote sessions.
- **Read · guide:** [The Twelve-Factor App: Dev/prod parity](https://12factor.net/dev-prod-parity) — Minimize differences in backing services and tooling.
- **Read · guide:** [GitHub: Security hardening for Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) — Review untrusted inputs, scoped permissions, and secrets.

## Practice

- Run the same sample program with two configurations; record which source wins when values conflict.
- Design startup validation and redacted diagnostics for a service missing a required endpoint or credential.

## Readiness check

Explain how a child process obtains configuration and show how a configuration change can be deployed and reversed without rebuilding the application.

## Related topics

- [Shell scripting and automation](/technical-foundations/developer-tooling-and-workflow/shell-scripting/)
- [Local development environments and debugging tools](/technical-foundations/developer-tooling-and-workflow/local-development-environments/)
- [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
