# Palmy Cowboy — Backend

Real API for the Palmy Cowboy marketplace — **listings, offers, saved
items, messages, notifications, reviews, follows, search alerts,
reports, recommendations and price history** — shared by the app and
website so both see the same marketplace.

- **Zero dependencies** — Node 22+ built-ins only (`node:http`, `node:sqlite`)
- Database schema: [`src/schema.sql`](src/schema.sql) — `users`, `listings`,
  `offers`, `saved_listings`, `conversations`, `messages`, `notifications`,
  `reviews`, `follows`, `search_alerts`, `reports`, `listing_views`,
  `listing_shares`, `price_history` (money as integer cents, demo flagged)
- Server: [`src/server.js`](src/server.js) · DB/seed: [`src/db.js`](src/db.js)
- Marketplace expansion (2026-12-12): 30 new files — `src/routes/` (10),
  `src/repositories/` (7), `src/lib/` (5), `src/middleware/` (3),
  `src/services/` (2), `test/` (3 new test files, 9 tests total).
  Write routes are rate-limited (300/min/IP); list routes paginate with
  `?limit=&offset=`. New listings notify matching search alerts; offers
  and messages create notifications; price changes are recorded.

## Run it

```bash
cd backend
npm run dev     # local dev: ALLOW_DEV_USER_HEADER=1, port 8787
npm test        # 9 API tests (listings, offers, saved, messages, reviews,
                # follows, alerts, reports, discovery, auth placeholder)
```

## Auth — honest placeholder ⚠️

**Real sign-in is not connected yet.** `POST /api/auth/login` and
`/api/auth/signup` return `501 auth_not_configured` — there are no fake
accounts. For local development only, `ALLOW_DEV_USER_HEADER=1` lets
writes send `X-User-Id: ji` (anyone can send any id, so keep it **off**
in public). To go live, connect a real provider (Supabase Auth, Clerk,
Sign in with Apple/Google) in [`src/auth.js`](src/auth.js) — every route
already goes through `getCurrentUser()`, so nothing else changes.
Payments are likewise not connected yet; accepting an offer only marks
the listing `reserved`.

## API

| Method | Route | Notes |
|---|---|---|
| GET | `/health` | `{ok, service, auth:"placeholder"}` |
| GET | `/api/listings?category=Boots&q=size%208&sort=low\|high\|new&status=active` | public |
| GET | `/api/listings/:id` | public |
| POST | `/api/listings` | user required; `{title, category, price, size, condition, location, description}` |
| PATCH | `/api/listings/:id` | owner only; title/price/status/description/location/size |
| DELETE | `/api/listings/:id` | owner only |
| POST | `/api/listings/:id/offers` | `{amount, message?}` — not on your own listing |
| GET | `/api/offers` | `{sent, received}` for current user |
| PATCH | `/api/offers/:id` | `{status:"accepted"\|"declined"\|"withdrawn"}`; accept ⇒ listing `reserved` |
| GET | `/api/saved` | current user's saved listings |
| POST / DELETE | `/api/saved/:listingId` | save / unsave |
| GET | `/api/categories` | category tiles: counts + min/max/average price |
| GET | `/api/locations` | pickup areas with active counts |
| GET | `/api/stats` | marketplace totals |
| POST | `/api/conversations` | `{listingId, message}` — start/reuse a thread |
| GET | `/api/conversations` | my threads + unread counts |
| GET / POST | `/api/conversations/:id/messages` | history (marks read) / reply |
| GET | `/api/notifications` | my notifications + unread count |
| PATCH | `/api/notifications/:id/read` · POST `/api/notifications/read-all` | mark read |
| GET / POST | `/api/users/:id/reviews` | seller reviews + rating summary / add (1–5★) |
| GET | `/api/users/:id/profile` | public seller profile + active listings |
| GET | `/api/follows` · POST/DELETE `/api/follows/:sellerId` | follow sellers |
| GET / POST / DELETE | `/api/search-alerts[/:id]` | saved searches; matches notify |
| POST / GET | `/api/reports` | report a listing / my reports |
| GET | `/api/listings/:id/similar` | more like this |
| POST | `/api/listings/:id/view` · `/share` | view/share counters |
| GET | `/api/listings/:id/price-history` | price changes + view/share counts |
| GET | `/api/recommendations` | picked for you (saved categories first) |
| GET | `/api/auth/me` | dev user, else 501 |
| POST | `/api/auth/login` · `/api/auth/signup` | **501 until real auth** |

Prices in requests are dollars; responses carry `price` (dollars) and
`price_cents` (exact). Categories: Boots, Hats, Bootcut Jeans, Shirts,
Belts, More. Demo seed listings have `is_demo: true` (`SEED_DEMO=0` skips).

```bash
curl localhost:8787/api/listings?category=Boots
curl -X POST localhost:8787/api/listings -H 'X-User-Id: ji' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Ariat square toe boots","category":"Boots","price":120,"size":"8"}'
```

## Deploy notes

Any Node 22+ host works (`npm start`, set `PORT`). The SQLite file lives
at `DATABASE_PATH` — put it on a persistent disk, or swap `src/db.js`
for Postgres/Supabase when traffic needs it; the schema ports directly.
Set `CORS_ORIGIN` to your website domain in production.
