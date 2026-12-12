---
title: "Injection"
description: "A field guide to Injection."
sidebar:
  order: 11
---

## Definition

Injection occurs when untrusted data is interpreted as instructions in another language or execution context. SQL, shell commands, templates, directory queries, and expressions have different grammars and require context-appropriate defenses. Escaping one language does not make data safe in another.

Prefer APIs that keep commands and data separate, such as SQL parameter binding, and avoid invoking interpreters unnecessarily. Some structural choices, such as column names, cannot be bound as ordinary values and need controlled selection. ORMs and prepared statements help only when used without unsafe string construction. Least privilege and error handling limit consequences but do not fix interpretation flaws.

## Why it matters

The core defense is preserving the boundary between data and executable structure.

## What to know

- [ ] Instruction/data separation across SQL, shell, templates, and other interpreters
- [ ] Parameterized APIs, safe argument passing, and avoiding unnecessary interpreters
- [ ] Dynamic identifiers, controlled mappings, validation, and unsafe ORM escape hatches
- [ ] Context-specific encoding/escaping limits and second-order interpretation
- [ ] Least privilege, safe errors, local tests, and code/data-flow review

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Input validation; SQL; process execution basics.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [Computerphile: Running an SQL injection attack](https://www.youtube.com/watch?v=ciNHn38EyRc) — Video · Trace instruction/data confusion in an educational demonstration; pair with current parameterized APIs.
- [OWASP: Top Ten Proactive Controls](https://www.youtube.com/watch?v=9nKn-8cKJFw) — Video · Select validation and safe query/output sections; historical talk, paired with current cheat sheets.

### Read and practice

- **Start here:** [PortSwigger Academy: SQL injection](https://portswigger.net/web-security/sql-injection) — Tutorial and labs · See how untrusted input changes query structure. Read the explanation, then try one relevant lab.
- **Explore:** [PortSwigger Academy: OS command injection](https://portswigger.net/web-security/os-command-injection) — Tutorial and labs · Trace shell interpretation and argument separation. Read the explanation, then try one relevant lab.
- **Explore:** [PortSwigger Academy: Template injection](https://portswigger.net/web-security/server-side-template-injection) — Tutorial and labs · Distinguish template source from template data. Read the explanation, then try one relevant lab.
- **Explore:** [PortSwigger Academy: NoSQL injection](https://portswigger.net/web-security/nosql-injection) — Tutorial and labs · Compare operator injection with syntax injection. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP: OS command injection defense](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) — Practical guide · Compare avoiding the shell, argument boundaries, and validation.
- **Explore:** [OWASP: Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — Practical guide · Compare syntactic and semantic rules, canonicalization, and bounds.

### Further reading and reference

- **Reference:** [OWASP: SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) — Study bound parameters, safe dynamic structure, and least privilege; verify actual use of ORM and query APIs. <a class="resource-details" href="/start-here/resource-catalog/#pse-sql-injection" aria-label="Resource details for OWASP: SQL Injection Prevention Cheat Sheet">Resource details</a>
- **Reference:** [OWASP: Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html) — Study interpretation boundaries and context-specific defenses across interpreters; escaping is not universally portable. <a class="resource-details" href="/start-here/resource-catalog/#pse-injection-prevention" aria-label="Resource details for OWASP: Injection Prevention Cheat Sheet">Resource details</a>
- **Reference:** [Computerphile: Hacking Websites with SQL Injection](https://www.youtube.com/watch?v=_jKylhJtPmI) — A historical educational demonstration of instruction/data confusion; use only an authorized local lab and current prevention guidance. <a class="resource-details" href="/start-here/resource-catalog/#pse-injection-video" aria-label="Resource details for Computerphile: Hacking Websites with SQL Injection">Resource details</a>

## Practice

- Replace concatenated SQL in a local demo with bound values and a fixed mapping for permitted sort columns.
- Review a file-conversion wrapper and replace shell-string construction with a structured argument API.
- Test that quotes, delimiters, and unusual input remain data across storage and later processing without changing the intended command.

## Readiness check

Demonstrate command/data separation across the full input flow and explain why validation or an ORM alone is insufficient.

## Related topics

[Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/) · [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) · [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

