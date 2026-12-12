---
title: "Latency and throughput"
description: "A field guide to Latency and throughput."
sidebar:
  order: 1
---

## Definition

Latency is the elapsed time for a defined operation; throughput is the rate at which operations complete. Both need an explicit boundary and workload. An HTTP acceptance response, durable job completion, and user-visible rendering are different operations with different timings.

Greater concurrency can raise throughput until a resource saturates, after which queueing may increase latency without useful additional completions. Offered load, accepted load, successful throughput, and goodput should be reported separately. A faster average under a lighter workload is not evidence of a general improvement. Measurements must include errors, timeouts, payloads, and the demand model.

## Why it matters

Performance targets are meaningful only when they describe useful work under a specified load.

## What to know

- [ ] Operation boundaries; service time versus waiting and end-to-end response time
- [ ] Offered/accepted/completed load, successful throughput, and goodput
- [ ] Concurrency, parallelism, workload mix, payloads, and arrival patterns
- [ ] Latency distributions, errors, timeouts, and saturation behavior
- [ ] Units, measurement location, capacity curves, and reproducible comparisons

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Request lifecycles; basic rates and elapsed time.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Gil Tene: How NOT to Measure Latency](https://www.youtube.com/watch?v=lJ8ydIuPFeU) — Use the measurement and coordinated-omission examples; a conference talk rather than a short primer.
- **Video:** [Jon Moore: Stop Rate Limiting! Capacity Management Done Right](https://www.youtube.com/watch?v=m64SWl9bfvk) — Focus on Little’s Law, concurrency, and isolating callers; evaluate the proposed policy against your workload.

- **Book chapter:** [Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Read the four golden signals and percentile discussion.
- **Focused tutorial:** [Prometheus: Histograms and summaries](https://prometheus.io/docs/practices/histograms/) — Compare quantile aggregation, bucket choice, and estimation error.
- **Open-source guide:** [HdrHistogram](https://github.com/HdrHistogram/HdrHistogram) — Read percentile recording, interval histograms, and coordinated-omission correction.
- **Short tutorial:** [Grafana k6: Open and closed models](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) — Compare arrival-rate load with response-paced virtual users.
- **Book chapter:** [Google SRE: Handling Overload](https://sre.google/sre-book/handling-overload/) — Focus on bounded queues, load shedding, and useful work.

- **Primary:** [Google SRE Workbook: Managing Load](https://sre.google/workbook/managing-load/) — Study capacity, load behavior, and resource protection; validate the operating point with representative workloads. <a class="resource-details" href="/start-here/resource-catalog/#hro-load-management" aria-label="Resource details for Google SRE Workbook: Managing Load">Resource details</a>
- **Complementary:** [ByteByteGo: Latency Numbers Programmer Should Know](https://www.youtube.com/watch?v=FqR5vESuKe0) — A visual introduction to latency scales; historical example numbers are orders of magnitude, not universal current measurements. <a class="resource-details" href="/start-here/resource-catalog/#pse-latency-video" aria-label="Resource details for ByteByteGo: Latency Numbers Programmer Should Know">Resource details</a>

## Practice

- Measure one API from client and server and explain why timings differ, including queue and connection setup.
- Increase offered load while reporting successful completions, errors, latency percentiles, and in-flight work.
- Compare fast acceptance with slow asynchronous completion and define a useful end-to-end performance target.

## Readiness check

Explain a load-versus-latency curve using actual work boundaries, errors, and the resource that limits useful throughput.

## Related topics

[Percentiles](/designing-and-operating-systems/performance-and-efficiency/percentiles/) · [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) · [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

