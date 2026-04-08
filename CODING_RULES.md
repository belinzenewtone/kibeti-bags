# CODING_RULES.md

These are the non-negotiable coding rules for this repository.

All AI agents and contributors must follow them.

---

## 1. General Development Standard

Code must be:
- production-minded
- readable
- modular
- typed
- maintainable
- safe for future iteration

Do not optimize for speed of generation at the expense of structure.

---

## 2. Language and Framework Rules

Use:
- TypeScript everywhere possible
- Next.js App Router
- React Server Components by default
- Client Components only when necessary
- Tailwind CSS for styling
- shadcn/ui where appropriate
- Prisma for database access
- Zod for validation

Do not introduce other frameworks or alternate architectural styles unless explicitly requested.

---

## 3. Server-First Rule

Prefer server-side solutions.

Use server components unless there is a clear need for:
- interactivity
- browser-only APIs
- local UI state
- optimistic interactions

Do not make pages client components by default.

---

## 4. File Size and Complexity Rule

Avoid giant files.

Targets:
- components: preferably under 200 lines
- route handlers: preferably under 150 lines
- service files: keep focused on one domain
- page files: mostly composition, not business logic

If a file grows too large, split it by responsibility.

---

## 5. Separation of Concerns Rule

Keep these concerns separate:

- UI rendering
- validation
- business logic
- database access
- third-party integrations
- authorization

Do not mix all of them into one file.

Preferred structure:
- UI in `components`
- page composition in `app`
- validation in `lib/validations`
- DB access in `server/queries` or service layer
- business workflows in `server/services`
- provider integrations in `lib/mpesa`, `lib/supabase`, etc.

---

## 6. Validation Rule

All external input must be validated with Zod.

Validate:
- form submissions
- URL params if needed
- admin mutations
- payment callbacks
- cron-triggered request payloads
- query parameters for filters/search when applicable

Never trust raw request payloads.

---

## 7. Type Safety Rule

Use strong types everywhere.

Requirements:
- explicit enums for statuses
- shared domain types
- typed Prisma access
- typed function inputs/outputs where useful
- no overuse of `any`
- no untyped external response parsing

Use narrow types and meaningful names.

---

## 8. Status and Enum Rule

Use centralized enums/constants for:

- ProductStatus
- OrderType
- PaymentStatus
- OrderStatus
- ReservationStatus
- RefundStatus
- NotificationType

Do not scatter magic strings across the codebase.

---

## 9. Business Logic Rule

Critical business logic must live on the server.

This includes:
- product state transitions
- order creation
- reservation creation
- payment success handling
- reservation expiry
- refund-state changes
- admin-only actions

Never place critical state transitions only in frontend code.

---

## 10. Atomicity Rule

When a workflow changes multiple records, use safe transactional logic.

Examples:
- creating order + order items + payment event
- reservation payment success + reservation record + product status update
- reservation expiry + product release + notification creation
- admin action that changes core state and logs audit entry

Use Prisma transactions where appropriate.

---

## 11. Idempotency Rule

Any workflow that may be retried or called multiple times must be idempotent.

Must be idempotent:
- M-Pesa callback handler
- payment verification logic
- cron expiry jobs
- retryable admin actions if they affect payment/reservation state

Repeated calls must not corrupt state.

---

## 12. Route Handler Rule

Keep route handlers thin.

A route handler should:
- parse request
- validate input
- check authorization if needed
- call service logic
- return response

Do not place large business workflows directly in route handlers.

---

## 13. Service Layer Rule

Complex workflows must live in service modules.

Examples:
- `createDirectPurchaseOrder`
- `createReservationDeposit`
- `handleMpesaCallback`
- `expireReservations`
- `markReservationCompleted`
- `createAdminNotification`

Services should be testable and focused.

---

## 14. Query Layer Rule

Use a query layer or well-structured data-access helpers for repeated read logic.

Examples:
- dashboard stats queries
- product listing queries
- reservation list queries
- order detail queries
- notification queries

Do not duplicate the same Prisma queries across many files.

---

## 15. Auth Rule

Only admin auth exists.

Requirements:
- protect all admin pages
- protect all admin mutations
- check auth server-side
- do not rely on hidden buttons only
- centralize auth helpers

Do not implement customer auth.

---

## 16. Error Handling Rule

Handle errors clearly and safely.

Requirements:
- return helpful user-facing messages where appropriate
- log server errors meaningfully
- do not leak secrets or stack traces to users
- use typed safe parsing
- handle not-found and invalid-state cases gracefully

---

## 17. Logging and Audit Rule

Create audit logs for important admin actions.

Audit examples:
- product created
- product updated
- product archived
- product status changed
- reservation manually adjusted
- refund state updated

Use structured metadata when useful.

---

## 18. Notification Rule

Admin notifications are first-class data, not ad hoc UI messages.

Create notifications in the database for key events:
- new direct order
- new reservation
- expiring reservation
- expired reservation
- payment failure
- refund pending
- refund processed

Keep creation of notifications close to the business event.

---

## 19. Styling Rule

Use Tailwind consistently.

Rules:
- use design tokens from the approved palette
- avoid random inline styles
- avoid ad hoc color drift
- use reusable UI patterns
- keep visual consistency across storefront and admin

