# Setup and publication

1. Review `profile/config.json`; update name (1–8 ASCII letters), contact links and project descriptions. Confirm ownership and permission to share linked projects.
2. Optional portrait: put a tightly cropped image at `profile/avatar.jpg`, then run `python3 -m pip install Pillow` and `python3 profile/avatar.py profile/avatar.jpg`. The original image is ignored by Git. You can remove it after conversion.
3. Node.js 22+: run `npm ci`, `npm run render`, `npm test`. The generated README and 32 SVG cards are included. The generator also produces an offline `preview.html`.
4. The profile repository is public. The original README is retained at `docs/README.initial.md`.
5. In Actions, run Profile cards. Check whether it can query GraphQL and commit with the built-in token. If it fails to push, check Settings → Actions → General → Workflow permissions. Branch protection or restricted token permissions may require a different reviewed approach. The workflow stops on fetch errors rather than publishing invented data as real.
6. Inspect your profile in dark and light modes. Pull the latest main before editing configuration.

## Commands
```sh
npm ci
npm run render
npm test
# Optional, only with a token securely supplied in the environment:
npm run fetch
npm run render
```

The real GitHub Actions run requires verification. Sample data is labeled until a fetch succeeds.
