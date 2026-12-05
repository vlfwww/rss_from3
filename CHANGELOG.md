# Decision log — Mini-shop (Task 3)

## 2026-12-05 — State library

- **Did:** Selected the state-management library for the Mini-shop.
- **Options considered:** Redux Toolkit and Zustand; criteria were setup complexity, selective subscriptions, immutable updates, DevTools/persistence support, testing/reset strategy, and pairing with the later query task. Reading: `docs/state-management.md`.
- **Decision & justification:** Zustand — "потому что его простота и встроенный persist для localStorage позволяют быстрее реализовать селекторы и частичные обновления без лишнего шаблонного кода, а при необходимости можно подключить DevTools и масштабировать логику под следующие задачи".
- **Concepts explained:** Zustand selectors support focused subscriptions; persistence can be layered around store state, while React Context is better suited to lower-frequency cross-cutting UI state such as theme.
- **TODO:** Decide whether to split products and cart into separate Zustand stores/slices and how to persist only cart state.

## 2026-12-05 — Store shape

- **Did:** Selected the Zustand state organization for products and cart.
- **Options considered:** one Zustand store with domain slices, separate Zustand stores/hooks, or deferring the structure; criteria were responsibility separation, update isolation, test isolation/reset, persistence scope, and implementation complexity. Reading: `docs/state-management.md`.
- **Decision & justification:** Separate stores — "потому что они чётко разделяют ответственность доменов, естественно изолируют обновления компонентов, упрощают независимое тестирование и сброс состояния в тестах, а также позволяют подключить persist для localStorage только к корзине без лишней конфигурации".
- **Concepts explained:** Separate stores create independent subscription scopes and make cart persistence easier to constrain to cart state, while a shared app provider is unnecessary for Zustand.
- **TODO:** Decide the Context-vs-store boundary, then the router/cart-navigation structure and E2E scope.

## 2026-12-05 — Context vs store

- **Did:** Set the state ownership boundary between React Context and Zustand.
- **Options considered:** theme in Context with cart/products in Zustand, both domains in Zustand, or both domains in Context; criteria were change frequency, selective subscription, app-wide theme propagation, cart persistence, and unnecessary re-renders. Reading: `docs/context-api.md` and `docs/state-management.md`.
- **Decision & justification:** Theme in React Context and cart/products in Zustand — "Тему стоит держать в React Context, поскольку она меняется редко и всё равно затрагивает весь интерфейс, а часто обновляемые товары и корзину - в Zustand, так как его селективные подписки предотвращают лишние перерисовки несвязанных компонентов и прямо закрывают требования задания по частичным обновлениям и сохранению корзины".
- **Concepts explained:** Context propagates values to all consumers and is appropriate for infrequent cross-cutting state; Zustand selectors narrow subscriptions for frequently-changing domain state.
- **TODO:** Decide cart persistence details, routing structure, and Playwright journey organization before implementation.

## 2026-12-05 — Modular project structure

- **Did:** Selected the source-code organization strategy.
- **Options considered:** feature/domain folders with co-located modules and tests, technical folders grouped by component/hooks/store/type types, or deferring the structure. Criteria were responsibility boundaries, discoverability, reuse, test locality, and avoiding one-file coupling.
- **Decision & justification:** Feature folders — "Код должен разноситься по ответственностям и нужным папкам: компоненты, stores, contexts, routes и тесты не свариваются в одном файле".
- **Concepts explained:** Atomic modules will keep each component or hook focused on one responsibility; domain folders will collect the files that belong to one feature.
- **TODO:** Use domain-focused folders as implementation slices; keep shared primitives and app-wide providers separate.

## 2026-12-05 — Zustand dependency

- **Did:** Added Zustand 5.1.0 to project dependencies and confirmed it is installed.
- **Options considered:** Install the previously selected Zustand library now, or defer installation; the library choice and separate-store structure were already recorded above.
- **Decision & justification:** Proceed with the previously selected Zustand setup so the next implementation slice can use its store APIs.
- **Concepts explained:** Zustand does not require a React Provider; components can subscribe directly to a store hook.
- **TODO:** Create typed products and cart stores in the next implementation step; decide persistence details for the cart.

## 2026-12-05 — Note

- `CHANGELOG.md` was edited directly by the student (not through the AI-maintained record).

## 2026-12-05 — Product and cart models

