# Controlling products & category images with the database

Your shop reads **categories** and **products** from a **SQLite** file through a small **Express API**. You change what appears on the site by editing rows in the database — no React code required for new images or text.

## Concepts

| Layer | Role |
|--------|------|
| **SQLite** (`server/prisma/dev.db`) | Stores rows: category names, blurbs, card images, product prices, product image URLs, etc. |
| **Prisma** | Maps tables to the `Category` and `Product` models in `server/prisma/schema.prisma`. |
| **API** (`server/src/index.js`) | Exposes `GET /api/categories` and `GET /api/products` for the React app. |
| **React** | Fetches those endpoints (via Vite’s `/api` proxy) and renders cards and detail pages. |

**Images:** the database stores a **string** for each image — usually a **full URL** (e.g. Unsplash) or a path you host yourself (e.g. `/uploads/item.jpg` if you add static file hosting later). The file bytes are **not** stored inside SQLite.

## One-time setup

From the **`kerala-store-web`** folder:

```bash
cd server
copy .env.example .env
npm install
npm run db:push
npm run db:seed
```

- **`db:push`** creates/updates tables from `schema.prisma`.
- **`db:seed`** fills sample categories and products (same content you had in code before).

## Run website + API together

From **`kerala-store-web`** (after installing root deps once: `npm install`):

```bash
npm run dev:all
```

This starts the API on port **4000** and Vite on **5173**. The UI loads data from the database automatically.

## Edit in the browser (admin)

You can update **category card images**, **product photos**, names, prices, and descriptions without Prisma Studio.

1. Add to **`server/.env`** (copy from `server/.env.example` if needed):
   - **`ADMIN_PASSWORD`** — your secret staff password.
   - **`JWT_SECRET`** — any long random string (at least **16 characters**).
2. **Restart the API** (`npm run dev` in `server`, or `npm run dev:all` from the project root).
3. On the shop site, open **Staff login** in the footer → **`/admin/login`** → enter the password.
4. After login, the navbar shows **Edit catalog** → opens **`/admin`**. Change fields and click **Save category** or **Save product**, then refresh the public pages to see updates.

The admin token is stored in **session storage** until you log out or close the browser tab. For a real public website, serve the app over **HTTPS** and use a **strong** password.

## How to control content (recommended: Prisma Studio)

Prisma Studio is a **free web UI** on top of your database.

```bash
cd server
npm run db:studio
```

Open the URL it prints (usually `http://localhost:5555`).

### `Category` table (homepage “Shop by category” cards)

| Field | What it does |
|--------|----------------|
| `slug` | Must stay `dresses` or `hampers` so routes `/dresses` and `/hampers` match. |
| `name` | Title on the card (e.g. “Traditional Kerala Dresses”). |
| `blurb` | Short line under the title. |
| `cardImage` | **URL or path** for the big photo on the homepage card. Paste a new image link here to change the picture. |
| `sortOrder` | Lower numbers appear first (0, 1, …). |

### `Product` table (listing + product detail)

| Field | What it does |
|--------|----------------|
| `slug` | Used in the URL: `/product/your-slug` — use lowercase and hyphens, unique. |
| `name`, `price`, `shortDescription`, `description` | What shoppers see. `price` is a whole number (rupees). |
| `image` | **URL or path** for the product photo — this is how you “add more pictures” per product (one main image per row; add more rows for more products). |
| `subCategory` | Filter chips: dresses → `kasavu`, `mundu`, `bridal`; hampers → `wedding`, `festive`, `corporate`. |
| `categoryId` | Links to a `Category` row — pick the parent in Studio (dresses vs hampers). |
| `sortOrder` | Order within that category on the grid. |

After you **Save** in Studio, **refresh the shop** in the browser (the React app loads data on first load; use refresh to see changes).

## Add a new product (more pictures / items)

1. Open **Prisma Studio** → **Product** → **Add record**.
2. Set `slug` (unique), texts, `price`, `image` (URL), `subCategory`, `sortOrder`.
3. Set `categoryId` to the correct category (copy an existing product’s `categoryId` or select from relation).
4. Save and refresh the site.

## Add a new top-level category (advanced)

The app expects routes **`/dresses`** and **`/hampers`**. Adding a third section needs:

- a new `Category` row with a new `slug`,
- new React routes and nav links,

so for now, prefer **adding products** under the two existing categories.

## Reset sample data

This **deletes all rows** and re-seeds:

```bash
cd server
npm run db:reset
```

## Production note

SQLite and a local API are ideal for **learning** and **small deployments**. For a busy live site, teams often move to **PostgreSQL** (same Prisma models, different `DATABASE_URL`) and host the API on a cloud provider — the idea stays the same: **you control images and copy in the database**, the app reads it via the API.
