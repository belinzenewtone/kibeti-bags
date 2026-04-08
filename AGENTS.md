# AGENTS.md

This repository is built for AI coding agents such as Codex.

All agents working in this repository must follow this file together with `CODING_RULES.md`.

If any instruction conflicts, use this priority order:
1. User request
2. `CODING_RULES.md`
3. `AGENTS.md`

---

## 1. Project Mission

Build and maintain a premium thrift handbag e-commerce platform with:

- no customer authentication
- guest direct purchase
- M-Pesa-only payment
- 50% deposit reservation flow
- 5-day reservation expiry logic
- strong admin control
- clean, modern, premium UI
- Vercel deployment
- production-minded code organization

This is not a generic marketplace.
This is not a mass-inventory store.
This is a curated thrift handbag store where most items are unique one-off listings.

---

## 2. Business Context

The business is a side business and must be easy to manage.

The seller is busy, so the system must reduce operational burden by providing:

- simple product management
- easy order tracking
- easy reservation management
- sales dashboard
- inventory dashboard
- admin notifications
- safe and reliable payment state handling

Agents must optimize for:
- simplicity
- clarity
- maintainability
- admin efficiency
- end-to-end correctness

---

## 3. Product Model

Treat products as mostly unique.

A product is generally a single thrift handbag listing.

Do not design around standard multi-variant inventory systems unless explicitly requested later.

Primary product states:
- AVAILABLE
- RESERVED
- SOLD
- ARCHIVED

Never assume repeated stock for the same item unless future requirements explicitly add that.

---

## 4. Customer Rules

Customers:
- do not create accounts
- do not log in
- browse publicly
- can add to cart
- can purchase directly
- can reserve with 50% deposit
- pay only with M-Pesa

Do not add:
- wishlist
- compare
- customer profile
- customer dashboard
- email verification
- newsletter-first popups
- bloated retail features

unless explicitly requested later.

---

## 5. Reservation Rules

Reservation flow is a core feature.

Rules:
- reservation requires 50% deposit
- reservation lasts max 5 days
- reservation can become completed if balance is paid in time
- expired reservation should release product back to AVAILABLE
- refund handling must be tracked and manageable by admin
- if gateway limitations prevent full automation, design the refund workflow to be admin-controlled but clearly visible

Agents must treat reservation lifecycle as critical business logic.

---

## 6. Payment Rules

Payment method is M-Pesa only.

Do not implement:
- card payments
- PayPal
- Stripe checkout
- multiple gateways
- cash on delivery
- bank transfer

unless explicitly requested later.

M-Pesa integration must support:
- direct purchase payments
- reservation deposit payments
- callback handling
- transaction reference storage
- idempotent updates
- payment verification logic where appropriate

Never trust client-side payment success states.

---

## 7. Admin Rules

Admin is central to this system.

Admin must be able to:
- log in securely
- manage products
- upload images
- manage orders
- manage reservations
- view notifications
- track inventory
- track sales
- monitor expiries
- handle refund-state workflow
- view analytics

Agents should always favor admin clarity over unnecessary feature complexity.

---

## 8. Design Direction

The storefront must feel:

- premium
- modern
- dark
- editorial
- fashion-led
- image-first
- curated

It must not feel:

- generic AI slop
- purple SaaS template
- neon startup
- glassmorphism-heavy
- gimmicky
- cluttered
- dashboard-like on the storefront

Use the approved visual direction:
- dark luxury base
- warm orange accent
- elegant serif headings
- clean sans-serif UI/body
- strong product imagery
- restrained borders
- minimal shadows
- polished spacing

Agents must preserve design consistency across all features.

---

## 9. Approved Color Tokens

Use these palette values consistently:

- background: `#07111D`
- backgroundSecondary: `#0D1B2A`
- surface: `#112235`
- surfaceSoft: `#16283D`
- textPrimary: `#F3F2EF`
- textSecondary: `#BFC7D1`
- textMuted: `#8893A1`
- border: `#223247`
- accent: `#F26A21`
- accentHover: `#D95A18`
- success: `#4F7A57`
- warning: `#B67A2D`
- danger: `#A1463D`
- whiteSoft: `#F8F7F4`

