# Architecture Overview

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL via Supabase
- **Auth:** Supabase Auth
- **State:** Zustand (cart, wishlist)
- **Validation:** Zod
- **Charts:** Recharts
- **Monitoring:** Sentry
- **Analytics:** PostHog
- **Deployment:** Hostinger VPS + PM2 + Nginx + Cloudflare

## Key Decisions

### Server Components by Default
All pages are Server Components unless they need interactivity (forms, cart, animations). Client components are marked with `"use client"` and kept minimal.

### Feature-Based Structure
Business logic lives in `features/` directories:
```
features/auth/     — AuthContext, AuthGuard, hooks
features/cart/     — Zustand store, cart service
features/product/  — Filter hooks, utilities
features/wishlist/ — Zustand store
```

### Services Layer
External integrations in `services/`:
```
services/supabase/     — Client, server, admin Supabase clients
services/product.service.ts
services/order.service.ts
services/user.service.ts
services/payment.service.ts
services/analytics.service.ts
```

### Route Groups
```
(public)/   — Navbar + Footer layout, no auth required
(auth)/     — Centered layout for login/register
(protected)/— AuthGuard wrapper, requires session
admin/      — Sidebar layout, requires admin role
```

## Data Flow
1. Static data: `lib/data/products.ts` (9 hardcoded products)
2. Dynamic data: Supabase queries via services layer
3. Auth state: Supabase session ↔ AuthContext → Zustand stores
4. Cart: Zustand (client) ↔ Supabase (sync on login)
