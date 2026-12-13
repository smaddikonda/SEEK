---
title: Contributing
description: Suggest corrections and improvements, submit pull requests, and understand SEEK’s editorial direction.
sidebar:
  order: 1
---

SEEK welcomes contributions from readers and engineers. **Sai Maddikonda maintains the official edition and has final editorial approval.** You can suggest improvements without becoming a maintainer or receiving direct write access.

## Ways to help

- **Report a problem:** Identify the page, what is wrong, and when you checked it. Include a supporting source for a factual correction.
- **Suggest a resource:** Provide its direct link, format, access/cost, useful scope, and which learning gap it addresses.
- **Improve an explanation or exercise:** Keep the change focused and show how it helps the reader.
- **Propose larger work:** Open an issue before adding a track, substantially changing coverage, or changing the site's design.

Use the [GitHub repository](https://github.com/smaddikonda/software-engineers-essential-knowledge) to open an issue or submit a pull request. See the [contribution instructions](https://github.com/smaddikonda/software-engineers-essential-knowledge/blob/main/CONTRIBUTING.md) for the full workflow.

## Submit a focused pull request

1. Fork the repository and create a branch for your change.
2. Edit content under `src/content/docs/` or the relevant implementation file.
3. Run `npm ci`, `npm run check:resources`, and `npm run build` with Node.js 24.
4. Explain the reader problem, resulting change, sources checked, and validation.
5. Respond to review. Sai decides which changes are accepted and merged into the official site.

A public fork or an open PR does not update the official guide. PR checks validate the build and resources; publishing follows changes merged into `main`. Passing automated checks does not replace editorial review.

## Content quality

Follow the [topic format and resource rules](/start-here/topic-format/#resource-rules): under 500 words per learning topic, at least eight focused direct learning resources, two useful videos, practice exercises, readiness checks, and related topics. Worksheets and prompt collections use their own established resource-page format.

Verify resource destinations and video relevance. Explain what each resource teaches, prefer focused explanations and worked examples, and distinguish an automated check blocked by a site from a confirmed broken link. Put broad books and courses on overviews.

Write original summaries, attribute sources, label fictional examples, and verify factual claims. You are responsible for AI-assisted submissions. Do not contribute confidential work or material you lack permission to share.

## Licensing and attribution

Original written content, including roadmaps, worksheets, and natural-language prompts, is **CC BY 4.0**. Website implementation and example source code are **MIT**. Contributors retain ownership and grant the applicable license when submitting work for inclusion.

Read the [licensing and attribution policy](https://github.com/smaddikonda/software-engineers-essential-knowledge/blob/main/LICENSING.md) for scope, attribution, and exclusions. Linked resources retain their own rights. The name, logos, branding, and personal photographs are outside the general reuse grants unless separately stated.