- **Did:** Defined the planned model shape and type locations for products and cart items.
- **Options considered:** Store a full `Product` in each `CartItem` or store `productId` with quantity; place types within each domain or in shared models; keep `Product` minimal or include extra fields. Criteria were update consistency, data duplication, domain coupling, selector ergonomics, and actual UI/API needs. Reading: `docs/state-management.md` (Zustand TypeScript and state updates) and `docs/TASK.md`.
- **Decision & justification:** Use `{ productId, quantity }`, keep `Product` and `CartItem` types in their respective feature domains, and include only fields the card and cart actually use — "Так корзина хранит только то, что действительно относится к выбору пользователя и localStorage, не дублирует данные товара и не плодит лишних сущностей до появления реальной потребности в интерфейсе".
- **Concepts explained:** A normalized cart references catalog data by ID, reducing duplicated product data; selectors can combine cart entries with catalog data when calculating display values.
- **TODO:** Choose the product-data source in a later step.

## 2026-12-05 — Product type shape

- **Did:** Created the minimal `Product` and `CartItem` types in their respective domain folders.
- **Options considered:** Minimal card fields (`id`, `title`, `price`, `image`), the fuller FakeStore shape (`description`, `category`, `rating` too), or defer fields until choosing a data source. Criteria were current UI needs and fit with future data. Reading: `docs/TASK.md` and `docs/state-management.md` (Zustand TypeScript).
- **Decision & justification:** Use the minimal fields — "потому что он сразу покрывает потребности карточки и корзины без лишних полей, а при подключении конкретного источника данных тип всегда можно аккуратно расширить под реальные нужды интерфейса".
- **Concepts explained:** Keep the domain model focused on fields currently consumed; add fields when the interface needs them.
- **TODO:** Choose the product-data source in a later step.

## 2026-12-05 — Product data source and loading UI

- **Did:** Selected the product-loading source and loading presentation for the first implementation slice.
- **Options considered:** FakeStore API versus local `products.json`; for loading UI, skeletons, a text state, or deferring it. Criteria were real asynchronous behavior, predictable tests, data availability, and useful feedback while requests are pending. Reading: `docs/TASK.md` and `docs/state-management.md` (Zustand async updates).
- **Decision & justification:** FakeStore API with skeleton placeholders — "Реальный API лучше проверяет асинхронный store и обработку состояний загрузки, а skeletons дают странице ясную обратную связь и не заставляют пользователя читать повторяющийся текст".
- **Concepts explained:** The products store owns `items`, `status`, and `error`; a fetch action updates loading/success/error states while the UI subscribes selectively to only the state it renders.
- **TODO:** Implement the typed products store, fetch flow, skeleton/list UI, and focused store/component tests.

## 2026-12-05 — Cart store behavior and persistence

- **Did:** Implemented the persisted cart store, quantity actions, derived count/total selectors, and focused store tests.
- **Options considered:** Zustand `persist` middleware or custom `localStorage` serialization/hydration; for quantity changes, remove at zero or reject values below one, and increment or leave unchanged when adding an existing item. Criteria were code size, synchronization/hydration control, predictable UI behavior, and keeping valid cart state. Reading: `docs/state-management.md` → Zustand guides and the official Persist middleware documentation.
- **Decision & justification:** Use Zustand `persist`; adding an existing product increments quantity, setting quantity to zero removes it, and negative quantities are ignored — "Сохранение (`persist` middleware): меньше шаблонного кода и готовая синхронизация/гидратация `localStorage` без ручных обработчиков. Количество (добавление увеличивает; 0 удаляет; отрицательное запрещено): интуитивная работа кнопок «Добавить» и «−» в UI и защита состояния от некорректных значений."
- **Concepts explained:** Persist middleware hydrates the store from browser storage; cart totals are derived from normalized cart entries and catalog data. The student explained that a missing product price makes the total unavailable (`null`) rather than safely returning a number.
- **TODO:** Connect cart actions and summary selectors to the UI in a later implementation slice.

## 2026-12-05 — Theme Context implementation

- **Did:** Implemented the light/dark Theme Context, top control, persisted theme selection, and whole-app theme styles.
- **Options considered:** A provider with `localStorage` and a light fallback, a provider backed only by browser storage, or an in-memory provider. Criteria were reload persistence, predictable initial state, testability, and keeping the theme outside Zustand. Reading: `docs/context-api.md` and `docs/TASK.md` Feature 5.
- **Decision & justification:** State + localStorage with a light default — "Тему выбирает пользователь и она должна сохраняться после перезагрузки, при этом светлая тема нужна как понятный дефолт; системная тема откладывается". The choice was recorded through the implementation decision gate.
- **Concepts explained:** React Context owns the low-frequency theme value and exposes it through a typed hook; an effect applies the theme attribute and persists the choice, while Zustand remains responsible for frequently-changing domain state.
- **TODO:** Add RTL coverage for the provider and toggle, then verify focused tests and the full build.

