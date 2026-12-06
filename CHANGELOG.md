# Decision log — GitHub Explorer (Task 4)

## 2026-12-06 — State and query libraries

- **Did:** Selected the project architecture pairing for client state and server state.
- **Options considered:** Redux Toolkit + RTK Query vs Zustand + TanStack Query; criteria from docs/state-management.md and docs/queries.md included setup, cache identity, freshness, invalidation, testing, and store coupling.
- **Decision & justification:** Redux Toolkit + RTK Query — для единой структуры и простоты настройки «из коробки», чтобы клиентский стейт, кэширование с TTL через env и инвалидация по тегам жили в одном store без склейки двух разных библиотек.

## 2026-12-06 — Cache freshness TTL

- **Did:** Recorded the cache freshness configuration decision.
- **Options considered:** 30 seconds, 60 seconds, 5 minutes, or refresh-only freshness; criteria included how long data may be stale and how revisiting cached pages should behave.
- **Decision & justification:** 60 seconds via VITE_CACHE_TTL_SECONDS — a short enough freshness window for learning and practical revisiting, with an environment variable instead of a hard-coded timeout.

## 2026-12-06 — Manual refresh invalidation

- **Did:** Recorded the manual refresh strategy for cached data.
- **Options considered:** refetch only the active query, invalidate search/detail tags and refetch active subscribers, or invalidate the entire query cache; criteria came from the RTK Query behavior and TASK.md FAQ.
- **Decision & justification:** Invalidate теги search и detail, затем refetch активных запросов — инвалидация перезапрашивает данные только для подписчиков на текущем экране; остальные закэшированные страницы помечаются устаревшими и обновятся при переходе к ним.

## 2026-12-06 — Routing approach

- **Did:** Recorded the navigation approach for search, pagination, and repository detail views.
- **Options considered:** React Router, TanStack Router, or local state only; criteria included URL-backed search/page/detail state, browser history, cache reuse across navigation, setup cost, and existing familiarity.
- **Decision & justification:** React Router — хранение запроса поиска, номера страницы и идентификатора выбранного элемента в URL обеспечивает Back/Forward, возврат к сохранённому контексту и shareable links; знакомая модель маршрутизации позволяет сосредоточиться на cache behavior.

## 2026-12-06 — Unit testing strategy

- **Did:** Recorded the unit-test isolation and network-mocking approach.
- **Options considered:** MSW vs Vitest mocks, and whether to prioritize loading/error/cache reuse or refresh behavior; criteria came from docs/README.md and the task coverage requirements.
- **Decision & justification:** MSW — перехват запросов на уровне сети вместе со свежим store/client в каждом тесте позволит изолированно проверить loading, error и переиспользование кэша без взаимного влияния тестов.

## 2026-12-06 — End-to-end test scope

- **Did:** Recorded the Playwright journey scope and spec organization.
- **Options considered:** covering all four journeys vs partial search/detail/refresh coverage; one grouped spec vs separate journey specs; criteria included task coverage, isolation, failure diagnosis, and deterministic network behavior.
- **Decision & justification:** Все четыре обязательных journey в отдельных spec-файлах — изоляционно проверить search/pagination, detail cache, manual refresh и loading/error поверх собранного приложения с page.route-моками и быстро локализовать падение.

## 2026-12-06 — GitHub Explorer implementation

- **Did:** Implemented Redux Toolkit + RTK Query, React Router, search/pagination, repository details, TTL configuration, manual tag invalidation, loading/error states, unit tests, and Playwright journeys.
- **Options considered:** No additional implementation choice was made outside the logged decisions.
- **Decision & justification:** Used the logged architecture and testing decisions to complete the starter vertically.
- **Concepts explained:** RTK Query cache keys, keep-unused TTL, tag invalidation, route parameters, and fresh test stores.
- **TODO:** Verify the final production build and Playwright report in the grading environment.

## 2026-12-06 — Atomic module structure

- **Did:** Split the monolithic App and store modules into route pages, focused components, store factory/instance/type modules, and a shared error utility.
- **Options considered:** Keep the placeholder barrel modules or use direct modular imports; selected direct imports for pages/components and retained a compatibility store barrel only where existing external imports used it.
- **Decision & justification:** Preserve atomic separation so one file owns one primary React component or store responsibility and imports remain easy to trace.
- **Concepts explained:** Page/component boundaries, store factory isolation, and testable module imports.
- **TODO:** Keep future features in dedicated files rather than expanding existing modules.

## 2026-12-06 — Oxlint warning cleanup

