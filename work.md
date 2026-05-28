# 🏗️ PROJECT WORK FILE
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Supabase · Hostinger VPS
**Status:** Active Development
**Last Updated:** 2026-05-27

---

## 📌 QUICK REFERENCE

| Item | Value |
|------|-------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v3 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Analytics/Viz | Graphify (recharts-based or custom) |
| Hosting | Hostinger VPS (Ubuntu 22.04) |
| Process Manager | PM2 |
| Reverse Proxy | Nginx |
| CI/CD | GitHub Actions → SSH deploy |

---

## 🧭 PROJECT OVERVIEW

> Write 2–3 sentences about what this project does and who it's for.
> Example: "An e-commerce storefront for [Brand]. Customers can browse products, manage carts, and checkout. Admins manage inventory and orders via a protected dashboard."

---

## 🗂️ FOLDER STRUCTURE

```
/
├── app/                        # Next.js App Router
│   ├── (public)/               # Public-facing routes (no auth)
│   │   ├── page.tsx            # Home
│   │   ├── about/page.tsx
│   │   ├── shop/page.tsx
│   │   ├── series/page.tsx
│   │   ├── new-arrivals/page.tsx
│   │   ├── products/
│   │   │   ├── page.tsx        # Product listing
│   │   │   └── [slug]/page.tsx # Product detail
│   │   ├── contact/page.tsx
│   │   └── layout.tsx
│   │
│   ├── (auth)/                 # Auth routes
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   │
│   ├── (protected)/            # Authenticated routes
│   │   ├── profile/page.tsx
│   │   ├── cart/page.tsx
│   │   ├── checkout/page.tsx
│   │   └── layout.tsx          # Auth guard here
│   │
│   ├── admin/                  # Admin panel (role-protected)
│   │   ├── dashboard/page.tsx
│   │   ├── products/page.tsx
│   │   ├── orders/page.tsx
│   │   ├── analytics/page.tsx  # Graphify charts live here
│   │   └── layout.tsx          # Admin role guard
│   │
│   ├── api/                    # API Route Handlers
│   │   ├── v1/
│   │   │   ├── products/route.ts
│   │   │   ├── orders/route.ts
│   │   │   ├── cart/route.ts
│   │   │   └── webhooks/
│   │   │       └── payment/route.ts
│   │   └── health/route.ts
│   │
│   ├── globals.css
│   └── layout.tsx              # Root layout
│
├── components/
│   ├── ui/                     # Primitive UI (Button, Input, Modal…)
│   ├── layout/                 # Header, Footer, Sidebar, Navbar
│   ├── product/                # ProductCard, ProductGrid, ProductFilter
│   ├── cart/                   # CartDrawer, CartItem, CartSummary
│   ├── checkout/               # CheckoutForm, OrderSummary
│   ├── admin/                  # AdminTable, StatCard, ChartWrapper
│   └── shared/                 # Breadcrumb, Pagination, SEO, Toast
│
├── modules/                    # Feature-level business logic
│   ├── auth/
│   │   ├── hooks/useAuth.ts
│   │   ├── context/AuthContext.tsx
│   │   └── guards/AuthGuard.tsx
│   ├── cart/
│   │   ├── hooks/useCart.ts
│   │   ├── store/cartStore.ts  # Zustand
│   │   └── utils/cartUtils.ts
│   ├── product/
│   │   ├── hooks/useProducts.ts
│   │   └── utils/productUtils.ts
│   └── graphify/               # 📊 Graphify integration module
│       ├── components/         # Chart components
│       ├── hooks/useGraphify.ts
│       └── config/chartConfig.ts
│
├── services/                   # External/backend service calls
│   ├── supabase/
│   │   ├── client.ts           # Browser client
│   │   ├── server.ts           # Server client (SSR/RSC)
│   │   └── admin.ts            # Service role client (admin only)
│   ├── product.service.ts
│   ├── order.service.ts
│   ├── user.service.ts
│   └── payment.service.ts
│
├── lib/
│   ├── supabase/
│   │   ├── schema.sql          # Full DB schema
│   │   └── migrations/         # Versioned SQL migrations
│   ├── validations/            # Zod schemas
│   ├── constants/              # App-wide constants
│   ├── utils/                  # Pure utility functions
│   └── graphify/               # Graphify config & setup
│
├── hooks/                      # Shared custom React hooks
│   ├── useDebounce.ts
│   ├── usePagination.ts
│   └── useLocalStorage.ts
│
├── types/                      # Global TypeScript types
│   ├── database.types.ts       # Auto-generated from Supabase
│   ├── product.types.ts
│   ├── order.types.ts
│   └── api.types.ts
│
├── public/                     # Static assets
│   └── images/
│
├── docs/                       # Project documentation
│   ├── architecture.md
│   ├── api.md
│   ├── deployment.md
│   └── graphify.md             # How Graphify is used
│
├── middleware.ts               # Auth + security middleware
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── .env.local                  # NEVER commit this
```

