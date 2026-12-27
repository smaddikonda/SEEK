---
title: "Responsible ML, fairness, privacy, and governance"
description: "Models can distribute errors or sensitive inferences unevenly even when aggregate accuracy is high."
sidebar:
  order: 21
---

## What it is

Responsible ML identifies harms, affected stakeholders, data provenance, intended and out-of-scope uses, and meaningful evaluation slices. Fairness definitions can conflict; choose context-specific goals rather than assuming a universal metric. Document data/feature minimization, access controls, human oversight, appeal or fallback, monitoring and accountable approvals. Model cards summarize evidence and limitations.

## Why it matters

Models can distribute errors or sensitive inferences unevenly even when aggregate accuracy is high.

## What to know

- [ ] Representativeness, proxy features and disparate error rates
- [ ] Fairness metrics and incompatible objectives
- [ ] Model cards, dataset documentation and intended scope
- [ ] Data minimization, consent context, retention and privacy risks
- [ ] Human review, feedback, appeals and accountable release decisions

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Evaluation, privacy and threat modeling.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google MLCC: Fairness](https://developers.google.com/machine-learning/crash-course/fairness) — Study bias sources and fairness goals.
- **Read · article or guide:** [Fairlearn: Assessment](https://fairlearn.org/main/user_guide/assessment/index.html) — Compare disaggregated metrics.
- **Read · article or guide:** [Model cards for model reporting](https://arxiv.org/abs/1810.03993) — Review scope, evaluation and limitations.
- **Read · article or guide:** [Datasheets for datasets](https://arxiv.org/abs/1803.09010) — Select motivation, composition and collection sections.
- **Read · article or guide:** [NIST: AI risk management framework](https://www.nist.gov/itl/ai-risk-management-framework) — Use govern, map, measure and manage.
- **Read · article or guide:** [Google: ML ethics and safety](https://developers.google.com/machine-learning/managing-ml-projects/ethics) — Review responsible deployment.
- **Watch · YouTube:** [TensorFlow: Fair and responsible AI](https://www.youtube.com/watch?v=wqXVIkdy52E) — Select toolkit principles and fairness.
- **Watch · YouTube:** [Google Research: Designing for responsibility](https://www.youtube.com/watch?v=1o01nDJYsKk) — Review responsible design.

## Practice

- Compare false-negative rates across synthetic groups and explain trade-offs.
- Write a model card with intended use, exclusions and validation limits.
- Review a proposed feature for unnecessary personal data or proxy effects.

## Readiness check

Defend a context-specific responsible release decision with measured limitations and a clear owner.

## Related topics

- [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/)
- [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/)
- [Guardrails and output safety](/specialization-paths/ai-application-and-agent-engineering/guardrails-and-output-safety/)
- [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
