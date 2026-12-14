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

Every learning topic follows the [topic format](/start-here/topic-format/): a short explanation, why it matters, a checklist, depth and priority, learning resources with one highlighted pick, practice, a readiness check, and related topics. Worksheets and prompt collections use their own established resource-page format.

Keep each topic's explanation under 500 words, with the checklist, resources, and exercises outside that limit.

Verify resource destinations and video relevance. Explain what each resource teaches, prefer focused explanations and worked examples, and distinguish an automated check blocked by a site from a confirmed broken link. Put broad books and courses on overviews.

Write original summaries, attribute sources, label fictional examples, and verify factual claims. You are responsible for AI-assisted submissions. Do not contribute confidential work or material you lack permission to share.

## Resource rules

- Lead with clear explanations, worked examples, and focused tutorials from original authors, educators, universities, or official project sources. Keep papers, RFCs, and specifications as optional depth references.
- Offer a free route wherever possible; label paid resources, prerequisites, format, and length.
- Say briefly what each resource is good for.
- Separate vendor-neutral concepts from vendor-specific implementations.
- Provide at least eight distinct direct resources per topic, including two to three relevant videos where available and a mix of articles, tutorials, selected documentation, and open book chapters. Each must cover a specific checklist item or add a distinct teaching approach. Avoid padding with broad homepages, search results, or repeated URLs.
- Mark exactly one resource per topic as the **Start with this** pick, using the criteria on [how resources are chosen and checked](/start-here/curation/#the-start-with-this-pick). Give its bullet the label `Start with this · <format>`, and keep it first in the list unless the section has subheadings.
- Link to the useful section or chapter of a long resource and state the reading scope. Put whole books and broad courses on track overviews, with author, purpose, and cost or access notes.
- Attribute sources and write original summaries. Use editorial estimates for reading time, and do not present unverified video durations as measured facts.
- Verify destinations and titles before adding a resource. Run `node scripts/check-links.mjs` to refresh the link record that each topic page displays.

## Resource details badges

Existing clickable **Resource details** badges link to entries in the [resource catalog](/start-here/resource-catalog/); keep them linked, with an accessible label that identifies the resource. New resources can state their format and suggested scope inline instead.

## Further reading exception

The Further reading section is a reading list, not a topic guide. Each entry contains only a linked title, author or organization, and publication year, grouped by subject. Do not add definitions, interpretation, practice, readiness checks, or resource-details badges to these entries.

## Licensing and attribution

Original written content, including roadmaps, worksheets, and natural-language prompts, is **CC BY 4.0**. Website implementation and example source code are **MIT**. Contributors retain ownership and grant the applicable license when submitting work for inclusion.

Read the [licensing and attribution policy](https://github.com/smaddikonda/software-engineers-essential-knowledge/blob/main/LICENSING.md) for scope, attribution, and exclusions. Linked resources retain their own rights. The name, logos, branding, and personal photographs are outside the general reuse grants unless separately stated.
