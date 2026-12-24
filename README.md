# shidmer.portfolio

An overview of Akeyo as a developer and community changer: personal portfolio of
**Shidmer Akeyo Orero**, platform engineer in Nairobi.
Live at **https://saorero.github.io**.

Built with Astro + TypeScript, shipped like production software: every change goes through a pull request, a security-scanning pipeline, and an automated deploy.

---

## Architecture

```
            ┌─────────────── pull request ───────────────┐
 feature ─▶ │ check · gitleaks · semgrep · trivy ·        │ ─▶ merge ─▶ same checks ─▶ deploy
 branch     │ lighthouse · container build+scan+smoke test│     to main               GitHub Pages
            └─────────────────────────────────────────────┘                           + image → GHCR
```

| Layer        | Choice                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------- |
| Framework    | Astro 7 (static output, zero JS by default) + TypeScript strict                                |
| Content      | Case studies are Markdown in `src/content/case-studies/`, validated by a Zod schema            |
| Styling      | Plain CSS with design tokens (palette "Lavender & Deep Teal") in `src/styles/global.css`       |
| Fonts        | Fraunces, Manrope, JetBrains Mono, self-hosted via Fontsource (no third-party requests)        |
| Security     | Strict hashed Content-Security-Policy on every page (Astro `security.csp`), no inline styles   |
| Hosting      | GitHub Pages (free, HTTPS)                                                                     |
| Container    | Multi-stage Docker → official `nginx` (patched), non-root, read-only FS, real security headers |
| Contact form | Web3Forms (optional), falls back to `mailto:` when no key is set                               |

### Project layout

```
src/
  content/case-studies/   four case studies (edit these to change the Work pages)
  components/             Nav, Footer, Terminal, case visuals, project art
  components/art/         animated SVG illustrations (hero, classroom, workshop)
  lib/terminal.ts         the Engineer-view shell: pure functions, unit tested
  pages/                  index, about, work/, playground, contact, terminal, 404
public/cv/                downloadable CV
tests/                    vitest unit tests
docker/nginx.conf         production web server config
.github/workflows/        ci.yml · pr-title.yml · release.yml
```

## The pipeline

`ci.yml` runs on every pull request and again on merge to `main`:

| Job       | What it proves                                                                       |
| --------- | ------------------------------------------------------------------------------------ |
| `check`   | Prettier formatting, `astro check` types, vitest, production build, CSP on each page |
| `secrets` | Gitleaks finds no credentials anywhere in git history                                |
| `sast`    | Semgrep finds no insecure code patterns (TypeScript, Dockerfile, Actions rulesets)   |
| `deps`    | Trivy finds no fixable HIGH/CRITICAL vulnerabilities or misconfigurations            |
| `quality` | Lighthouse: accessibility ≥ 95, SEO ≥ 90, best practices ≥ 90 (performance warns)    |
| `image`   | Docker image builds, passes a Trivy scan and a smoke test; pushed to GHCR on `main`  |
| `deploy`  | Only on `main`, only if **every** job above passed, publishes to GitHub Pages        |

Plus: `pr-title.yml` enforces Conventional Commit PR titles, `release.yml` turns a `v1.2.3` tag into a versioned image and a GitHub Release, and Dependabot opens weekly update PRs for npm, Actions and Docker.
All third-party actions are pinned to commit SHAs, and base images to digests.

## Run it locally

Requires Node 22.12+ (the repo pins 26 in `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321  (CSP is not applied in dev)
npm run ci         # everything the pipeline's check job runs
npm run preview    # serve the production build, CSP included
```

With Docker (optional):

```bash
docker compose up --build    # http://localhost:8080
```

## One-time GitHub setup

1. **Create the repository** `saorero.github.io` on GitHub (public, no README).
2. **Push this folder:**
   ```bash
   git init -b main
   git add .
   git commit -m "feat: initial portfolio"
   git remote add origin https://github.com/saorero/saorero.github.io.git
   git push -u origin main
   ```
3. **Turn on Pages:** Settings → Pages → Source: **GitHub Actions**.
4. **Protect `main`:** Settings → Rules → Rulesets → New branch ruleset, target `main`:
   - Require a pull request before merging (0 approvals is fine when you work alone)
   - Require status checks to pass: `Lint, type-check, test & build`, `Secret scan (Gitleaks)`,
     `Code scan (Semgrep)`, `Dependency & config scan (Trivy)`, `Lighthouse budgets`,
     `Container build, scan & push`, `Conventional PR title`
   - Block force pushes
5. **Allow squash merges only** (Settings → General → Pull Requests) so the PR title becomes the commit message.
6. _(Optional)_ **Contact form:** get a free access key at https://web3forms.com, then add it under
   Settings → Secrets and variables → Actions → **Variables** as `PUBLIC_WEB3FORMS_KEY`.
   It's a public key by design, so it's a variable, not a secret.

### Day-to-day flow

```bash
git switch -c feat/new-case-study
# …edit…
git commit -am "feat: add observability case study"
git push -u origin feat/new-case-study
# open a PR → checks run → merge when green → site deploys automatically
```

## Custom domain (later)

Set a repository variable `SITE_URL` (for example `https://shidmer.dev`), add the domain under
Settings → Pages, and create the DNS records GitHub shows you. Nothing else in the code changes.

## Swapping in real photos

The illustrations live in `src/components/art/` and `src/components/ProjectArt.astro`.
Drop photos into `src/assets/` and replace the component with Astro's `<Image />` for automatic resizing.

## License

Code: MIT. Written content, illustrations and the CV: © Shidmer Akeyo Orero, all rights reserved.
