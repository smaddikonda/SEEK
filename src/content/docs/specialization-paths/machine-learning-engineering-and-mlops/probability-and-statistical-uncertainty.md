---
title: "Probability, sampling, and statistical uncertainty"
description: "Evidence from finite, noisy samples does not guarantee future performance."
sidebar:
  order: 2
---

## What it is

Use probability distributions to represent variability and conditional probability to reason about evidence. Sampling determines what population a statistic represents. Estimates vary across samples, so report intervals or resampling uncertainty and inspect slices. Correlation, selection effects and repeated comparisons can produce misleading conclusions; causal claims require stronger design.

## Why it matters

Evidence from finite, noisy samples does not guarantee future performance.

## What to know

- [ ] Random variables, distributions, expectation and variance
- [ ] Conditional probability and base rates
- [ ] Sampling bias, independence and effective sample size
- [ ] Confidence intervals, bootstrap and uncertainty of metric differences
- [ ] Correlation, confounding and multiple comparisons

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic arithmetic and descriptive statistics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Seeing Theory: Basic probability](https://seeing-theory.brown.edu/basic-probability/index.html) — Explore distributions and random events.
- **Read · article or guide:** [Seeing Theory: Frequentist inference](https://seeing-theory.brown.edu/frequentist-inference/index.html) — Visualize confidence intervals and sampling.
- **Read · article or guide:** [OpenStax: Introductory statistics 2e](https://openstax.org/books/introductory-statistics-2e/pages/8-introduction) — Read the confidence interval chapter.
- **Read · article or guide:** [SciPy: Bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html) — Inspect resampling confidence intervals.
- **Read · article or guide:** [scikit-learn: Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) — Select classification or regression metrics.
- **Read · article or guide:** [scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) — Focus on group and time splits.
- **Watch · YouTube:** [StatQuest: Sampling from a distribution](https://www.youtube.com/watch?v=XLCWeSVzHUU) — Understand sampling variation.
- **Watch · YouTube:** [StatQuest: Confidence intervals](https://www.youtube.com/watch?v=TqOeMYtOc1w) — Interpret uncertainty.

## Practice

- Estimate a classifier error rate and uncertainty from small and large samples.
- Compare two model scores across repeated independent splits.
- Describe why a metric rise among users who opt in need not imply a causal improvement.

## Readiness check

Interpret a point estimate and interval, name its sampling assumptions and explain when a claimed improvement is inconclusive.

## Related topics

- [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/)
- [Model rollouts, shadow testing, and online experiments](/specialization-paths/machine-learning-engineering-and-mlops/model-rollouts-and-experiments/)
- [SLIs, SLOs, and SLAs](/designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
