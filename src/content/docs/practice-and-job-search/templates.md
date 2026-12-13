---
title: Practice worksheets and templates
description: Copyable worksheets with worked examples for preparation, interview review, professional presence, and job-search decisions.
sidebar:
  order: 3
---

Copy these worksheets into your own notes to organize preparation, capture evidence, and review progress. Use them alongside the learning tracks whenever you need a structured starting point. This is a supporting resource collection: choose a worksheet when it helps, rather than treating the page as a course to complete.

For help generating questions, reviewing an artifact, or planning a practice session, use the [copyable AI prompts](/resources/ai-prompts/). Save verified outcomes in the worksheets below.

## How to use these worksheets

1. Choose a worksheet below and read its linked topic for the underlying method.
2. Look at the completed example, then copy the blank version into your preferred notes, document, or spreadsheet. The code blocks have a copy button.
3. Replace the prompts with your own evidence. Add dates, preserve uncertainty, and revisit the record when something changes.

**Every completed example on this page is fictional and illustrative.** Its names, results, scores, and compensation figures are practice data, not claims about a real person or employer. Keep personal contacts, confidential work, and offer details in private records; sanitize anything you share with a reviewer.

| Worksheet | Use it when you need to… |
|---|---|
| [Story bank entry](#story-bank-entry) | Capture a real experience for behavioral questions |
| [Project deep dive](#project-deep-dive) | Explain architecture, decisions, ownership, and results |
| [Error log](#error-log) | Diagnose a repeated practice failure and check the repair |
| [Weekly study plan](#weekly-study-plan) | Budget preparation around concrete gaps and available time |
| [Mock interview feedback](#mock-interview-feedback) | Record observations, hints, and a focused improvement |
| [Readiness review](#readiness-review) | Decide whether to proceed, repair, or gather more evidence |
| [Application tracker](#application-tracker) | Maintain next actions across active opportunities |
| [Company and role research brief](#company-and-role-research-brief) | Test an opportunity against your priorities |
| [Offer comparison](#offer-comparison) | Compare written terms and realistic scenarios |
| [Professional presence audit](#professional-presence-audit) | Review LinkedIn, GitHub, website, SEO, and blog discoverability |

## Story bank entry

**When to use:** After meaningful work or before a behavioral mock. Build enough varied stories to cover the competencies you expect; one story can support several questions. Include disagreement, ambiguity, failure, influence, and learning, rather than collecting only successes.

**Method:** [Behavioral mocks](/practice-and-job-search/interview-practice-and-calibration/behavioral-mocks/) and [Career narrative](/technical-leadership/project-deep-dives-and-articulation/career-narrative/).

**Completed example**

```text
Title: Simplifying a notification rollout
Context / stakes: Two teams disagreed about deploying a new delivery path.
My responsibility: Own the rollout design; another engineer owned the worker.
Alternative: Switch all tenants immediately to shorten the migration.
Decision / actions: Proposed a tenant canary and added a rollback checklist.
Outcome / evidence: The canary exposed duplicate sends before wider release.
Limits: Team effort; no claim that the rollout alone improved all delivery metrics.
Learning: Include replay cases in pre-release tests, not only live canaries.
Competencies: Judgment, collaboration, ownership, learning from mistakes.
```

**Copy and fill in**

```text
Title / date:
Context and stakes:
Your responsibility:
Others' contributions:
Alternatives considered:
Decision and why:
Your actions:
Outcome and supporting evidence:
What the evidence does not establish:
Mistake or learning; what you would change:
Competencies / questions this story can address:
Shareable details / details to omit:
```

## Project deep dive

**When to use:** Before a project discussion or when turning recent work into an interview explanation. Prepare several levels of detail from the same facts.

**Method:** [Project deep-dive rehearsals](/practice-and-job-search/interview-practice-and-calibration/project-deep-dives/) and [Architecture walkthroughs](/technical-leadership/project-deep-dives-and-articulation/architecture-walkthroughs/).

**Completed example**

```text
Project / context: A notification service needed recoverable asynchronous delivery.
30-second explanation: API accepts work; a queue feeds workers; status is persisted.
My decision: Use a durable queue instead of a synchronous provider call.
Rejected alternative / why: Direct calls coupled user latency to provider outages.
Failure path: Retry transient failures; deduplicate by delivery key; inspect exhausted work.
Evidence / limits: A staging replay recovered queued work; no production-scale claim.
Mistake / next change: Make replay testing part of every release.
At 10x load: Revisit provider quotas, queue age, and worker concurrency.
```

**Copy and fill in**

```text
Project / business context:
Users, constraints, and success criteria:
30-second explanation:
Five-minute walkthrough / diagram link:
Deep-dive path for an extended discussion:
What you personally decided and implemented:
Others' contributions:
Strongest rejected alternative and why:
Data flow, ownership, and failure recovery:
Rollout / rollback:
Evidence of success and measurement limits:
Biggest mistake and what changed afterward:
What breaks at 10x load:
Confidential details to remove:
```

## Error log

**When to use:** After a missed problem, confusing explanation, or weak mock. Record an observable failure before guessing its cause.

**Method:** [Error logs and targeted repair](/practice-and-job-search/interview-practice-and-calibration/error-logs/) and [Spaced repetition and transfer](/practice-and-job-search/interview-practice-and-calibration/spaced-repetition/).

**Completed example**

```text
Attempt: Graph traversal; unseen prompt; no hints until minute 18.
Observed failure: Added nodes to visited after dequeue; a diamond graph duplicated work.
Category / likely cause: Implementation invariant; confused discovery with processing.
Repair: Trace enqueue-time marking on two small graphs, then implement from memory.
Delayed transfer: One week later, solve an unfamiliar dependency traversal.
Result: Correct without hints; explain why enqueue happens once per node.
Status: Improved on this transfer check; revisit if it recurs.
```

**Copy and fill in**

```text
Date / task / artifact link:
Conditions: unseen or familiar; duration; tools; hints:
Observed failure / smallest exposing example:
Category: concept / approach / implementation / language / validation / explanation / time:
Likely cause and evidence for it:
Targeted repair exercise:
Delayed transfer task / due date:
Result and assistance needed:
Status: open / improved / recurring:
Next action:
```

## Weekly study plan

**When to use:** Before a preparation week. Budget around the gaps that matter to your target role and leave room for review and recovery.

**Method:** [Study schedules](/start-here/roles-scope-and-strategy/study-schedules/) and [Preparation prioritization](/start-here/roles-scope-and-strategy/preparation-prioritization/).

**Completed example**

```text
Goal: Validate graph-traversal correctness and practice a complete design explanation.
Available time: 6 hours, including a 1-hour buffer.
Coding repair / transfer: 1.5 hours; two fresh graph tasks with edge-case tests.
Design: 1 hour; trace notification delivery and one provider failure.
Stories: 0.5 hours; revise ownership and evidence in one project story.
Mock + debrief: 1 hour; partner scores independently before discussion.
Delayed review: 1 hour; reattempt last week's error and explain its invariant.
End-of-week decision: Keep or replace next week's drills based on the evidence.
```

**Copy and fill in**

```text
Week / target role / upcoming constraints:
Available hours, including buffer:
Most important gaps and evidence for choosing them:
Coding / language work: hours; task; expected artifact:
Design / fundamentals / specialization: hours; task; expected artifact:
Leadership / project explanation: hours; task; expected artifact:
Mock and debrief: hours; partner; round:
Delayed retrieval / transfer: hours; task:
Buffer / rest:
End-of-week evidence and remaining gaps:
Next week's adjustment:
```

## Mock interview feedback

**When to use:** Immediately after a rehearsal. Candidate and reviewer should record their judgments independently before discussing them.

**Method:** [Feedback rubrics and calibration](/practice-and-job-search/interview-practice-and-calibration/feedback-rubrics/) and the [shared practice rubric](/practice-and-job-search/interview-practice-and-calibration/#shared-practice-rubric).

Use the track's practice anchors: **1** needs substantial help, **2** partial or inconsistent, **3** independent and adequate for the agreed task, **4** independent with supported adaptation. Mark **not observed** when appropriate. These are local practice anchors, not hiring cutoffs; keep observations and assistance beside each score.

**Completed example**

```text
Round: Coding; 45 minutes; unfamiliar graph problem; no AI.
Framing 3: Clarified directed edges and disconnected nodes.
Reasoning 3: Explained the invariant before implementation.
Execution 2: Needed a hint at minute 22 about repeated enqueues.
Validation 2: Tested a chain but omitted converging paths.
Collaboration 3: Explained how the hint changed the approach.
Candidate / reviewer difference: Candidate scored validation 3; reviewer showed the missing case.
Next intervention: Counterexample drill, then a fresh traversal next week.
```

**Copy and fill in**

```text
Date / candidate / reviewer / target scope:
Round, prompt novelty, duration, tools, and accommodations:
Artifact / consented recording link, if any:
Framing: score or not observed; evidence:
Reasoning and judgment: score or not observed; evidence:
Execution: score or not observed; evidence:
Validation and evidence: score or not observed; evidence:
Collaboration: score or not observed; evidence:
Hints: timestamp; content; effect:
Candidate / reviewer differences and resolution:
One strength to preserve:
One improvement; exercise; owner; follow-up date:
```

## Readiness review

**When to use:** Before scheduling a target loop or after a full-loop simulation. Review recent independent evidence across the expected rounds.

**Method:** [Readiness reviews](/practice-and-job-search/interview-practice-and-calibration/readiness-reviews/) and [Full-loop simulations](/practice-and-job-search/interview-practice-and-calibration/full-loop-simulations/).

**Completed example**

```text
Target: Backend role with coding, design, and behavioral rounds.
Coding: Two fresh prompts; one independent, one needed a graph hint.
Design: Complete request flow; retry and deduplication choices defended.
Behavioral: Clear ownership and failure reflection; reviewed by a second partner.
Missing evidence: A delayed graph transfer check without hints.
Decision: Repair and reassess; strong design does not erase the coding gap.
Next check: Fresh graph prompt next week; proceed if the invariant and tests hold.
```

**Copy and fill in**

```text
Review date / target role and scope:
Confirmed round types and conditions:
Recent evidence per round: date; prompt novelty; artifact; reviewer:
Assistance needed / independence demonstrated:
Recurring gaps and delayed transfer results:
Missing or contradictory evidence:
Logistics / tool-readiness concerns:
Decision: proceed / repair / gather another observation:
Reasoning and remaining uncertainty:
Observation that would change the decision:
Next action / owner / reassessment date:
```

## Application tracker

**When to use:** Throughout an active search. Store one record per opening, update it after every interaction, and review overdue next actions weekly.

**Method:** [Application tracking and search feedback](/practice-and-job-search/job-search-and-role-selection/application-tracking/) and [Recruiter conversations](/practice-and-job-search/job-search-and-role-selection/recruiter-conversations/).

**Completed example**

```text
Company / role: ExampleCo / Backend Engineer; official posting saved privately.
Source / résumé: Former teammate introduction; backend résumé version 2.
Scope / constraints: Own a service; remote arrangement still unconfirmed.
Stage / last interaction: Recruiter screen complete; yesterday.
Open question: Does remote mean anywhere in the country or approved states only?
Next action / owner / due: Candidate asks recruiter; tomorrow.
Decision checkpoint: Continue only after location and expected scope are confirmed.
```

**Copy and fill in**

```text
Company / team / role title / official URL / posting date:
Source / private contact reference:
Expected scope / level / location / work model:
Résumé and portfolio versions sent:
Stage: researching / applied / screen / interviews / offer / closed:
Last interaction and confirmed facts:
Open questions / process deadlines:
Next action / owner / due date:
Outcome: pending / rejected / withdrawn / accepted / declined / archived:
Reason or feedback, if known; distinguish inference:
```

## Company and role research brief

**When to use:** Before outreach, a recruiter conversation, or a hiring-manager interview. Treat company claims as hypotheses about the specific team until confirmed.

**Method:** [Target-company research](/practice-and-job-search/job-search-and-role-selection/target-company-research/), [Role fit](/practice-and-job-search/job-search-and-role-selection/role-fit/), and [Questions for hiring managers](/practice-and-job-search/job-search-and-role-selection/hiring-manager-questions/).

**Completed example**

```text
Opportunity: ExampleCo notifications team; backend opening.
Priorities: Service ownership, learning support, sustainable on-call.
Confirmed: Posting describes API and worker ownership; source saved with date.
Inferred: Provider integration reliability may be a major challenge.
Unknown: Rotation size, incident frequency, decision authority.
Relevant evidence: Queue rollout and replay-testing work in my case study.
Decision-changing question: What happened in the last incident, and what changed?
Next step: Validate the on-call picture with the manager and a teammate.
```

**Copy and fill in**

```text
Company / product / customer problem:
Specific team / role / level / date researched:
Must-haves / preferences / deal-breakers:
Primary sources and dates:
Confirmed facts:
Inferences and their supporting evidence:
Unknowns / conflicting accounts:
Typical-week hypothesis / first-six-month outcomes:
Your relevant evidence / gaps:
Team-health questions and who can answer them:
Decision-changing question:
Proceed / investigate / decline; reasoning; next action:
```

## Offer comparison

**When to use:** Once you have written terms or want to rehearse a decision using clearly labeled hypothetical offers. Compare matching time horizons and keep uncertain components separate.

**Method:** [Offer comparison](/practice-and-job-search/job-search-and-role-selection/offer-comparison/) and [Negotiation preparation](/practice-and-job-search/job-search-and-role-selection/negotiation-preparation/).

**Completed example — hypothetical figures, before tax**

```text
A: Base $150k; sign-on $15k once; target bonus $15k; scheduled equity $30k/year.
B: Base $160k; no sign-on; target bonus $10k; scheduled equity $20k/year.
Year-one components at assumed equity value: A $210k; B $190k.
Recurring components on the same assumptions: A $195k; B $190k.
At half the assumed equity value: recurring A $180k; B $180k.
Uncertainty: Bonuses may not pay at target; equity may change value or be illiquid.
Open terms: A sign-on repayment clause; both vesting schedules and benefit costs.
Fit / decision: B has clearer service ownership; resolve written terms before deciding.
```

**Copy and fill in**

```text
Comparison date / currency / time horizon / written sources:
For each offer:
  Base salary:
  Target bonus and conditions; guaranteed amount, if any:
  Sign-on / relocation: timing; repayment conditions:
  Equity: type; grant amount; vesting; valuation assumptions; liquidity:
  Benefits, employee costs, leave, location, and work model:
  Scope, manager, team-health evidence, and growth support:
  Deadline / ambiguous terms to clarify:
Year-one versus recurring components; show arithmetic:
Conservative equity / bonus scenario; early-departure implications:
Your priorities, deal-breakers, and trade-offs:
Preferred option / remaining uncertainty:
Negotiation request and truthful alternative:
Next action before any commitment:
```

## Professional presence audit

**When to use:** Before a search or when publishing new work. Audit only the channels that serve your goals; an inactive blog or private code history does not establish weak engineering ability.

**Method:** [LinkedIn profile optimization](/practice-and-job-search/job-search-and-role-selection/linkedin-profile/), [GitHub profile optimization](/practice-and-job-search/job-search-and-role-selection/github-profile/), [Personal website](/practice-and-job-search/job-search-and-role-selection/personal-website/), [Google SEO](/practice-and-job-search/job-search-and-role-selection/google-seo/), and [Starting a technical blog](/practice-and-job-search/job-search-and-role-selection/technical-blog/).

**Completed example**

```text
Audience: Backend teams looking for asynchronous-systems experience.
LinkedIn: Headline is specific; Featured case-study link works while signed in.
GitHub: Two relevant pins; one README lacks a runnable test command.
Website: Clear contact route; biography link is broken on mobile navigation.
Google SEO: Biography is indexed; article is excluded by an unintended noindex tag.
Blog: One reproducible tutorial; RSS feed works; no need to add a daily cadence.
Priority / next review: Fix indexing and broken navigation; recheck after deployment.
Meaningful signal: Relevant conversations and reader questions, not raw follower counts.
```

**Copy and fill in**

```text
Audit date / target audience / desired contact route:
Channels chosen and why; channels intentionally omitted:
LinkedIn: headline / About / evidence / Featured / visibility settings:
GitHub: introduction / relevant pins / setup and tests / attribution / privacy:
Website: identity / case studies / contact / mobile and keyboard access / HTTPS:
Google SEO: crawl/index evidence / titles / canonical URLs / sitemap / Search Console:
Blog: intended reader / useful examples / publishing workflow / feed / sharing plan:
Cross-channel consistency: name / dates / claims / working links:
Highest-impact fix / owner / due date:
Baseline and useful observation to monitor:
Next review / result / what remains uncertain:
```

_Examples and worksheet links reviewed: December 13, 2026._