## 2026-12-05 — Navigation and app shell

- **Did:** Selected the routing structure for the catalog and cart pages before implementation.
- **Options considered:** `BrowserRouter` with a `Layout` and `Outlet`, `createBrowserRouter` with `RouterProvider`, or `HashRouter`; criteria were a shared app shell, nested pages, Vite deployment behavior, RTL/Playwright testability, and future route growth. Reading: `docs/router.md`.
- **Decision & justification:** `createBrowserRouter` + `RouterProvider` — "Конфигурация через `createBrowserRouter` и `RouterProvider` удобна тем, что объединяет общий layout с `<Outlet/>` для `/` и `/cart` в единую схему маршрутов, упрощает тестирование навигации в RTL и Playwright и легко масштабируется при добавлении новых страниц."
- **Concepts explained:** An object route configuration maps URLs to elements and keeps shared navigation/header/theme behavior in one layout; `<Outlet>` renders the active child route.
- **TODO:** Add the React Router dependency, implement `/` and `/cart` with a persistent cart summary, and update component/E2E coverage.

## 2026-12-05 — Navigation and app shell implementation

- **Did:** Added `createBrowserRouter` routes for the products and cart pages, a shared `AppLayout`, header navigation, persistent cart summary, product add buttons, and cart quantity/remove controls.
- **Options considered:** The implementation used the already logged `createBrowserRouter` + `RouterProvider` choice; no additional routing architecture alternative was introduced.
- **Decision & justification:** Implemented the logged choice — the route configuration keeps the header, theme control, and cart summary persistent across `/` and `/cart`, while `<Outlet>` renders the active page.
- **Concepts explained:** `AppLayout` owns shared shell UI, child routes are rendered through `Outlet`, and the cart summary reads focused Zustand selectors while remaining visible across navigation.
- **TODO:** Expand Playwright journeys and unit coverage for cart quantity changes and theme persistence if needed.

## 2026-12-05 — Cart summary component

- **Did:** Planned the shared cart summary presentation and the component boundary for the app shell.
- **Options considered:** Compact header summary, sticky flyout with expandable cart contents, or deferring the choice. Criteria: visibility, persistence across navigation, implementation simplicity, and testability. Reading: `docs/TASK.md` Feature 4 and the existing app shell.
- **Decision & justification:** Header summary — "Простота и постоянная видимость суммарного количества и итоговой суммы на всех страницах".
- **Concepts explained:** A header summary can subscribe to cart and product selectors but remain independent of route content, keeping its UI visible while `Outlet` changes pages.
- **TODO:** Extract the summary into a focused component, add RTL coverage, and run the existing validation suite.

## 2026-12-05 — Playwright journey scope and organization

- **Did:** Selected the E2E journey grouping, spec-file organization, and product-data strategy.
- **Options considered:** Four independent tests, two grouped cart/theme journeys, or one combined journey; one spec file or separate cart/theme files; intercepted product API or the live FakeStore API. Criteria were independent failures, discoverability, stable runs, and user-visible behavior. Reading: `docs/README.md` → E2E scope & structure, `docs/TASK.md` → Feature 9, and Playwright documentation on tests and network mocking.
- **Decision & justification:** Four independent tests in `e2e/cart.spec.ts` and `e2e/theme.spec.ts`, with fixed products returned through `page.route` — "Четыре независимых теста, разнесённые по доменным файлам `e2e/cart.spec.ts` и `e2e/theme.spec.ts`, упрощают поиск проверок и исключают каскадные падения при сбое одного сценария. Перехват запросов к API через `page.route` с фиксированными товарами обеспечивает стабильный запуск без зависимости от сети, сохраняя проверку реального пользовательского поведения в браузере".
- **Concepts explained:** Network interception can make browser tests independent of external service availability while still exercising the rendered UI and user interactions.
- **TODO:** All selected journeys are implemented below; the full E2E, lint, and format checks pass.

## 2026-12-05 — Playwright add-to-cart journey

- **Did:** Added an isolated cart journey using a fixed API response; it verifies the header summary and cart item after navigation. `pnpm e2e -- e2e/cart.spec.ts` passes against the built app.
- **Options considered:** Followed the logged choice of independent domain-based tests and mocked products; the scenario follows the student's Given/When/Then plan.
- **Decision & justification:** Implemented the planned flow — begin with an empty cart, add `Classic Tee`, verify count and total, then confirm the item and quantity on `/cart`.
- **Concepts explained:** Playwright strict locators fail when a query matches multiple elements; `{ exact: true }` narrows the quantity label to the intended element.
- **TODO:** Quantity and navigation journeys are recorded below; the complete E2E suite passes.