Do not introduce:
- purple gradients
- neon highlights
- glassmorphism
- random blob decorations
- mismatched component styles

---

## 20. Component Design Rule

Components must be:
- small
- composable
- predictable
- reusable

Prefer:
- presentational components with clear props
- container/page composition above them
- reusable status badges, cards, tables, forms, and layout shells

Do not create giant mega-components.

---

## 21. Form Rule

All forms must:
- use validation
- show errors clearly
- handle loading states
- prevent duplicate submission where necessary
- surface success/failure cleanly
- keep mobile UX strong

Examples:
- checkout form
- reservation form
- admin product form
- admin settings form

---

## 22. Accessibility Rule

Must include:
- semantic HTML
- label associations
- keyboard-accessible controls
- sufficient contrast
- focus states
- alt text support for images

Do not sacrifice usability for visual style.

---

## 23. Image Upload Rule

Admin image upload must:
- validate file type
- validate file size
- upload to Supabase Storage
- store DB metadata
- support multiple images
- support sort order
- support alt text

Do not leave image upload as placeholder logic if storage is already integrated.

---

## 24. Performance Rule

Optimize reasonably for performance.

Prefer:
- server rendering where appropriate
- optimized images
- limited unnecessary client JS
- lazy loading when useful
- efficient queries
- paginated admin tables if lists grow

Do not prematurely overengineer, but do not ignore obvious inefficiencies.

---

## 25. UI State Rule

Use client state only where it adds real value.

Examples:
- cart interactions
- modal visibility
- image gallery selection
- small dashboard filters

Do not move core business state into client-only state.

---

## 26. Data Fetching Rule

Prefer:
- server-side data fetching for page data
- isolated client fetching only when needed
- reusable fetch/query functions
- clear loading and empty states

Avoid duplicated fetching logic.

---

## 27. Naming Rule

Use clear names.

Prefer:
- `reservationStatus`
- `paymentStatus`
- `createReservationOrder`
- `expireActiveReservations`
- `AdminNotificationsPanel`

Avoid vague names like:
- `data`
- `info`
- `handler2`
- `tempFn`

Names should reflect business meaning.

---

## 28. Comment Rule

Write comments only where they add real value.

Use comments for:
- non-obvious business constraints
- gateway quirks
- idempotency reasons
- tricky transactional logic

Do not over-comment obvious code.

---

## 29. Reusability Rule

Before adding new code, check whether the logic should be shared.

Shared areas:
- status badges
- section headers
- dashboard cards
- validation schemas
- route auth checks
- notification creation
- audit log creation

Do not duplicate logic when a shared abstraction is justified.

---

## 30. Page Composition Rule

Pages should mainly:
- fetch data
- compose sections
- pass props to components

Do not place heavy database logic and UI complexity directly into page files unless very small.

---

## 31. Security Rule

Implement real security basics.

Must include:
- server-side authorization
- safe validation
- safe secret handling
- protected admin routes
- payment callback verification
- safe state transitions
- no secret leakage to client
- no trust in client-only payment results

---

## 32. Environment Variable Rule

Use environment variables for:
- Supabase config
- database connection
- Daraja credentials
- cron secrets
- admin app secrets where required

Never hardcode secrets.
Never expose private secrets in client bundles.

---

## 33. Testing Mindset Rule

Even if full automated tests are not written immediately, code must be structured so it can be tested.

Prefer:
- small pure helpers
- isolated services
- explicit inputs/outputs
- deterministic status transitions

Avoid tightly coupled code that is hard to verify.

---

## 34. Migration Rule

Prisma schema changes must be intentional.

When changing schema:
- keep names clean
- prefer additive safe changes when possible
- update related validation/types/services
- do not leave schema and code inconsistent

---

## 35. Admin UX Rule

Admin is a real operational tool.

Admin pages must optimize for:
- clarity
- speed
- visibility of problems
- actionable statuses
- easy search/filtering

Do not style admin like a flashy landing page.

---

## 36. Storefront UX Rule

Storefront must optimize for:
- product imagery
- product clarity
- smooth browsing
- simple checkout
- clear reserve option
- premium visual identity

Do not clutter storefront with unnecessary widgets.

---

## 37. State Transition Rule

All state transitions must be explicit and valid.

Examples:
- AVAILABLE -> RESERVED
- AVAILABLE -> SOLD
- RESERVED -> SOLD
- RESERVED -> AVAILABLE
- SOLD -> ARCHIVED

Do not allow invalid transitions silently.

If a transition is invalid, reject it clearly.

---

## 38. Completion Rule

A feature is not complete unless it includes:
- UI
- validation
- server logic
- happy path
- error handling
- loading state
- integration with existing states/statuses
- admin visibility where relevant

Do not mark features done when only the UI exists.

---

## 39. Refactoring Rule

When touching old code:
- improve it if clearly needed
- preserve behavior unless intentionally changing it
- avoid broad risky rewrites without reason
- keep consistency with current architecture

---

## 40. Final Standard

Every contribution should satisfy this:

- Is it correct?
- Is it maintainable?
- Is it secure enough for the scope?
- Does it match the approved business logic?
- Does it preserve the visual system?
- Does it make admin management easier?

If not, revise it before considering it done.
