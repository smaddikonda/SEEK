# SEEK

**Software Engineer’s Essential Knowledge**

A free field guide to understanding, building, and reasoning about software.

**Read the guide:** [seek.smaddikonda.com](https://seek.smaddikonda.com)

SEEK brings together focused learning resources, exercises, readiness checks,
role-based roadmaps, worksheets, and copyable AI prompts. It is built with
[Astro Starlight](https://starlight.astro.build).

## AI-assisted learning

Use SEEK with your preferred AI assistant to plan study, teach topics, assess
knowledge, and maintain a personal progress record. See the
[AI-assisted learning guide](https://seek.smaddikonda.com/resources/ai-assisted-learning/)
and give your agent the [learning-agent steering file](public/seek-learning-agent.md).

## Maintainer and editorial direction

Created and maintained by **Sai Maddikonda**. Contributions are welcome; Sai has
final editorial approval for the official edition. The About Me section reflects
the maintainer's authorship and does not change the project's reuse permissions.

Open an issue to suggest a correction, resource, or topic. Submit focused pull
requests for improvements. See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[reader-facing contributor guide](https://seek.smaddikonda.com/start-here/contributing/).

## Local development

Use Node.js 24 and npm:

```sh
npm ci
npm run check:resources
npm run build
```

Run `npm run dev` for local development. Content lives in `src/content/docs/`;
components, styles, and navigation follow the existing Starlight structure.

## Deployment

The GitHub Pages workflow builds `main`, runs resource checks, and publishes the
static `dist/` output. Pull requests run checks without deploying the site.
The canonical URL is `https://seek.smaddikonda.com`; keep Astro's `base` unset.

See [the hosting and repository setup guide](docs/hosting-migration.md) for Pages,
branch rules, the Route 53 DNS change, verification, and recovery instructions.

## Licensing

- **Original written content:** [CC BY 4.0](LICENSES/CC-BY-4.0.txt).
- **Website code and example source code:** [MIT](LICENSE).
- **Branding, logos, portraits, and third-party material:** excluded from these
  grants unless separately stated.

See [LICENSING.md](LICENSING.md) for scope and an attribution example.
Contributors retain ownership and grant the applicable license for their work.
