---
title: "Percentiles"
description: "A field guide to Percentiles."
sidebar:
  order: 2
---

## Definition

A latency percentile describes a threshold below which a specified fraction of observed durations falls. A p99 is not the mean of the slowest one percent, and a percentile is meaningful only with its observation population, interval, and sample size.

Fleet percentiles generally cannot be computed by averaging instance percentiles. Histograms can aggregate counts when their representation and boundaries are compatible; summaries often expose quantiles with different aggregation limits. Client timeouts, dropped requests, sampling, and coordinated omission can hide the worst experience. Keep failures and excluded observations visible when comparing distributions.

## Why it matters

Poor aggregation can make an apparently healthy dashboard conceal a severe user-facing tail.

## What to know

- [ ] Percentiles versus means, medians, maxima, and tail averages
- [ ] Population, interval, sample count, low traffic, and uncertainty
- [ ] Histograms, bucket resolution, summaries, and fleet aggregation
- [ ] Timeout censoring, sampling, coordinated omission, and missing work
- [ ] Comparing distributions across cohorts, payloads, regions, and releases

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic statistics; metrics.

## Learn

- **Primary:** [Prometheus: Histograms and summaries](https://prometheus.io/docs/practices/histograms/) — Study distribution representation, aggregation, and quantile limits; account for classic/native histogram differences. <a class="resource-details" href="/start-here/resource-catalog/#hro-prom-histograms" aria-label="Resource details for Prometheus: Histograms and summaries">Resource details</a>
- **Complementary:** [HdrHistogram: High Dynamic Range Histogram](https://github.com/HdrHistogram/HdrHistogram) — Study latency recording, distribution precision, and coordinated-omission discussion; measurement design still determines what is observed. <a class="resource-details" href="/start-here/resource-catalog/#pse-hdr" aria-label="Resource details for HdrHistogram: High Dynamic Range Histogram">Resource details</a>

## Practice

- Construct two instance latency datasets and compare the true pooled p99 with the average of their p99 values.
- Choose histogram boundaries for a latency objective and explain what precision is lost near the threshold.
- Measure a test with timeouts and show how excluding timed-out work changes the reported tail.

## Readiness check

Compute or estimate a service percentile from suitable raw observations or aggregates and state its uncertainty and blind spots.

## Related topics

[Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/) · [Tail amplification](/designing-and-operating-systems/performance-and-efficiency/tail-amplification/) · [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._
