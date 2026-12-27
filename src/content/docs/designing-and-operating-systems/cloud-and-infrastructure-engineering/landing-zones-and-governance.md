---
title: "Cloud landing zones, resource hierarchy, and governance"
description: "Design a multi-team cloud foundation with isolation, consistent controls, and delegated ownership."
sidebar:
  order: 12
---

## What it is

A landing zone is a governed environment for safely onboarding workloads. Cloud organizations, accounts, projects, subscriptions, or folders provide different administrative and resource boundaries. Guardrails establish allowed configurations and permission ceilings; teams retain responsibility for the workload.

Centralized identity, logging, networking, security, and cost allocation should support rather than replace accountable application ownership. Keep production, nonproduction, sensitive data, and administrative privileges appropriately separated.

## Why it matters

Design a multi-team cloud foundation with isolation, consistent controls, and delegated ownership.

## What to know

- [ ] Organizations, accounts/projects/subscriptions, folders, and ownership
- [ ] Workload isolation and environment separation
- [ ] Central identity, audit, networking, and security baselines
- [ ] Policy guardrails versus permission grants; exceptions and enforcement
- [ ] Self-service provisioning, landing-zone lifecycle, and delegated support

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Cloud IAM and infrastructure as code.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Microsoft: What is an Azure landing zone?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/) — Understand platform and application landing zones.
- **Watch · YouTube:** [Microsoft: Prepare cloud environments using Azure landing zones](https://www.youtube.com/watch?v=Tq-CzbevIIE) — Follow environment hierarchy, guardrails, and platform ownership.
- **Watch · YouTube:** [Cloud Landing Zones: Architecture, Guardrails and Best Practices](https://www.youtube.com/watch?v=ff9oZtnRKrA) — Compare governance and standardized environment design.
- **Read · guide:** [Microsoft: Azure landing zone design principles](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-principles) — Focus on governance, subscription organization and ownership.
- **Read · guide:** [Google Cloud: Decide a resource hierarchy for your landing zone](https://docs.cloud.google.com/architecture/landing-zones/decide-resource-hierarchy) — Compare folders/projects and business boundaries.
- **Read · guide:** [AWS: What is AWS Organizations?](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html) — Trace management account, member accounts, and organizational units.
- **Read · guide:** [AWS: Service control policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) — Distinguish guardrail permission ceilings from grants.
- **Read · guide:** [Google Cloud: About resource hierarchy](https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy) — Trace resources, inheritance, and management scope.

## Practice

- Design a resource hierarchy for three teams, separating production from experimentation and central audit from workload administration.
- Write a sample guardrail policy in plain language and an exception process with owner, duration, and evidence.

## Readiness check

Explain how a new team obtains a governed environment without receiving organization-wide authority.

## Related topics

- [Cloud security posture and preventive guardrails](/designing-and-operating-systems/security-privacy-and-trust/cloud-security-posture-and-guardrails/)
- [Cloud IAM and workload identity](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-identity-and-access/)
- [Infrastructure provisioning, state, and drift](/designing-and-operating-systems/cloud-and-infrastructure-engineering/infrastructure-as-code/)
- [Resource quotas, tagging, inventory, and configuration](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-resource-operations/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
