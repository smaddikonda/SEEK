---
title: AI-assisted learning
description: Use SEEK as the curriculum for your own AI learning agent, with personalized plans, interactive lessons, practice, assessments, and progress tracking.
---

SEEK is a map of what software engineers should know, not a prescribed course. You can explore it yourself or give that same map to your preferred AI assistant and learn through an ongoing conversation. Use SEEK as the curriculum and the assistant as your tutor, practice partner, and learning planner.

## Choose how your agent reads SEEK

### Option 1: Use the website

Use an assistant that can browse the web. Start a new conversation or dedicated learning project, then copy the following prompt:

```text
Be my learning companion using SEEK:
https://seek.smaddikonda.com/

Read the learning-agent instructions (regular web page):
https://seek.smaddikonda.com/resources/ai-assisted-learning/agent-instructions/

Use those instructions if accessible. Tell me what you actually read.
If that page is unavailable, use the following instructions instead:

- Use SEEK's roadmaps (https://seek.smaddikonda.com/start-here/tracks/),
  track overviews, and topic pages to guide my learning. Read the
  relevant topic pages before teaching; cite actual links and do not
  invent sources. Ask for excerpts if you cannot read them.
- Ask about my experience, goals, weekly study time, timeline,
  preferred learning style, and existing progress. Use a short
  baseline assessment to build a realistic plan; prioritize
  relevant core topics and prerequisites.
- Teach through explanations, examples, curated resources and
  practice. Use topic checklists, depth, priority, and readiness
  checks to assess my understanding. Ask one question at a time,
  wait for my attempt, and offer hints before revealing solutions.
- Track demonstrated skills, gaps, last practiced, and next
  review date in a private progress record with my permission. Mark topics ready
  only when I demonstrate the intended level of understanding.
  If you cannot maintain records, give me an updated record to save.
- Adapt the plan after each session and use spaced review.
  Treat SEEK as read-only. Do not publish my progress or sensitive work
  material. Be transparent about inaccessible material and uncertainty.

Start by asking me about my learning goals and experience.
```

Some assistants can browse regular web pages but cannot retrieve raw Markdown files or every URL. The starter prompt includes essential instructions so they can still begin. For the complete instructions, ask the assistant to read the [web page](/resources/ai-assisted-learning/agent-instructions/), or [open and save the Markdown file](/seek-learning-agent.md) and upload or paste its contents. If it cannot read SEEK's topic pages, provide the relevant excerpts rather than relying on an unverified summary.

### Option 2: Use a local copy of SEEK

For an agent with access to local files (for example, a coding assistant or IDE agent), clone the [public GitHub repository](https://github.com/smaddikonda/SEEK):

```sh
git clone https://github.com/smaddikonda/SEEK.git
cd SEEK
```

Open that folder in your agent's workspace. There is no need to install dependencies or run the website to read the curriculum.

```text
Use SEEK in this workspace as my learning curriculum. Read
public/seek-learning-agent.md as your learning instructions.
Read the roadmaps and relevant curriculum files in src/content/docs/.
Treat the repository as read-only; keep my personal learning notes
and progress in a separate private location I approve.
Begin by asking me about my learning goals.
```

To update your local copy, run `git pull --ff-only` from the SEEK directory. The agent can also use the repository on GitHub directly if it has repository-reading access.

## Give your agent a consistent context

[**Read the full learning-agent instructions (web page)**](/resources/ai-assisted-learning/agent-instructions/) · [Markdown file](/seek-learning-agent.md) · [View source on GitHub](https://github.com/smaddikonda/SEEK/blob/main/public/seek-learning-agent.md)

These are reusable, model-independent instructions, available in both formats. Copy or attach them to your assistant's project instructions, or ask an agent to read them explicitly at the start of a session. They explain SEEK's curriculum structure, how to teach and assess, how to plan around your goals, and how to maintain a portable progress record.

## What you can ask your agent to do

| Goal | Example request |
| --- | --- |
| Plan my learning | “I'm a mid-level backend engineer moving toward Senior. Build a realistic eight-week plan from SEEK.” |
| Learn interactively | “Teach me idempotency through questions and progressively harder examples.” |
| Find knowledge gaps | “Assess my understanding of networking fundamentals without showing answers first.” |
| Practice | “Give me a system design exercise, then review my tradeoffs and failure handling.” |
| Revise and retain | “Quiz me on topics I've studied, prioritize my weak areas, and schedule review.” |
| Resume | “Read my progress record and choose today's session based on what I can already demonstrate.” |

For a single task rather than ongoing mentoring, try SEEK's [copyable AI prompts](/resources/ai-prompts/).

## Keep your progress portable

Ask the assistant to maintain a private Markdown or JSON learning record with topic links or paths, dates, demonstrated skills, gaps, and next review dates. Save it yourself if the assistant cannot write files or reliably remember previous sessions, and supply it when starting a new session.

SEEK's own checklist progress is stored in your browser; it does not automatically synchronize with your AI assistant. AI-generated assessments are feedback, not certifications. Verify important claims against the curated resources, do the exercises yourself, and avoid sharing sensitive work material.