## 2026-12-05 — Playwright cart quantity journey

- **Did:** Added an independent quantity journey covering increment, decrement, and removal at zero; both cart tests pass against the built app.
- **Options considered:** Followed the selected isolated-test and mocked-product strategy; the student planned the user actions and expected quantity/total values.
- **Decision & justification:** Implemented the student's specified sequence `1 → 2 → 1 → empty` and the visible quantity/total assertions from their Given/When/Then plan.
- **Concepts explained:** Assertions cover both the item quantity and the derived count/total shown in the cart summary and page.
- **TODO:** Navigation and theme journeys are recorded below; the complete E2E suite passes.

## 2026-12-05 — Playwright navigation-persistence journey

- **Did:** Added an independent route-navigation journey that verifies the cart summary and item remain unchanged across `/` → `/cart` → `/` → `/cart`; all three cart journeys pass against the built app.
- **Options considered:** Followed the selected independent domain-based tests and mocked-product strategy; used the route sequence and expected values from the student's plan.
- **Decision & justification:** Implemented the specified navigation sequence and checks for `Classic Tee`, quantity `1`, and `$25.00`.
- **Concepts explained:** The journey verifies shared store state remains visible through route changes without coupling the assertion to Zustand internals.
- **TODO:** The theme journey and final validation are recorded below.

## 2026-12-05 — Unit testing strategy

- **Did:** Selected the unit-test coverage approach for stores, Context, and components.
- **Options considered:** isolated store/context/component tests, integration-heavy RTL tests through the app and router, or a mixed strategy; criteria were the 80% statement coverage bar, user-visible behavior, isolation of fetch/localStorage/router dependencies, and maintainability. Reading: `docs/README.md` → Unit testing strategy and the Vitest/RTL documentation.
- **Decision & justification:** Смешанная стратегия — "потому что изолированные тесты стора, селекторов и темы дают быстрое и надёжное покрытие ветвлений, а интеграционные RTL-тесты через роутер проверяют реальные пользовательские сценарии без привязки к деталям реализации".
- **Concepts explained:** Store and Context tests validate state transitions and propagation with focused setup; RTL component tests verify interactions and rendered output; app-level tests combine routing, Zustand, fetch, and theme behavior.
- **TODO:** Add focused component tests for product cards/list, cart summary/page, and theme toggle/useTheme guard, then run unit tests and coverage.

## 2026-12-05 — Unit test coverage

- **Did:** Added RTL component tests for ProductCard, CartSummary, and CartPage, plus a useTheme guard test.
- **Options considered:** The implementation followed the already logged mixed testing strategy; no additional testing architecture alternative was introduced.
- **Decision & justification:** Implemented the logged mixed strategy — store and selector tests remain isolated, while component tests verify rendering and interactions and app tests retain route-level integration coverage.
- **Concepts explained:** Focused setup resets Zustand state and localStorage between tests, so persistence and cross-test state leaks do not affect assertions; RTL queries verify accessible headings, labels, buttons, and rendered values.
- **TODO:** Keep coverage and tests green when future components or store branches are added.

## 2026-12-05 — Playwright theme assertions

- **Did:** Selected the observable behavior and sequence for the theme journey.
- **Options considered:** Assert the toggle label only, or assert the label plus computed page/card colors; criteria were visible behavior and resilience to style changes. Reading: `docs/README.md` → E2E scope & structure and the Playwright assertions documentation.
- **Decision & justification:** Check the button label and that computed page/card styles change, reload to verify the theme persists, then toggle back — "Проверка подписи кнопки вместе с изменением вычисленных цветов фона страницы и карточки подтверждает реальный визуальный эффект для пользователя, оставаясь устойчивой к редизайну за счёт сравнения самого факта смены стилей без жёсткой привязки к оттенкам."
- **Concepts explained:** Computed-style assertions can verify a visual state transition without hard-coding color values.
- **TODO:** Implemented and validated in the following entry.

## 2026-12-05 — Playwright theme journey

