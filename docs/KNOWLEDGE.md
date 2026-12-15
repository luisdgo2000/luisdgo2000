# GitHub Professional Profile — knowledge base

## Reference
- Original: [Github Readme — contribution squares](https://striped-carriage-b4a.notion.site/Github-Readme-437a8b9a2ac6804d831cdb22b9b22556), credited to @neev_buildss.
- User supplied a six-page PDF export. Page 1 shows both themes; pages 2–4 define the nine card sections and technical requirements; pages 5–6 describe preview, deployment and maintenance.
- Design interpretation: pixelated name and 40×40 portrait, deep red accent, contribution-graph visual language, monospaced type, compact cards with subtle borders, 12-second build/hold/clear CSS animations, accessible reduced-motion mode, independent SVGs inside README picture elements.

## Personalization
GitHub: `luisdgo2000`. Header: `LUIS` (provisional). Location: Costa Rica. Professional positioning: Data Engineer | AI & Agentic Systems. Profile language: English (provisional). Focus: Python, SQL Server, Databricks, Azure, Spark, Delta Lake, Data Vault 2.0, automation, governance, MCP and harness engineering.

The selected public repositories were inspected through the GitHub connector. Discovery Agents, SprintScribe and MGeller are portfolio candidates; confirm authorship and permission to feature them before publication. Genie Under Pressure is labeled as a workshop reference, not claimed as original work. No private repositories or internal enterprise details should be exposed.

## Design decisions / gaps
- Original dark and light palettes retained. 16 SVG files per theme (32 total); 9 conceptual sections.
- Node.js 22 ES modules and no runtime npm dependencies. Network access was not available to resolve sharp, simple-icons or subset-font, so the initial implementation uses optional Pillow for photo processing, self-contained line icons, and a local monospace font fallback instead of embedding JetBrains Mono. A future revision can implement the exact libraries and font asset after resolving dependencies and redistribution rights.
- The portrait is intentionally blank until the owner provides a tightly cropped photo. `avatar.py` converts the image to a 40×40 grayscale map; original JPEG remains gitignored. The pixel map itself is public once published.
- GitHub is the only confirmed contact link. LinkedIn, Instagram and email remain unconfigured; no account email is published automatically.
- Example metrics are explicitly labeled Sample data in all affected cards. Workflow retrieves real values from the GitHub GraphQL API. Commit, PR and issue values refer to the contribution collection period; stars and repositories use owned public non-fork repos; language mix uses their language bytes. Contribution calendar visibility is determined by GitHub. Do not broaden access or expose private metadata.
- Workflow is locally generated, not run against GitHub yet. GitHub Actions token scope and GraphQL response need verification on first run. Do not add a personal token to a file or chat. If the built-in token is insufficient, review the minimum required permissions and repository secrets before adopting an alternative.
- Target repository: `luisdgo2000/luisdgo2000`, public. The approved visual assets are being deployed in December 2026. GitHub Actions verification is separate.

## Maintenance
Edit `profile/config.json` for copy, technology list, project links, and contacts. Edit `profile/avatar-grid.json` only via photo conversion. Run `npm run render` and `npm test`. GitHub Actions rerenders daily and on relevant source changes, not on generated SVG changes. Pull the latest main before local edits.