---

## 📊 GRAPHIFY — HOW TO USE IT

> Graphify is a data visualization layer built on top of `recharts` (or a custom implementation). Use it to render charts in the admin dashboard, sales analytics, and any data-heavy page.

### Installation
```bash
npm install recharts
# If using a dedicated Graphify package:
npm install graphify-react   # or whatever the exact package name is
```

### Basic Usage Pattern
```tsx
// modules/graphify/components/SalesChart.tsx
'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface SalesChartProps {
  data: { date: string; revenue: number }[]
}

export function SalesChart({ data }: SalesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="revenue" stroke="#6366f1" />
      </LineChart>
    </ResponsiveContainer>
  )
}
```

### Fetching Data from Supabase for Charts
```ts
// services/analytics.service.ts
import { createServerClient } from '@/services/supabase/server'

export async function getDailySales(days = 30) {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .rpc('get_daily_sales', { days_back: days })
  if (error) throw error
  return data
}
```

### Where Charts Live
- **Admin > Analytics** → Sales, Orders, Top Products
- **Admin > Dashboard** → Summary stat cards + trend sparklines
- Keep all chart components inside `modules/graphify/components/`
- Keep chart data fetching in `services/analytics.service.ts`
- Never hardcode chart data — always pull from Supabase

---

## 🗄️ SUPABASE SETUP

### Environment Variables (.env.local)
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key   # NEVER expose to client
```

### Client Setup
```ts
// services/supabase/client.ts  — use in Client Components
import { createBrowserClient } from '@supabase/ssr'
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// services/supabase/server.ts  — use in Server Components / API Routes
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
export function createClient() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { get(name) { return cookieStore.get(name)?.value } } }
  )
}
```

### Auth Middleware
```ts
// middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } })
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name) { return request.cookies.get(name)?.value },
        set(name, value, options) { response.cookies.set({ name, value, ...options }) },
        remove(name, options) { response.cookies.set({ name, value: '', ...options }) },
      },
    }
  )
  const { data: { session } } = await supabase.auth.getSession()

  // Protect /admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!session) return NextResponse.redirect(new URL('/login', request.url))
    // TODO: check user role = 'admin'
  }

  // Protect authenticated routes
  if (request.nextUrl.pathname.startsWith('/profile') ||
      request.nextUrl.pathname.startsWith('/checkout')) {
    if (!session) return NextResponse.redirect(new URL('/login', request.url))
  }

  return response
}

export const config = {
  matcher: ['/admin/:path*', '/profile/:path*', '/checkout/:path*'],
}
```

### Key Supabase Tables (Example Schema)
```sql
-- Run these in Supabase SQL editor
create table profiles (
  id uuid references auth.users primary key,
  full_name text,
  avatar_url text,
  role text default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price numeric(10,2) not null,
  stock int default 0,
  series text,
  is_new_arrival boolean default false,
  images text[],
  created_at timestamptz default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  status text default 'pending',
  total numeric(10,2),
  created_at timestamptz default now()
);

-- Row Level Security (MANDATORY)
alter table profiles enable row level security;
alter table products enable row level security;
alter table orders enable row level security;

create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

create policy "Public can view products" on products
  for select using (true);

create policy "Admins can manage products" on products
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );
```

### Generate TypeScript Types from Supabase
```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.types.ts
```

---

## 🚀 HOSTINGER DEPLOYMENT

### Prerequisites on Hostinger VPS
```bash
# On your Hostinger VPS (Ubuntu 22.04)
sudo apt update && sudo apt upgrade -y
sudo apt install -y nodejs npm nginx certbot python3-certbot-nginx git
sudo npm install -g pm2
```

### Step-by-Step Deploy

**1. Clone & Build on Server**
```bash
git clone https://github.com/your-repo/your-project.git /var/www/your-project
cd /var/www/your-project
npm ci --production=false
npm run build
```

**2. Set Production Environment Variables**
```bash
# Create .env.production on the server (NEVER in git)
nano /var/www/your-project/.env.production
# Paste all your env vars here
```

**3. Start with PM2**
```bash
pm2 start npm --name "your-app" -- start
pm2 save
pm2 startup   # auto-restart on server reboot
```

**4. Nginx Reverse Proxy Config**
```nginx
# /etc/nginx/sites-available/your-domain.com
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/your-domain.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