- **Did:** Added an isolated theme test that verifies the toggle label, changed computed page/card backgrounds, persistence after reload, and return to the original styles.
- **Options considered:** Followed the selected separate theme spec and mocked-product strategy, with label plus computed-style assertions.
- **Decision & justification:** Implemented the selected assertion plan without hard-coding color values.
- **Concepts explained:** Comparing before/after computed styles tests visible theme effects without coupling the test to specific shades; comparing styles after reload checks persistence.
- **TODO:** Full validation completed: `pnpm e2e` (5 passed), `pnpm lint`, and `pnpm format`.

## 2026-12-05 — User-friendly product loading error

- **Did:** Replaced raw fetch error details with a neutral user-facing message and added coverage for HTTP and network failures.
- **Options considered:** Mention a possible internet connection problem or use a neutral failure message; criteria were whether the cause can be determined reliably and consistency with the English UI. Reading: `docs/TASK.md` and the current fetch/error flow in `src/domains/products/store.ts` and `src/domains/products/ProductList.tsx`.
- **Decision & justification:** Use a neutral English message — "Используем нейтральную фразу чтобы применять при разных ошибках".
- **Concepts explained:** Technical exceptions can expose implementation details and may not identify the real cause of a failed request.
- **TODO:** Focused tests (5 passed), `pnpm lint`, and `pnpm format` all pass.

## 2026-12-05 — Product-card cart feedback

- **Did:** Added an in-card cart status and accessible − / + quantity controls; reaching zero returns the card to “Add to cart”.
- **Options considered:** An inline card status or a temporary toast; a quantity stepper or a separate “add another” control. Criteria were feedback visibility, keyboard/screen-reader accessibility, and how clearly the current quantity is shown. Reading: `docs/TASK.md` → Feature 3 and `docs/state-management.md` → Zustand; existing cart behavior is recorded above.
- **Decision & justification:** Inline card status with a quantity stepper (− / +) — "Для пользователя важно понимать какой товар из каталога уже есть в корзине и иметь возможность добавить еще".
- **Concepts explained:** The semantic `output` element exposes the quantity as status; a focused Zustand selector lets each card react to its own product quantity.
- **TODO:** None. Focused RTL tests, lint, formatting, and production build pass.

## 2026-12-05 - Cart action notifications

- **Did:** Recorded the notification approach for adding and removing cart items.
- **Options considered:** A temporary toast in the corner; a persistent status line; a native alert. Criteria included keeping feedback noticeable without cluttering quantity changes.
- **Decision & justification:** Temporary toasts for add, remove, and quantity reaching zero. In the student's own words: "Используем чтобы уведомлять пользователя о больших действиях, но не мешать при изменении количества."
- **Concepts explained:** Toast feedback is ephemeral UI state, so it can live in a dedicated provider rather than the persisted cart store.
- **TODO:** Implement the notification provider and wire it to only the relevant cart actions.

## 2026-12-05 - Smoother cart notifications

- **Did:** Changed cart toast transitions to fade and move smoothly when appearing and disappearing.
- **Options considered:** CSS opacity/transform transition; CSS keyframes; staged enter/exit animation. Criteria included keeping the effect visible without complicating the provider.
- **Decision & justification:** CSS opacity/transform transition with a 250 ms duration. In the student's own words: "пользователь должен иметь возможность щаметить анимацию и обратить внимание на уведомление".
- **Concepts explained:** A two-state toast lifecycle needs a leaving state before unmounting so the exit transition has time to render.
- **TODO:** Verify that repeated notifications restart the transition correctly.

## 2026-12-05 - Product image loading indication

- **Did:** Added a loading state and skeleton placeholder for product photos in the product card; refined the visual skeleton to include a shimmer, image placeholder, and “Loading image…” label after user feedback.
- **Options considered:** A skeleton placeholder in the image area, a spinner overlay, or no indicator; criteria were layout stability, visible feedback during loading, and testability. Reading: existing product-card loading flow and CSS patterns in `src/domains/products/ProductCard.tsx` and `src/App.css`.
- **Decision & justification:** Skeleton placeholder — "Чтобы показать пользователю момент закрузки фото отдельно от основной информации".
- **Concepts explained:** Component state tracks whether the `<img>` load event completed; the visual skeleton is hidden and the image becomes visible once loading finishes or fails, while a screen-reader-only progress indicator describes the loading state.
- **TODO:** None.

## 2026-12-05 — Minimal shop styling

