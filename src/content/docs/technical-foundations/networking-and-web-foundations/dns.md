---
title: "DNS"
description: "Name resolution is a separate dependency with its own latency, caching, and failure modes. It affects migrations, regional routing, and incident diagnosis."
sidebar:
  order: 1
---

## What it is

DNS is the distributed naming system that maps names to records, including IP addresses. A client usually asks a recursive resolver, which consults caches and, when necessary, the hierarchy of root, top-level-domain, and authoritative servers. The authoritative server owns the answer for a zone; the resolver performs lookups on the client's behalf.

Records have time-to-live values that influence caching. Updating an authoritative record does not instantly replace cached answers everywhere. Negative answers can be cached too. DNS resolution precedes many connections, but a successful lookup does not prove that the destination is reachable or that its certificate is valid.

## Why it matters

Name resolution is a separate dependency with its own latency, caching, and failure modes. It affects migrations, regional routing, and incident diagnosis.

## What to know

- [ ] Recursive versus authoritative DNS; delegation, zones, and resolvers
- [ ] A, AAAA, CNAME, MX, TXT, NS, and SOA records; alias constraints
- [ ] TTL, positive and negative caching; planned migrations
- [ ] NXDOMAIN versus SERVFAIL; UDP, TCP, and encrypted resolver transports
- [ ] DNS routing versus application health; split-horizon DNS and stale answers

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic IP addresses and client/server communication.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [ByteByteGo: Everything You Need to Know About DNS](https://www.youtube.com/watch?v=27r4Bzuj5NQ) — Follow recursive resolution and DNS hierarchy.
- **YouTube video:** [ByteByteGo: How does a browser load a URL?](https://www.youtube.com/watch?v=AlkDbnbv7dk) — Watch the DNS, transport, TLS, and HTTP sequence before tracing it in DevTools.
- **Illustrated explainer:** [Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) — Follow recursive resolution and distinguish authoritative servers from resolvers.
- **Focused explainers:** [Cloudflare: DNS records](https://www.cloudflare.com/learning/dns/dns-records/) — Read A, AAAA, CNAME, MX, TXT, NS, and SOA record examples.
- **Hands-on tutorial:** [Julia Evans: DNS in a weekend](https://implement-dns.wizardzines.com/) — Build a small resolver to make DNS packets, delegation, and recursion concrete; basic Python helps.
- **Short explainer:** [Cloudflare: DNS cache poisoning](https://www.cloudflare.com/learning/dns/dns-cache-poisoning/) — Understand caching trust boundaries and forged DNS answers.
- **Open book section:** [Everything curl: Timeouts](https://everything.curl.dev/usingcurl/timeouts.html) — Compare connect timeout, total time, low-speed limits, and retry behavior with local commands.
- **Illustrated guide:** [MDN: How browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) — Follow navigation, DNS lookup, connection setup, response, parsing, and rendering.

For precise details after the introductions:

- **Optional reference:** [Cloudflare DNS documentation](https://developers.cloudflare.com/dns/) — DNS concepts and record management. <a class="resource-details" href="/start-here/resource-catalog/#net-dns-doc" aria-label="Resource details for Cloudflare DNS documentation">Resource details</a>

## Practice

- Use dig or an equivalent tool to inspect A, AAAA, CNAME, and NS records for a domain you control. Identify which answers are cached and which server is authoritative.
- Plan an IP migration with a 24-hour existing TTL. Specify when to lower it, how long to retain the old endpoint, and how to observe remaining traffic.
- Diagnose three cases: NXDOMAIN, resolver timeout, and a valid DNS answer followed by a refused connection. State the next evidence to collect for each.

## Readiness check

Explain a stale-answer incident and propose a migration plan that accounts for existing caches and rollback.

## Related topics

- [Network diagnostics and troubleshooting tools](/technical-foundations/networking-and-web-foundations/network-diagnostics/)
- [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/)
- [CDNs](/technical-foundations/networking-and-web-foundations/cdns/)
- [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