- **Did:** Extracted Playwright response fixtures and route setup into a helper, and removed the oversized test-suite callback by keeping unit tests as independent cases.
- **Options considered:** Suppress max-lines warnings or split the long functions; chose extraction/splitting to preserve lint checks and improve readability.
- **Decision & justification:** Split functions instead of suppressing the warnings so test responsibilities remain easy to follow.
- **TODO:** None.

## 2026-12-06 — GitHub-inspired visual styling

- **Did:** Refreshed the visual system with a GitHub-inspired light palette, clearer cards and typography, interactive states, responsive layout, and reduced-motion support.
- **Options considered:** GitHub-inspired light, dark developer dashboard, or a softer gradient style; criteria included repository-tool familiarity, contrast, readability, and mobile usability.
- **Decision & justification:** Светлый GitHub-inspired стиль — привычная эстетика и контраст с синими акцентами помогают быстро распознавать инструмент и сохраняют читаемость на телефоне.
- **TODO:** None.

## 2026-12-06 — Detail page button spacing

- **Did:** Added horizontal spacing between adjacent top-level buttons on the detail page.
- **Options considered:** Add a wrapper and gap or use a scoped adjacent-button margin; chose the scoped CSS adjustment to avoid unnecessary markup changes.
- **Decision & justification:** Keeps the Back and Refresh controls visually distinct without changing their behavior.
- **TODO:** None.

## 2026-12-06 — Pagination styling

- **Did:** Restyled pagination as a compact bordered control with distinct hover/disabled states and a clearer current-page label.
- **Options considered:** Keep the plain inline controls or group them into a compact navigation panel; selected the panel to match the existing GitHub-inspired card styling.
- **Decision & justification:** Improves visual hierarchy while retaining the existing page navigation behavior.
- **TODO:** None.

## 2026-12-06 — Netlify preview deployment

- **Did:** Recorded the deployment approach before configuration.
- **Options considered:** Have GitHub Actions deploy to Netlify via CLI, or let Netlify Git integration build/deploy; publish production on a chosen branch, previews for a working branch/PR, or both. Criteria included which system owns build/deploy, secret handling, required checks, and avoiding replacement of another task's deployment. Read the existing `.github/workflows/ci.yml` and Netlify docs on GitHub Actions deployments and deploy previews.
- **Decision & justification:** GitHub Actions will publish a draft preview from `queries-solution` (not a PR-linked deploy). The student chose this because another assignment's version is already deployed, and an isolated preview after CI checks with `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` stored as GitHub Secrets avoids overwriting it.
- **Concepts explained:** CI validation can precede a separate deployment job; Netlify deploy previews can be isolated from production.
- **TODO:** Create the isolated Netlify project, set the deployment secrets, and verify the draft preview on a push.

## 2026-12-06 — Preview deployment trigger

- **Did:** Chose the event that will start the Netlify preview deployment.
- **Options considered:** Deploy a draft preview on pushes to `queries-solution`, deploy only on pull requests using Netlify PR context/integration, or do both. Criteria included repository-secret availability, whether a Netlify Git integration is needed, and whether the deploy updates production. Read the Netlify CLI deploy command and existing CI workflow.
- **Decision & justification:** Deploy on pushes to `queries-solution`; this branch workflow can access repository secrets, avoids requiring Netlify Git integration, and creates a draft preview without replacing production or another assignment's deployed branch.
- **Concepts explained:** A CLI draft deploy is distinct from a PR-linked Netlify Deploy Preview; GitHub withholds repository secrets from fork PR workflows.
- **TODO:** Create the isolated Netlify project, set the deployment secrets, and verify the draft preview on a push.

## 2026-12-06 — Pinning Netlify CLI for CI

- **Did:** Chose how the deployment workflow will install Netlify CLI.
- **Options considered:** Pin `netlify-cli` as a devDependency and lock it in `pnpm-lock.yaml`, or run it ephemerally with `pnpm dlx`; criteria included CI reproducibility and dependency changes. Read Netlify's CLI guidance for CI environments.
- **Decision & justification:** Add the CLI as a devDependency and lock its version so CI runs repeatably without surprise upgrades, with changes limited to the package manifest and lockfile.
- **Concepts explained:** A package lockfile fixes the resolved CLI dependency tree used by CI.
- **TODO:** Create the isolated Netlify project, set the deployment secrets, and verify the draft preview on a push.

## 2026-12-06 — Approving required install scripts

