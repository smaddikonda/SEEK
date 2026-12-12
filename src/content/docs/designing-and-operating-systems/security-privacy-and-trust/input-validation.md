---
title: "Input validation"
description: "A field guide to Input validation."
sidebar:
  order: 10
---

## Definition

Input validation checks whether data is structurally and semantically acceptable at a boundary. Types, ranges, lengths, formats, relationships, and resource limits are part of the contract. Validation must occur on the server or trusted processor even when a client performs friendly preliminary checks.

Parsing and canonicalization can change interpretation, so validate the representation actually used and avoid inconsistent decoding across layers. Syntactically valid data can still violate a business invariant or consume excessive resources. Validation complements authorization, parameterized queries, safe output encoding, and transactional checks; it does not replace them. Reject or handle invalid input with controlled errors and bounded work.

## Why it matters

Well-defined boundaries prevent malformed, ambiguous, or expensive data from becoming unsafe internal assumptions.

## What to know

- [ ] Syntactic versus semantic rules; schemas, types, sizes, and bounds
- [ ] Canonicalization, Unicode, decoding, paths, and parser disagreement
- [ ] Server-side validation, allowlists, unknown fields, and compatibility
- [ ] Business invariants, resource exhaustion, file/content checks, and streaming limits
- [ ] Safe errors, fuzz/property tests, authorization, and context-specific encoding

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** APIs; serialization; business invariants.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [OWASP: Top Ten Proactive Controls](https://www.youtube.com/watch?v=9nKn-8cKJFw) — Video · Select validation and safe query/output sections; historical talk, paired with current cheat sheets.
- [Jim Manico: XSS defense, past, present and future](https://www.youtube.com/watch?v=UnSJ89zGkEs) — Video · Select contextual encoding and validation examples; use current framework and browser guidance.

### Read and practice

- **Start here:** [JSON Schema: Objects](https://json-schema.org/understanding-json-schema/reference/object) — Worked tutorial · Select properties, required fields, additional properties, and unevaluated fields.
- **Explore:** [JSON Schema: Strings](https://json-schema.org/understanding-json-schema/reference/string) — Worked tutorial · Test length, patterns, formats, and validation limitations.
- **Explore:** [JSON Schema: Numeric types](https://json-schema.org/understanding-json-schema/reference/numeric) — Worked tutorial · Express bounds and distinguish numeric representations.
- **Explore:** [PortSwigger Academy: Business logic vulnerabilities](https://portswigger.net/web-security/logic-flaws) — Tutorial and labs · Trace trusted workflow assumptions and invalid state transitions. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP: File uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) — Practical guide · Follow content, size, naming, storage, and authorization checks.
- **Explore:** [PortSwigger Academy: Path traversal](https://portswigger.net/web-security/file-path-traversal) — Tutorial and labs · Trace path normalization and directory escape. Read the explanation, then try one relevant lab.
- **Explore:** [JSON Schema: Structuring a complex schema](https://json-schema.org/understanding-json-schema/structuring) — Tutorial · Define reusable schemas and understand identity and references.

### Further reading and reference

- **Reference:** [OWASP: Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — Study syntactic/semantic rules, canonicalization, and bounds; validation complements authorization and context-specific safe APIs. <a class="resource-details" href="/start-here/resource-catalog/#pse-validation" aria-label="Resource details for OWASP: Input Validation Cheat Sheet">Resource details</a>

## Practice

- Validate a file-processing request with byte limits, allowed content types, semantic checks, and bounded parsing.
- Test boundary values, Unicode/encoding variations, unexpected fields, and oversized collections in a local service.
- Separate validation, permission checks, and atomic inventory constraints so passing one cannot bypass the others.

## Readiness check

Define and test input rules on the representation and resource boundary that the trusted implementation actually uses.

## Related topics

[Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) · [Server-side request forgery (SSRF)](/designing-and-operating-systems/security-privacy-and-trust/ssrf/) · [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

