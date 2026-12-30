# CampusCart: full build plan

This file is for Claude Code. Build the whole website in the stages below, one stage at a time.

This plan replaces the "Do not create or edit my files" rule in `CLAUDE.md`. In Stage 0, update `CLAUDE.md` to match this plan.

## 1. How to work with me

- You write the code. I run the app, check it and learn from it.
- Explain in simple, casual Tamil script with English technical terms. Keep explanations short. I am a beginner.
- Do one stage, then STOP. Do not start the next stage until I say `next`.
- At the end of every stage give me only these five things:
  1. What works now (3 lines at most)
  2. What I should click or open to check it, and what I should see
  3. The 2 or 3 most important files, with one line on each
  4. One interview question about this stage, with a short English answer
  5. One small change for me to make myself, 5 minutes at most
- Do not say something works unless you ran it. Show the result of the check.
- Look at the existing files before changing them. Keep what already works.
- Check current official documentation before installing or configuring a tool. Do not rely on memory for versions.
- Ask me before: installing software on Windows, deleting files, pushing to GitHub, deploying, or anything that costs money.
- Never ask me to paste a password into chat. Tell me which file to put it in.

## 2. What we are building

Students check whether a campus stationery shop has an item, place a pickup order, and pay in cash when they collect it.

| In the first release | Not in the first release |
|---|---|
| Product list, search, category filter | Delivery |
| Stock status | Online payment |
| Student accounts | Several shops |
| Cart and pickup orders | Reviews, wishlists, coupons |
| My Orders and cancellation | Email or SMS messages |
| Admin: products, stock, orders | Mobile app |

One shop. Prices in LKR. Interface in English.

## 3. Business rules

These are working assumptions for a learning project. No real shop owner has confirmed them. Keep them in `docs/assumptions.md`.

1. Anyone can browse products. Sign-in is needed only to place an order.
2. Stock shows as text, never as an exact number, to students:
   - 1 or more: `In stock`
   - 0: `Out of stock`
   - `null` (not counted yet): `Availability unknown`
3. Show when the stock was last updated.
4. Only products with known stock of 1 or more can be ordered.
5. Quantity must be a positive whole number and not more than the available stock.
6. Placing an order reserves the stock at once.
7. If two students want the last item, only the first successful order gets it. The other sees `Out of stock` and no order is created.
8. An order keeps the product name and price from the moment it was placed.
9. A student can cancel until the order is collected. Stock goes back at once.
10. An uncollected order expires at closing time the next day, and stock goes back. Closing time is a setting. Use 17:00, Asia/Colombo.
11. Clicking the order button twice must not create two orders.
12. A student can see only their own orders. Any other order number shows `Order not found`.
13. Counter sales are not automatic. The admin updates stock by hand. This is a known limitation, so say it in the README.

### Order status

```text
Placed --> Ready for pickup --> Collected
   |              |
   +--------------+--> Cancelled or Expired (stock returns once)
```

Reject every other change. A cancelled, expired or collected order can never change again.

## 4. Technology

| Part | Use |
|---|---|
| Frontend | React, TypeScript, Vite (already in `campuscart/`), Tailwind CSS, React Router |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL with Prisma |
| Input checks | Zod, on the server |
| Tests | Vitest for rules and API, Playwright for main journeys |

Do not add another library without telling me why it is needed.

### Folders

Keep the frontend where it is. Add the rest beside it.

```text
CampusCart learning progress/
├── CLAUDE.md
├── PLAN.md
├── README.md
├── docs/          assumptions, decisions, architecture
├── campuscart/    React frontend (exists)
└── server/        Express API, Prisma schema, tests
```

Use one Git repository at the top folder.

### My computer

- Windows, PowerShell, Node 24, npm 11, Git 2.56.
- My campus network needs a proxy. If a download fails with `ENOTFOUND` or `EAI_AGAIN`, ask whether I am on campus. If I am, set `HTTP_PROXY` and `HTTPS_PROXY` for that terminal only, using the address in my editor's `http.proxy` setting. Do not save the proxy in the project.
- Check whether PostgreSQL is installed before Stage 2. If it is not, explain the choices and ask me.

## 5. Design

Professional, simple and responsive. It must not look like a template.

| Use | Colour |
|---|---|
| Background | `#FFFFFF` |
| Text | `#1F2A44` |
| Accent, main buttons | `#F59E0B` |
| Text on accent buttons | `#111111` |
| Soft sections | `#E8F0FE` |

- Use about 60% background, 30% text and soft sections, 10% accent.
- Do not use the accent colour for text on white, because the contrast is too low.
- Meet WCAG AA contrast. Never show status by colour alone. Always include the words.
- No unnecessary gradients or animation.
- Must work at 360 px width and with the keyboard only, with visible focus.
- Every page needs loading, empty, error and success states.
- Use simple product illustrations or neutral placeholders. Do not copy images from other sites.