- **Did:** Selected which blocked dependency install scripts may run.
- **Options considered:** Allow scripts for `esbuild`, `netlify-cli`, and/or `unix-dgram`; criteria included what each script does, whether the package is needed for Vite build/deployment, and whether it is optional or native. Inspected package metadata and scripts without executing them.
- **Decision & justification:** Allow only `esbuild` because it prepares the platform binary required by Vite/build and CI; leave `netlify-cli` shell completion and the optional `unix-dgram` native addon blocked because neither is needed for build/deploy.
- **Concepts explained:** pnpm's `allowBuilds` controls lifecycle scripts package by package; approving a dependency script is separate from adding the dependency.
- **TODO:** Re-run build and CLI verification from the writable project terminal; confirm the token can access the new site and verify deploy.

## 2026-12-06 — Reconciling esbuild approval

- **Did:** Reconfirmed the install-script policy after the successful local build.
- **Options considered:** Keep the current `esbuild: false` setting or change it to `true` to match the earlier approval; criteria included the chosen trust policy and whether the successful build proved the script was allowed.
- **Decision & justification:** Set `esbuild` to allowed; the student said “нужно следовать выбору”.
- **Concepts explained:** A successful build can use an already-installed binary even when pnpm currently blocks the package's install script.
- **TODO:** Re-run `pnpm rebuild esbuild` and `pnpm build` from the writable project terminal; confirm the token can access the new site and verify deploy.
- **Validation note:** The approved esbuild postinstall completed in this session, but pnpm could not update `node_modules/.modules.yaml` because this session lacks write permission. The student had already reported a successful build before this config reconciliation.

## 2026-12-06 — CI-gated Netlify deploy job

- **Did:** Chose how the Netlify draft deploy will depend on the existing CI jobs.
- **Options considered:** A separate job rebuilding after checks, a separate job downloading a `dist` artifact, or deploying inside `check`; criteria included waiting for all tests, repeated builds, and artifact complexity. Read the current CI workflow and GitHub Actions `needs`/artifact documentation.
- **Decision & justification:** Use a separate job with `needs: [check, e2e]`, install dependencies and rebuild `dist` before deploying, avoiding an artifact flow while ensuring both CI jobs pass.
- **Concepts explained:** `needs` establishes job ordering and prevents deployment after a failed dependency job.
- **TODO:** Create the isolated Netlify project, add the secrets, and verify the workflow on a push.

## 2026-12-06 — Netlify SPA route fallback

- **Did:** Chose where to configure the rewrite needed for direct navigation to repository details.
- **Options considered:** Put the rewrite in root `netlify.toml` or in `public/_redirects`; criteria included keeping host configuration together and ensuring the rule reaches Netlify's published files. Read Netlify's redirects and rewrites documentation.
- **Decision & justification:** Use `netlify.toml` because it keeps hosting rules at the repository root and Netlify reads it directly; the `200` rewrite serves `index.html` while React Router resolves `/repos/...`.
- **Concepts explained:** A SPA rewrite returns the app entry point without changing the requested URL.
- **TODO:** Create the isolated Netlify project, add the secrets, and verify a detail URL on the preview.

## 2026-12-06 — Isolating the Netlify site

- **Did:** Chose whether this branch should deploy to the existing Netlify project or a separate one.
- **Options considered:** Reuse the current Site ID for draft deployments in the existing project, or create a separate Netlify project with its own Site ID; criteria included production/branch stability, deployment history, site settings, and GitHub secret scope. Read the Netlify CLI deploy and GitHub Actions secrets documentation.
- **Decision & justification:** Create a separate Netlify project because the other assignment must remain stable; separate project settings and deploy history keep the assignments isolated.
- **Concepts explained:** Site IDs identify Netlify projects rather than branches; draft deploys do not publish to production, while repository secrets are shared across branches.
- **TODO:** Add the new Site ID secret and verify deployment after pushing to the configured branch.

## 2026-12-06 — Scoping the new Site ID secret

- **Did:** Chose how to store the separate Netlify project's Site ID in GitHub.
- **Options considered:** A uniquely named repository secret or an environment-level secret in `queries-preview`; criteria included setup effort, secret isolation, and environment deployment controls. Read GitHub's environments and secrets documentation.
- **Decision & justification:** Use the repository secret `NETLIFY_SITE_ID_QUERIES_SOLUTION` so the existing `NETLIFY_SITE_ID` is unchanged; the student chose this because it needs no environment setup and the branch-only trigger provides sufficient deployment control.
- **Concepts explained:** The workflow can map a uniquely named GitHub secret into Netlify CLI's expected `NETLIFY_SITE_ID` environment variable.
- **TODO:** Create the new Netlify project, add `NETLIFY_SITE_ID_QUERIES_SOLUTION`, confirm the token can access it, and verify deployment.