**5. SSL with Let's Encrypt**
```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

**6. GitHub Actions Auto-Deploy (CI/CD)**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Hostinger

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1.0.0
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /var/www/your-project
            git pull origin main
            npm ci --production=false
            npm run build
            pm2 restart your-app
```

---

## 🔐 SECURITY CHECKLIST

### Critical — Fix Before Launch
- [ ] All env vars in `.env.local` / server-only (no client exposure of `SERVICE_ROLE_KEY`)
- [ ] Row Level Security (RLS) enabled on ALL Supabase tables
- [ ] Admin routes protected by both session check AND role check
- [ ] Input validation on every API route (use Zod)
- [ ] Rate limiting on auth endpoints (Supabase has built-in, verify it's on)
- [ ] CORS configured in `next.config.js` for API routes
- [ ] No `console.log` with sensitive data in production
- [ ] File uploads: validate type, size, and sanitize filename (Supabase Storage rules)
- [ ] Payment webhooks verified with signature (Stripe/SSLCommerz/bKash)
- [ ] SQL: use Supabase RPC or parameterized queries — never raw string interpolation

### Headers (add to next.config.js)
```js
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]
```

---

## 🧪 QC AGENT — QUALITY CONTROL RULES

Every feature/page must pass these before merge:

### Code Review Gates
- [ ] No `any` TypeScript types
- [ ] No inline styles (use Tailwind only)
- [ ] No duplicate logic (check if a util/hook already exists)
- [ ] All async operations have error boundaries / try-catch
- [ ] All loading states handled (skeleton or spinner)
- [ ] All empty states handled (no blank screens)

### Performance Gates
- [ ] Images use `next/image` (not `<img>`)
- [ ] Pages use server components where possible (minimize `'use client'`)
- [ ] Heavy components are lazy-loaded (`dynamic(() => import(...))`)
- [ ] No N+1 queries — batch Supabase calls
- [ ] Paginate any list > 20 items

### QC Workflow
```
Write Feature
     ↓
Self Review (checklist above)
     ↓
Test on mobile + desktop
     ↓
Check console for errors/warnings
     ↓
Check Network tab (unnecessary requests?)
     ↓
Approve → Commit
```

---

## ✅ COMPLETED TASKS

| # | Task | Date |
|---|------|------|
| 1 | Initialize Next.js 16 + TypeScript + Tailwind v4 | 2026-05-27 |
| 2 | Scaffold full folder structure (components, modules, services, types) | 2026-05-27 |
| 3 | Copy images (16) + SQL schemas + SPEC.md + work.md from Antigravity | 2026-05-27 |
| 4 | Create typed product data (lib/data/products.ts) | 2026-05-27 |
| 5 | Create TypeScript types (product, order, api, database) | 2026-05-27 |
| 6 | Install Supabase SSR + Zustand + Zod | 2026-05-27 |
| 7 | Set up Supabase clients (client.ts, server.ts, admin.ts) | 2026-05-27 |
| 8 | Configure proxy.ts (auth guards for /admin /profile /checkout) | 2026-05-27 |
| 9 | Set up route groups: (public), (auth), (protected), admin | 2026-05-27 |
| 10 | Configure brand design tokens in globals.css (Tailwind v4 @theme) | 2026-05-27 |
| 11 | Set up root layout with Inter + Poppins fonts + OtakuVaultBD metadata | 2026-05-27 |
| 12 | Create home page (hero section + featured products grid) | 2026-05-27 |
| 13 | Create seed.sql (products, orders, discount_codes, profiles + RLS) | 2026-05-27 |
| 14 | Create /api/health endpoint | 2026-05-27 |
| 15 | Build verification: compiles + type-checks cleanly | 2026-05-27 |
| 16 | Create Zustand cart store (modules/cart/store/cartStore.ts) | 2026-05-27 |
| 17 | Create product detail page /products/[slug] with specs + add-to-cart | 2026-05-27 |
| 18 | Create product listing /products, shop /shop, series /series, new-arrivals pages | 2026-05-27 |
| 19 | Create cart page /cart with quantity controls + order summary | 2026-05-27 |
| 20 | Create ProductGrid component with empty state | 2026-05-27 |
| 21 | Create checkout page /checkout with shipping form + payment selection | 2026-05-27 |
| 22 | Create auth pages: /login, /register | 2026-05-27 |
| 23 | Create profile page /profile + order history /orders | 2026-05-27 |
| 24 | Create admin panel: layout, dashboard, products table, orders table, analytics | 2026-05-27 |
| 25 | Create contact page /contact | 2026-05-27 |
| 26 | Build verification: 29 routes, all type-check clean | 2026-05-27 |
| 27 | Generate Supabase types from live DB via supabase gen types | 2026-05-27 |
| 28 | Rewire typed Supabase clients with Database generic + typed services | 2026-05-27 |
| 29 | Auth context / login / register wired to Supabase Auth | 2026-05-27 |
| 30 | Checkout API endpoint (/api/v1/orders) + form integration | 2026-05-27 |
| 31 | User-aware Navbar (Sign In / Profile links) | 2026-05-27 |
| 32 | Profile + Orders page load from Supabase | 2026-05-27 |
| 33 | Run seed.sql on Supabase project — 6 tables, RLS, 9 products, 4 coupons | 2026-05-27 |
| 34 | Build verification: 30 routes, typed clients, all type-check clean | 2026-05-27 |
| 35 | Supabase Storage security: storage.sql (buckets, RLS, admins) | 2026-05-27 |
| 36 | File validation utility: client + server MIME checks, magic bytes, extension blocklist | 2026-05-27 |
| 37 | Filename sanitization: userId_timestamp_random.ext, path traversal prevention | 2026-05-27 |
| 38 | Upload rate limiter: 10 uploads/user/hour | 2026-05-27 |
| 39 | Upload API routes: /api/v1/upload/avatar + /api/v1/upload/order-attachment | 2026-05-27 |
| 40 | Build verification: 32 routes, all type-check clean | 2026-05-27 |
| 41 | Phase 6 pre-flight: verified file existence, wiring, and Gaps | 2026-05-27 |
| 42 | Renamed proxy.ts → middleware.ts → back to proxy.ts (Next.js 16 convention) | 2026-05-27 |
| 43 | proxy.ts: admin role check completed (maybeSingle, error handling, /orders added to matcher) | 2026-05-27 |
| 44 | Created AuthGuard component (modules/auth/guards/AuthGuard.tsx) | 2026-05-27 |
| 45 | Wired AuthGuard into (protected)/layout.tsx | 2026-05-27 |
| 46 | Verified Register → Supabase Auth → auto-profile trigger → Login flow | 2026-05-27 |
| 47 | Verified Cart sync: CartInit component loads from Supabase after login | 2026-05-27 |
| 48 | Verified Checkout API: discount validation server-side, error handling | 2026-05-27 |
| 49 | Profile page: loads full_name + phone from profiles table | 2026-05-27 |
| 50 | QC pass on all touched files: no any types, try/catch, loading states | 2026-05-27 |
| 51 | Build verification: 32 routes, proxy middleware, type-check clean | 2026-05-27 |
| 52 | Created /auth/callback route for Supabase PKCE code exchange | 2026-05-27 |
| 53 | Created /api/v1/discount/validate API route (server-side code validation) | 2026-05-27 |
| 54 | Wired discount code input + Apply button in checkout order summary | 2026-05-27 |
| 55 | Replaced `<img>` with `next/image` in CartContent.tsx and CheckoutForm.tsx | 2026-05-27 |
| 56 | Build verification: 34 routes, type-check clean, all 3 known issues closed | 2026-05-27 |
| 57 | Created ecosystem.config.js (PM2 — app name: otakuvaultbd) | 2026-05-27 |
| 58 | Created docs/nginx.conf (security headers, proxy config) | 2026-05-27 |
| 59 | Created docs/server-setup.sh (full VPS setup reference) | 2026-05-27 |
| 60 | Created docs/deployment.md (SSH setup, Supabase config, smoke tests) | 2026-05-27 |
| 61 | Phase 7 deployment prep (infrastructure only, no app code touched) | 2026-05-27 |

---

## 🔄 PENDING TASKS

### Phase 6 — Auth + E2E Testing (Phase Complete)
- [x] Pre-flight check (file existence, wiring)
- [x] Fix middleware admin role check (maybeSingle, error handling)
- [x] Create AuthGuard component
- [x] Wire AuthGuard into (protected)/layout.tsx
- [x] Verify Register → Confirm → Login flow (auto-profile trigger)
- [x] Verify Cart sync (CartInit loads from Supabase)
- [x] Verify Checkout API (discount validation server-side)
- [x] Verify Profile page (loads from profiles table)
- [x] QC pass on all touched files
- [x] Build verification (32 routes, proxy, clean)

### Phase 1 — Foundation
- [x] Initialize Next.js project with TypeScript + Tailwind
- [ ] Set up Supabase project (create tables, enable RLS) — needs manual SQL run
- [x] Configure middleware (proxy.ts with auth guards)
- [x] Scaffold folder structure (as above)
- [ ] Generate Supabase TypeScript types — run after Supabase project setup

### Phase 2 — Core Pages
- [x] Home page (basic hero + featured products)
- [x] Product detail page with specs + add-to-cart
- [x] Product listing / Shop / Series / New Arrivals pages
- [x] Cart (Zustand store + cart page)
- [x] Checkout page with shipping + payment
- [x] Contact page

### Phase 3 — Auth & User
- [x] Login / Register pages (UI only, Supabase integration pending)
- [x] Profile page (UI)
- [x] Order history table (UI)

### Phase 4 — Admin Panel
- [x] Admin layout with sidebar
- [x] Dashboard stats
- [x] Products table
- [x] Orders table
- [x] Analytics placeholder

### Phase 5 — Supabase Integration
- [x] Set up Supabase project (create tables, enable RLS)
- [x] Integrate Supabase Auth with login/register pages (AuthContext + provider)
- [x] Generate Supabase TypeScript types from live DB
- [x] Wire typed Supabase clients (client, server, admin) with Database generic
- [x] Persist orders to Supabase from checkout via /api/v1/orders
- [x] Cart sync service for Supabase cart_items
- [x] Profile loads real user data from session
- [x] Orders page queries live Supabase orders table

### Phase 7 — Hostinger VPS Setup (In Progress)
- [x] Create ecosystem.config.js (PM2)
- [x] Create docs/nginx.conf
- [x] Create docs/server-setup.sh
- [x] Create docs/deployment.md (SSH, Supabase config, smoke tests)
- [ ] Run server-setup.sh on live VPS
- [ ] Configure domain DNS → VPS IP
- [ ] Run smoke tests
- [ ] Set up GitHub Actions CI/CD

---

## 🐛 KNOWN ISSUES

| # | Issue | Severity | Status |
|---|-------|----------|--------|
| 1 | No `/auth/callback` route for email confirmation redirect | Medium | Fixed |
| 2 | Cart sync uses delete-all-reinsert strategy (works, not efficient) | Low | Open |
| 3 | Discount code input not wired in UI | Low | Fixed |
| 4 | `<img>` tags in CartContent.tsx, CheckoutForm.tsx | Low | Fixed |

---

## ⚡ PERFORMANCE NOTES

- Use `generateStaticParams` for product slugs (SSG)
- Use `revalidate` for semi-static pages (shop, series)
- Use server components for data fetching wherever possible
- Graphify charts → wrap in `dynamic(() => import(...), { ssr: false })` since recharts uses browser APIs

---

## 📋 WORKING RULES (READ BEFORE TOUCHING CODE)

1. **Scan first** — read existing code before writing anything
2. **One feature at a time** — finish, test, commit, then next
3. **Update this file** after every meaningful change
4. **Never modify** files unrelated to the current task
5. **Never duplicate** logic — create a shared util/hook instead
6. **Commit messages** → `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`
7. **Secrets** → never hardcode, never commit `.env.local`
8. **Ask before** major architectural changes

---

## 🔖 PHASE EXECUTION ORDER

```
Phase 1 → Project Audit & Setup
Phase 2 → Architecture Implementation
Phase 3 → Core Feature Build
Phase 4 → Security Hardening
Phase 5 → QC Validation
Phase 6 → Deployment to Hostinger
Phase 7 → Post-launch Monitoring
```

> ⚠️ Do NOT start coding immediately on a new session.
> Always read this file first, identify current phase, then proceed.