- **Did:** Refined the shared page, header, product-card, cart-row, loading, focus, and mobile styles while preserving the existing components and behavior.
- **Options considered:** Clean/minimalist, bold modern-store, and dark premium visual directions; criteria were readability, visual restraint, reusable CSS tokens, and mobile adaptation.
- **Decision & justification:** Clean/minimalist — "Нужен аккуратный и не перегруженный магазин".
- **Concepts explained:** CSS variables provide consistent light/dark surfaces and accents; transitions, hover/focus states, restrained shadows, and responsive breakpoints improve polish without changing app behavior.
- **TODO:** Inspect the result in light/dark modes and at desktop/mobile widths, then adjust only any visual regressions found.

## 2026-12-05 — Theme switcher design

- **Did:** Replaced the text button with a visual switch that shows the selected theme and exposes its state to assistive technology.
- **Options considered:** A switch control with a track and thumb, or a segmented control with separate Light/Dark options; criteria were quick recognition of the selected state, clarity without extra explanation, and keyboard accessibility. Reading: `docs/context-api.md` → Understanding Context API and `docs/TASK.md` → Feature 5.
- **Decision & justification:** Visual switch — "сразу видно будет какой вариант выбран".
- **Concepts explained:** The switch keeps a stable accessible name and exposes its on/off state through `aria-checked`; its visible label and thumb position indicate the selected theme.
- **TODO:** None. Focused RTL and Playwright tests, build, formatting, and lint pass; lint reports only existing warnings in unrelated files.

## 2026-12-05 — Product-card action alignment

- **Did:** Changed product cards to a column layout and used available vertical space to align prices and cart actions at the bottom without truncating titles.
- **Options considered:** Reserve a fixed title area or place card content in a column and align actions at the bottom; criteria were preserving full titles, consistent action placement within each grid row, and responsive behavior. Reading: existing structure in `src/domains/products/ProductCard.tsx` and styles in `src/App.css`.
- **Decision & justification:** Bottom-align card actions — "чтобы всегда выводить полное название и не обрезать его".
- **Concepts explained:** A flex column can use available vertical space to keep trailing content aligned without truncating the title.
- **TODO:** Inspect the result at desktop and mobile widths.

## 2026-12-05 — Extracting cart item row

- **Did:** Extracted `CartItemRow` into `src/pages/CartItemRow.tsx`; `CartPage` now composes the row component.
- **Options considered:** Keep `CartItemRow` in `CartPage.tsx` or extract it to `src/pages/CartItemRow.tsx`; criteria were responsibility boundaries, readability of the page, and potential reuse. Reading: existing component boundary in `src/domains/products/ProductCard.tsx`.
- **Decision & justification:** Extract to `CartItemRow.tsx` — "разделяем чтобы иметь возможность переиспользовать при расширении".
- **Concepts explained:** A separate component file can keep a page focused on composing the cart view while allowing the row to evolve independently.
- **TODO:** None. Focused cart tests, formatting, and production build pass; lint reports only existing warnings in unrelated files.

## 2026-12-05 — Separating cart selectors

- **Did:** Moved `selectCartItemCount` and `selectCartTotal` to `src/domains/cart/selectors.ts`; updated the page, summary, and test imports.
- **Options considered:** Keep selectors in `store.ts`, move them to `src/domains/cart/selectors.ts`, or place them in shared utilities. Criteria were responsibility boundaries, domain ownership, discoverability, and testability. Reading: `docs/state-management.md` → Zustand selectors and state organization; existing coverage in `src/domains/cart/store.test.ts`.
- **Decision & justification:** Move to `src/domains/cart/selectors.ts` — "мы сможем разделить ответственность между файлами, но и держать функции рядом".
- **Concepts explained:** Selectors are pure derived-data functions; keeping them in the cart domain separates derivation from store setup without spreading cart-specific logic into global utilities.
- **TODO:** None. Focused cart tests, formatting, and production build pass; lint reports only existing warnings in unrelated files.

## 2026-12-05 — Cart navigation assertion

- **Did:** Corrected the products-page assertion in the navigation-persistence E2E journey to check the in-cart status after returning from the cart.
- **Options considered:** Assert the in-cart status and both quantity controls, or assert only the in-cart status; criteria were explicitly covering the expected visible state while keeping this journey focused. Reading: `docs/README.md` → E2E scope & structure and the existing cart navigation scenario.
- **Decision & justification:** Assert only the status — "для проверки добавления в корзину достаточно только надписи".
- **Concepts explained:** Adding an item switches its product card from the add button to the quantity stepper; the navigation journey should expect the card's current state.
- **TODO:** None. Focused cart tests and all 5 Playwright E2E tests pass against the production build.

## 2026-12-05 — Lint warning refactor

