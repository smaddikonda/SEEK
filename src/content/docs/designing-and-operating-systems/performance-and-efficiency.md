---
title: "Performance and efficiency"
description: "Measure useful performance, locate bottlenecks, and defend efficiency tradeoffs."
sidebar:
  order: 3
---

Performance work begins with a defined user outcome, a representative workload, and evidence. This track covers **17 topics** for explaining where time and resources go, testing changes, and balancing useful performance against cost.

Each topic includes a definition, concept checklist, learning links, three practice scenarios, and a readiness check. Measure correctness, errors, and recovery alongside latency and throughput.

## Topic pages

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/) | Operation boundaries; service time versus waiting and end-to-end response time | Apply | Core |
| [Percentiles](/designing-and-operating-systems/performance-and-efficiency/percentiles/) | Percentiles versus means, medians, maxima, and tail averages | Apply | Core |
| [Tail amplification](/designing-and-operating-systems/performance-and-efficiency/tail-amplification/) | Serial versus parallel composition; slowest required branch | Defend | Core |
| [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) | Utilization, saturation, errors, measurement intervals, and denominators | Apply | Core |
| [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/) | Arrival/service rates, work in system, waiting time, and service time | Apply | Core |
| [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) | Symptom, boundary, workload, baseline, and falsifiable hypotheses | Implement | Core |
| [Load and stress testing](/designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing/) | Load/stress/soak/spike and reduced-capacity scenarios | Implement | Core |
| [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/) | Micro versus end-to-end scope; baseline, correctness, and workload representativeness | Implement | Core |
| [Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/) | CPU, wall/off-CPU, allocation, heap, lock, and I/O evidence | Implement | Core |
| [Batching](/designing-and-operating-systems/performance-and-efficiency/batching/) | Fixed versus per-item cost; count/byte/time thresholds | Defend | Core |
| [Caching](/designing-and-operating-systems/performance-and-efficiency/caching/) | Reuse/locality, hit/miss cost, effective capacity, and eviction | Defend | Core |
| [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/) | In-flight work versus arrival rate and queue length | Defend | Core |
| [Connection pools](/designing-and-operating-systems/performance-and-efficiency/connection-pools/) | Reuse, acquisition waits, active/idle/pending counts, and ownership | Implement | Core |
| [Memory efficiency](/designing-and-operating-systems/performance-and-efficiency/memory-efficiency/) | Heap/RSS/live set/allocation/native memory and container limits | Implement | Core |
| [Storage efficiency](/designing-and-operating-systems/performance-and-efficiency/storage-efficiency/) | Logical versus physical bytes; indexes, replicas, versions, metadata, and backups | Apply | Core |
| [Cost attribution](/designing-and-operating-systems/performance-and-efficiency/cost-attribution/) | Direct/shared/unallocated costs, ownership, tags, and allocation rules | Apply | Core |
| [Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/) | Service constraints, useful throughput, latency tails, and resource demand | Defend | Core |

Core means a foundation for this track. Apply the depth to a representative service; specialist kernel tooling and every language's profiler are optional. The [topic format](/start-here/topic-format/) explains depth and priority.

## Suggested routes

- **Define the measurement:** [Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/) → [Percentiles](/designing-and-operating-systems/performance-and-efficiency/percentiles/) → [Tail amplification](/designing-and-operating-systems/performance-and-efficiency/tail-amplification/). State operation boundaries, useful success, observation population, and missing work.
- **Explain pressure and waiting:** [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) → [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/) → [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/). Check the limiting resource rather than guessing from average CPU.
- **Produce credible evidence:** [Load and stress testing](/designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing/) → [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/) → [Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/). Validate the load model, generator, runtime effects, overhead, and correctness.
- **Change the operating point:** [Batching](/designing-and-operating-systems/performance-and-efficiency/batching/) → [Caching](/designing-and-operating-systems/performance-and-efficiency/caching/) → [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/) → [Connection pools](/designing-and-operating-systems/performance-and-efficiency/connection-pools/). Include cold starts, partial success, resource bounds, and downstream protection.
- **Optimize useful resource use:** [Memory efficiency](/designing-and-operating-systems/performance-and-efficiency/memory-efficiency/) → [Storage efficiency](/designing-and-operating-systems/performance-and-efficiency/storage-efficiency/) → [Cost attribution](/designing-and-operating-systems/performance-and-efficiency/cost-attribution/) → [Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/). Preserve service, security, and recovery requirements.

These are study routes, not enforced prerequisites. Return to runtime, networking, and database fundamentals where a measurement needs deeper interpretation.

