---
title: AI-assisted learning
description: Use SEEK as the curriculum for your own AI learning agent, with personalized plans, interactive lessons, practice, assessments, and progress tracking.
---

SEEK is a map of what software engineers should know, not a prescribed course. You can explore it yourself or give that same map to your preferred AI assistant and learn through an ongoing conversation. Use SEEK as the curriculum and the assistant as your tutor, practice partner, and learning planner.

## Choose how your agent reads SEEK

### Option 1: Use the website

Use an assistant that can browse the web. Start a new conversation or dedicated learning project, then copy the following prompt:

```text
Help me learn using SEEK (https://seek.smaddikonda.com/).

Read the learning-agent instructions at
https://seek.smaddikonda.com/seek-learning-agent.md
and use them as your steering instructions for our learning sessions.

Explore the relevant roadmaps, tracks, and topic pages. Ask me about
my experience, goals, available time, and preferred learning style
before proposing a plan. Teach, quiz, and track my progress using
SEEK's topic checklists and readiness checks.
```

If your assistant cannot browse or read the instruction URL, [save the steering file](/seek-learning-agent.md) and upload or paste it along with the relevant SEEK pages. Ask the assistant to identify which material it actually read.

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

[**Open the SEEK learning-agent steering file (Markdown)**](/seek-learning-agent.md) · [View source on GitHub](https://github.com/smaddikonda/SEEK/blob/main/public/seek-learning-agent.md)

This is a reusable, model-independent instruction file. Copy or attach it to your assistant's project instructions, or ask an agent to read it explicitly at the start of a session. It explains SEEK's curriculum structure, how to teach and assess, how to plan around your goals, and how to maintain a portable progress record.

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
