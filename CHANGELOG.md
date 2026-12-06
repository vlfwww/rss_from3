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
