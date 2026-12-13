# Contributing to SEEK

SEEK welcomes corrections, focused learning resources, worked examples, and
improvements to navigation, accessibility, and code. Sai Maddikonda maintains the
official edition and has final editorial approval. Opening a pull request does
not guarantee inclusion; reuse in your own edition is governed by the licenses.

## Before making a change

- Read the [contributing page](https://seek.smaddikonda.com/start-here/contributing/)
  and [topic format](https://seek.smaddikonda.com/start-here/topic-format/).
- Open an issue before a new track, large rewrite, dependency change, or design
  change. Include the reader need and proposed scope.
- For a broken link or factual correction, identify the page, problem, checked
  date, and supporting primary source where applicable.

## Submit a pull request

1. Fork the repository and create a focused branch.
2. Edit Markdown/MDX under `src/content/docs/` or the relevant implementation file.
3. Run `npm ci`, `npm run check:resources`, and `npm run build` with Node.js 24.
4. Describe the reader-facing change, validation, and any unresolved questions.
5. Request review. The code owner is `@smaddikonda`; maintainers merge approved PRs.

Follow the existing style and topic resource requirements. Write original
summaries, verify destinations and video relevance, and distinguish a blocked
link check from a broken destination. Label hypothetical examples accurately.
AI assistance does not replace source verification or responsibility for claims.

Do not include credentials, private work material, or personal contact details.
New contributors' workflow runs may require maintainer approval; PR checks have
read-only repository permissions and do not publish the site. Production deploys
are triggered by changes merged into `main`.

## Licensing

Read [LICENSING.md](LICENSING.md). Original written content is CC BY 4.0; website
code and example source code are MIT. You keep ownership and grant the applicable
license for accepted contributions. Identify third-party material explicitly.