## Practice approach

Keep a workload description, baseline distribution, resource inventory, bottleneck hypothesis, profile or trace, before/after result, and cost model. Include units, versions, environment, representative input, error rates, variability, and the tested correctness contract.

Use local or disposable environments for load, stress, fault, and memory experiments. Change one justified variable, verify the expected mechanism, and stop when the improvement meets the actual objective. Recheck cold behavior, skew, and reduced capacity before generalizing from a healthy average.

## Learning resources

Sources include original systems-performance guidance, Google SRE, OpenJDK, Prometheus, Grafana k6, and official runtime/storage documentation. ByteByteGo provides a latency-scale refresher, and a Brendan Gregg USENIX tutorial illustrates systematic analysis. Historic tool details and numerical examples need environment-specific verification. Scope and study time are in the [resource catalog](/start-here/resource-catalog/).

## Books for deeper study

Choose a general performance book first, then a runtime or mathematical treatment for your work. These are commercial books; author sites provide supporting material and previews rather than guaranteed free full editions.

| Book | Where it helps in this track | Suggested starting point |
|---|---|---|
| [Systems Performance, 2nd Edition — Brendan Gregg](https://www.brendangregg.com/systems-performance-2nd-edition-book.html) | Workload characterization, utilization, saturation, CPU, memory, storage, and network analysis | Methodologies, then the resource chapter matching your bottleneck |
| [BPF Performance Tools — Brendan Gregg](https://www.brendangregg.com/bpf-performance-tools-book.html) | Production profiling, tracing, and investigating otherwise hidden waits | Tools for one measured question; Linux and kernel background is helpful |
| [Performance Modeling and Design of Computer Systems — Mor Harchol-Balter](https://www.cs.cmu.edu/~harchol/PerformanceModeling/book.html) | Queueing, scheduling, variability, and capacity reasoning | Little’s Law and introductory queueing before advanced probability |
| [Java Performance, 2nd Edition — Scott Oaks](https://www.oreilly.com/library/view/java-performance-2nd/9781492056102/) | Benchmarking, JVM behavior, memory, garbage collection, and profiling | Measurement principles, then the collector and runtime sections relevant to your JDK |

## Overarching courses and resources

- **Practical method:** [Brendan Gregg: Performance Analysis Methodology](https://www.brendangregg.com/methodology.html) — Start with problem statement, workload characterization, and USE; consult tools after forming a hypothesis.
- **Video tutorial:** [USENIX LISA19: Linux Systems Performance](https://www.youtube.com/watch?v=fhBHvsi0Ql0) — A broad tour of analysis, observability, benchmarking, profiling, and tuning; watch the sections relevant to your resource inventory.
- **Open book:** [Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/) — Select monitoring, overload, and cascading-failure chapters to connect performance with useful service behavior.
- **Hands-on load-testing guide:** [Grafana k6: Testing guides](https://grafana.com/docs/k6/latest/testing-guides/) — Work from a representative baseline through stress, soak, and spike tests, with correctness and recovery checks.
- **Executable benchmark examples:** [OpenJDK JMH samples](https://github.com/openjdk/jmh/tree/master/jmh-samples/src/main/java/org/openjdk/jmh/samples) — Practice dead-code, warm-up, and fork pitfalls rather than trusting a simple timer.
- **Cost framework:** [FinOps Framework](https://www.finops.org/framework/) — Use allocation, unit economics, and usage optimization to connect technical work to useful outcomes and cost.

## Track readiness

- [ ] Define useful throughput and end-to-end latency for a particular workload.
- [ ] Interpret fleet percentiles without averaging unrelated quantiles or hiding timeouts.
- [ ] Explain fan-out, variability, utilization, saturation, and queue growth with explicit assumptions.
- [ ] Find a bottleneck using appropriate resource, profile, trace, and waiting evidence.
- [ ] Design a representative load test and a reproducible benchmark that does not measure the generator or compiler artifact.
- [ ] Validate batching, caching, pool, and concurrency changes under ordinary and failure conditions.
- [ ] Reduce memory or storage costs without moving the problem into CPU, tail latency, integrity, or restore time.
- [ ] Attribute cost to useful work and defend a tradeoff within reliability and security constraints.

## Connected tracks

[Runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/), [Networking](/technical-foundations/networking-and-web-foundations/), and [Databases](/technical-foundations/databases-and-storage/) explain underlying mechanisms. [System design](/designing-and-operating-systems/high-level-system-design/) sets architecture constraints; [Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/) covers objectives, admission, capacity, and recovery. [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/) defines controls that efficiency changes must preserve.