- **Did:** Extracted product-card image/cart-action components and notification output, and grouped the product-card tests by behavior.
- **Options considered:** Extract focused UI components/render helpers, or move behavior into hooks/helpers while keeping JSX more cohesive; split the long test suite into smaller groups and share cleanup. Criteria were readability, clear responsibilities, and unchanged behavior. Reading: `docs/README.md` → testing references and `docs/state-management.md` → Zustand selectors and state organization.
- **Decision & justification:** Extract UI components and group tests — "улучшим читаемость сохранив ожидаемое поведение".
- **Concepts explained:** Smaller component boundaries help keep each function focused; test grouping keeps related behavior understandable without changing coverage.
- **TODO:** None. `pnpm lint`, `pnpm format`, `pnpm build`, and the focused ProductCard tests pass.

## 2026-12-05 — Separate product-card components

- **Did:** Moved `ProductCardImage` and `ProductCardActions` into separate files in the products domain.
- **Options considered:** Keep both components in `ProductCard.tsx` or place each in its own file; criteria were the previously selected modular structure, separation of responsibilities, and discoverability. Reading: existing `src/pages/CartItemRow.tsx` extraction and the modular project structure decision above.
- **Decision & justification:** Separate files — "ведь мы договаривались так".
- **Concepts explained:** Feature-domain folders can keep closely related components together while each component has its own file and responsibility.
- **TODO:** None. `pnpm lint`, `pnpm format`, `pnpm build`, and the focused ProductCard tests pass.

## 2026-12-05 — Separate notification output

- **Did:** Moved `NotificationOutput` into `src/contexts/notifications/NotificationOutput.tsx`; `NotificationContext.tsx` now imports and composes it.
- **Options considered:** Keep `NotificationOutput` in `NotificationContext.tsx` or extract it to a sibling file; criteria were separation of responsibilities and consistency with the separate product-card components.
- **Decision & justification:** Separate file — "выносите компоненты в отдельные файлы согласно уже выбранной структуре".
- **Concepts explained:** A provider can own notification state and timing while a focused presentation component owns the notification markup and leaving-state class.
- **TODO:** None. `pnpm lint`, `pnpm format`, `pnpm build`, and the focused ProductCard tests pass.

## 2026-12-05 — Centralized source structure

- **Did:** Reorganize the source tree so pages contain only route-level components, shared page components are grouped under `src/components`, Context providers stay under `src/contexts`, and stores live centrally under `src/stores`.
- **Options considered:** Central `src/stores` with `cart/` and `products/` subfolders, with store/type/selector siblings; one file per store under `src/stores`; or keep stores in feature/domain folders. Criteria were separation of responsibilities, discoverability, co-location of related store modules, and keeping UI components out of store folders.
- **Decision & justification:** Subfolders `cart/` and `products/` — "разделение сохранит типы и селекторы рядом с соответствующим store".
- **Concepts explained:** Page modules should compose page-specific UI, reusable or section components belong in `src/components`, Context modules belong in `src/contexts`, and Zustand stores plus their domain types/selectors belong in `src/stores`.
- **TODO:** Update all imports, run unit tests, lint, format, build, and E2E validation after the file moves.

## 2026-12-05 — Cart reload E2E scenario

- **Did:** Added a separate Playwright test that adds a product, opens the cart, reloads the page, and verifies the product, quantity, and total are restored.
- **Options considered:** Add a separate reload test or extend the existing navigation-persistence test; criteria were failure isolation, clarity of failure causes, and repeated setup. Reading: `docs/README.md` → E2E scope & structure and `docs/TASK.md` → Features 7 and 9.
- **Decision & justification:** Separate test — "чтобы не портить уже существующий тест".
- **Concepts explained:** Route navigation keeps the running app instance; `page.reload()` verifies that persisted state is restored after a full page load.
- **TODO:** None. Focused cart E2E tests (4 passed), `pnpm lint`, and `pnpm format` pass.

## 2026-12-05 — Choosing branch-specific Netlify deployment

- **Did:** Chose a branch-to-site deployment model, starting with `state-management-solution` for the current shop.
- **Options considered:** One selected branch deploying to one Netlify site, or multiple project branches mapped to separate Netlify sites; criteria were project isolation, the number of site IDs/secrets, and how new projects would be added. Reading: `docs/TASK.md` notes the task branch; deployment is outside its requirements.
- **Decision & justification:** Map project branches to separate sites, starting with `state-management-solution` — "чтобы можно было смотреть превью разных проектов".
- **Concepts explained:** A workflow can restrict deployment to selected branches; a branch-to-site mapping keeps each project's Netlify destination separate.
- **TODO:** Workflow uses a branch-named GitHub Environment; configure its GitHub/Netlify credentials.