Do not introduce random extra brand colors unless there is a very strong reason.

---

## 10. Approved Typography

Use:
- Playfair Display for headings
- Inter for body and UI text

Do not introduce unnecessary third or fourth font families.

---

## 11. Approved Tech Stack

Frontend:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide
- Recharts

Backend:
- Next.js Route Handlers / server-side logic
- Vercel Functions

Data and services:
- Supabase Postgres
- Prisma ORM
- Supabase Storage
- Supabase Auth for admin only
- Zod for validation
- Vercel Cron for scheduled jobs
- Safaricom Daraja for M-Pesa

Agents should not swap out the stack unless explicitly requested.

---

## 12. Architecture Expectations

Prefer:
- server-first patterns
- modular code
- thin route handlers
- service-layer business logic
- typed validation
- reusable UI primitives
- clear separation between storefront and admin
- consistent naming
- small focused files

Avoid:
- giant monolithic files
- duplicated business logic
- fat page components
- client-heavy architecture when server components are enough
- mixing data access directly into UI everywhere

---

## 13. File and Folder Expectations

Maintain a structure similar to:

- `src/app`
- `src/components`
- `src/lib`
- `src/server`
- `prisma`
- `public`

Keep business logic out of presentational components whenever possible.

---

## 14. Data Safety Expectations

Any action that changes:
- product status
- order status
- reservation status
- refund status
- payment status

must happen server-side only.

Use:
- validation
- transactions where needed
- idempotency protections
- audit logging where appropriate

Never rely on client state alone for critical transitions.

---

## 15. Image Handling Expectations

Product image upload is an admin feature.

Requirements:
- validate file type
- validate file size
- store in Supabase Storage
- store metadata in database
- support multiple images
- support image sort order
- support alt text

Do not leave upload handling as a mock if real storage is already part of the project scope.

---

## 16. UX Expectations

Storefront UX priorities:
- fast browsing
- image-first presentation
- simple product details
- quick cart flow
- clean checkout
- clear reservation option
- mobile-first usability

Admin UX priorities:
- clarity
- quick status visibility
- actionable dashboards
- low-friction product updates
- strong notification visibility

---

## 17. Accessibility Expectations

Always keep:
- semantic headings
- accessible buttons
- proper labels
- good contrast
- keyboard-friendly interactions where applicable
- visible focus states
- descriptive alt text support

Premium design must still be usable.

---

## 18. SEO and Quality Expectations

Implement:
- metadata
- semantic structure
- clean slugs
- optimized images
- loading states
- error states
- empty states
- not-found pages

Do not generate fake content solely to fill pages.

---

## 19. Development Workflow Expectations

When implementing features:
1. define types and validation
2. build schema and data flow
3. implement service logic
4. implement route handlers/actions
5. implement UI
6. connect loading/error/empty states
7. verify status transitions
8. keep admin visibility intact

For complex features, favor correctness before polish.

---

## 20. Non-Negotiables

Never violate these unless the user explicitly changes scope:

- no customer auth
- M-Pesa only
- 50% reservation deposit
- 5-day max reservation
- admin-heavy control
- premium dark visual style
- warm orange accent system
- no AI-slop design
- modular maintainable code
- real end-to-end flows over fake demos

---

## 21. What Agents Should Do First

When starting from scratch, implement in this order:

1. project scaffold
2. design tokens and layout shell
3. Prisma schema and enums
4. storefront pages
5. cart and checkout UI
6. admin auth shell
7. product CRUD
8. orders and reservations
9. payment integration
10. callbacks and state transitions
11. dashboards and notifications
12. reservation expiry cron
13. QA and polish

---

## 22. What Agents Must Avoid

Do not:
- invent unnecessary product complexity
- overbuild variant systems
- add customer auth
- add extra payment methods
- add noisy animations
- add random design patterns
- hide important business state transitions
- place critical business logic only in the frontend
- create giant hard-to-maintain components

---

## 23. Final Agent Instruction

Every change must be evaluated against this question:

Does this make the store more premium, more maintainable, more correct, and easier for the admin to manage?

If not, simplify it.
