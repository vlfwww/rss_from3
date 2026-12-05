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