## 2026-12-05 — Isolating branch deployment configuration

- **Did:** Chose GitHub Environments to hold each branch's Netlify deployment settings.
- **Options considered:** A GitHub Environment per branch, an explicit branch-to-site mapping in one workflow, or one workflow per branch; criteria were configuration duplication, ease of adding branches, and secret isolation. Reading: GitHub Actions Environments and Netlify CLI deploy documentation.
- **Decision & justification:** Use a GitHub Environment per branch — "отсутствие дублирования конфигурации и простота подключения новых веток" with "изоляция секретов".
- **Concepts explained:** Environment-scoped secrets are available to jobs that target that GitHub Environment.
- **TODO:** Production-on-push behavior is implemented; add and verify the branch's GitHub Environment secrets.

## 2026-12-05 — Setting deployment context and trigger

- **Did:** Chose production deployment after pushes to explicitly listed project branches.
- **Options considered:** Netlify draft previews or production deploys; automatic push triggers or manual `workflow_dispatch`; criteria were whether the URL is the project's permanent public version, update convenience, and avoiding unintended deployments. Reading: Netlify deploy contexts.
- **Decision & justification:** Use `--prod` on push to allowlisted branches with a matching GitHub Environment — "обновляет актуальную версию проекта по её постоянному основному URL"; the allowlist avoids deployments from unrelated branches.
- **Concepts explained:** `--prod` updates the production deploy for the targeted Netlify site; the branch allowlist limits which pushes can start deployment.
- **TODO:** The workflow is in place; set `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` in the branch's GitHub Environment and verify the first deployment.

## 2026-12-05 — Integrating deployment with CI

- **Did:** Added a Netlify production deployment job to the existing CI workflow for `state-management-solution`, gated on successful `check` and `e2e` jobs; documented branch onboarding and required Environment secrets in `README.md`.
- **Options considered:** Add a deploy job to the existing CI with `needs: [check, e2e]`, or use a separate workflow that waits for CI; criteria were cross-workflow artifact/status complexity, pipeline maintainability, and deployment only after successful checks. Reading: GitHub Actions job dependencies and `workflow_run`.
- **Decision & justification:** Use a deploy job in the existing CI — "гарантия деплоя только после зелёных проверок того же запуска" and one simpler pipeline.
- **Concepts explained:** `needs` gates deployment on the named jobs from the same workflow run; the job-level branch condition acts as the deployment allowlist.
- **TODO:** Add the branch-matching GitHub Environment and its `NETLIFY_AUTH_TOKEN` / `NETLIFY_SITE_ID` secrets, then push to trigger and verify a production deploy.

## 2026-12-05 — Allowing Netlify CLI build scripts

- **Did:** Scoped pnpm build-script approvals for `esbuild` and `unix-dgram` to the `pnpm dlx` deployment command.
- **Options considered:** Approve these packages per `dlx` invocation or add persistent project-wide permissions; criteria were how broadly and how long the permissions should apply. Reading: pnpm [`dlx`](https://pnpm.io/cli/dlx) and [`approve-builds`](https://pnpm.io/cli/approve-builds).
- **Decision & justification:** Per-command approval — "netlify-cli и его транзитивные зависимости (unix-dgram, esbuild из CLI) нужны исключительно в момент разового запуска pnpm dlx на шаге деплоя и не являются постоянными зависимостями самого проекта; закреплять их в pnpm-workspace.yaml на уровне всего репозитория избыточно и расширяет права на выполнение postinstall-скриптов для всех установок проекта".
- **Concepts explained:** `pnpm dlx` installs packages in a temporary environment; `--allow-build` grants build-script permission for that invocation.
- **TODO:** Confirm the deploy job succeeds in GitHub Actions.

## 2026-12-05 — Selecting the Netlify CLI executable

- **Did:** Named `netlify-cli` explicitly as the package and `netlify` as its executable in the deploy command.
- **Options considered:** Use the `netlify` or `ntl` binary exposed by the package; criteria were which executable matches the existing deploy invocation. Reading: `pnpm help dlx` and the `ERR_PNPM_DLX_MULTIPLE_BINS` error guidance.
- **Decision & justification:** Use `netlify`, as the deployment command already invokes `netlify deploy`.
- **Concepts explained:** When a `dlx` package exposes multiple binaries, pnpm needs both the package (`--package`) and an explicit executable name.
- **TODO:** Confirm the deploy job succeeds in GitHub Actions.