### Pages

| Student | Admin |
|---|---|
| Home and product list | Product list, add and edit |
| Product details | Update stock |
| Cart | Orders, with status filter |
| Sign up and sign in | Order details, mark ready or collected |
| My Orders | |
| Order details | |

## 6. Data

| Table | Main fields |
|---|---|
| User | id, name, email (unique), passwordHash, role (`STUDENT` or `ADMIN`) |
| Session | id, userId, expiresAt |
| Category | id, name |
| Product | id, name, description, priceLkr, stock (may be null), stockUpdatedAt, isActive, categoryId |
| Order | id, orderNumber (unique), userId, status, totalLkr, idempotencyKey, placedAt, expiresAt |
| OrderItem | id, orderId, productId, productName, unitPriceLkr, quantity |

- Prices are whole rupees stored as integers.
- The database itself must refuse negative stock and negative prices.
- `userId` and `idempotencyKey` together must be unique on Order.
- Hide products with `isActive`. Do not delete products that appear in orders.
- Sample products must be clearly marked as sample data.

## 7. API

| Method and path | Who |
|---|---|
| `GET /api/products`, `GET /api/products/:id` | Anyone |
| `POST /api/auth/signup`, `/signin`, `/signout`, `GET /api/auth/me` | Anyone |
| `POST /api/orders`, `GET /api/orders`, `GET /api/orders/:id` | Signed-in student, own orders |
| `POST /api/orders/:id/cancel` | Signed-in student, own orders |
| `GET, POST, PATCH /api/admin/products` | Admin |
| `PATCH /api/admin/products/:id/stock` | Admin |
| `GET /api/admin/orders`, `PATCH /api/admin/orders/:id/status` | Admin |
| `GET /api/health` | Anyone |

Use one error shape everywhere: `{ "error": { "code": "OUT_OF_STOCK", "message": "..." } }`.

The student API returns the stock status, not the exact count. The browser never decides price, total, role or stock.

## 8. Security

- Hash passwords with Argon2id or bcrypt. Never store or log the password.
- Keep sessions in a secure, `httpOnly`, `SameSite` cookie, not in `localStorage`.
- Protect requests that change data against CSRF.
- Check role and ownership on the server for every request.
- Limit repeated sign-in attempts.
- Put secrets in `.env`, add it to `.gitignore`, and commit only `.env.example`.
- Sign-up always creates a `STUDENT`. Create the first admin with a local script that reads the password from `.env`.

## 9. Stages

### Stage 0: Safe start
Check the current app, run build and lint, update `CLAUDE.md`, create `docs/assumptions.md`, set up Git with a correct `.gitignore`, and make the first local commit.
**Done when:** the app opens, build and lint pass, and `git status` is clean.

### Stage 1: Shop pages with sample data
Design system, header, product list, search, category filter, product details and stock status.
**Done when:** stock 5, 1, 0 and `null` show the correct text, and the pages work at 360 px.

### Stage 2: Database and API
PostgreSQL, Prisma schema, sample data, Express, product endpoints and health check. Connect the pages to the API.
**Done when:** changing a price in the database changes the page after a refresh, and stopping the API shows an error message instead of a blank page.

### Stage 3: Accounts
Sign up, sign in, sign out and roles.
**Done when:** a student gets refused on every admin endpoint, including when calling the API directly.

### Stage 4: Cart and pickup orders
Cart, order placement, My Orders, order details, cancellation and expiry. Reserve stock and create the order in one database transaction.
**Done when these automated tests pass:**
- Stock 5: ordering 3 or 5 works. Ordering 8, 0 or -2 is rejected and stock stays 5.
- Stock 1 with two orders at the same moment: exactly one order is created and stock is 0.
- The same order sent twice creates one order.
- Cancelling or expiring returns stock exactly once.
- Nimal cannot open Kamal's order.
- A later price change does not change an old order.

### Stage 5: Admin
Manage products and stock, view orders, mark them ready or collected.
**Done when:** the full journey works: admin adds stock, student orders, admin marks it ready, student sees `Ready for pickup`, admin marks it collected.

### Stage 6: Quality
Playwright tests for the main student and admin journeys, keyboard and contrast check, dependency audit, security review and fixes.
**Done when:** all tests, build and lint pass, and remaining problems are listed honestly.

### Stage 7: Portfolio
README with screenshots, setup steps, architecture diagram, known limitations and how AI was used. Then explain GitHub, GitHub Actions, Docker and hosting choices with their costs.
**Ask me before** pushing, publishing or creating any account or paid service.

## 10. Commits

Make small local commits with clear messages, such as `Add product availability status`. Run the checks before each commit. Do not push without my permission.

## 11. If something fails

Read the first error, find the cause, and explain it to me in two or three lines. Do not hide an error, remove a test or weaken a security rule to make a check pass. After three failed attempts at the same problem, stop and tell me what you tried.
