# 🤠 Palmy Cowboy — Multi-Page Marketplace Website

[![Live site](https://img.shields.io/badge/live-GitHub%20Pages-2ea44f)](https://iimel3952-sketch.github.io/Cowboy/)
[![Last commit](https://img.shields.io/github/last-commit/iimel3952-sketch/Cowboy)](https://github.com/iimel3952-sketch/Cowboy/commits/main)
[![Repo size](https://img.shields.io/github/repo-size/iimel3952-sketch/Cowboy)](https://github.com/iimel3952-sketch/Cowboy)
[![Node](https://img.shields.io/badge/Node-22%2B-339933?logo=node.js&logoColor=white)](backend/README.md)
[![License](https://img.shields.io/badge/license-Palmy%20Flask%20LLC-blue)](LICENSE.md)

Full **multi-page** marketplace website for **Palmy Cowboy** — the marketplace
for cowboy boots, hats, bootcut jeans, shirts and belts. **Not a landing page
and not one long anchored page:** every screen is its own HTML page, all
sharing `css/style.css`, `js/app.js` and the `backend/` API folder. It also
lists every Palmy Cowboy GitHub repo and explains how the app, the websites
and the shared backend work together, with photos and a GIF.

## 📄 Pages (separate screens)

| Page | What it does |
| --- | --- |
| [`index.html`](index.html) | Home — stats, screen directory, categories, featured listings, app + websites, honest status |
| [`page/marketplace.html`](page/marketplace.html) | Marketplace — search, category chips, size-8 filter, sort, listing detail, save / offer / message |
| [`page/sell.html`](page/sell.html) | Sell — post a listing + your listings |
| [`page/saved.html`](page/saved.html) | Saved listings (persist across pages/reloads) |
| [`page/offers.html`](page/offers.html) | Your offers, status, withdraw |
| [`page/messages.html`](page/messages.html) | Seller conversations + replies |
| [`page/app.html`](page/app.html) | App — Expo screens, Expo Go test steps, honest store status |
| [`page/photos.html`](page/photos.html) | Photos — real product photos, searchable, linked to listings |
| [`page/categories.html`](page/categories.html) | Categories — boots / hats / jeans / shirts / belts with counts |
| [`page/notifications.html`](page/notifications.html) | Notifications — saved, offers and messages at a glance |
| [`page/repos.html`](page/repos.html) | All four Palmy Cowboy GitHub repos, searchable |
| [`page/docs.html`](page/docs.html) | Docs search, architecture, photos, honest status |
| [`page/backend.html`](page/backend.html) | Backend — API routes, run commands, `/health` check |
| [`page/help.html`](page/help.html) | Help — searchable buying/selling/offers answers |
| [`page/about.html`](page/about.html) | About / Find us — YouTube (Gabe Farrell Productions + Truck Hour), Threads @iimel3952, GitHub repos, honest links |
| [`page/run.html`](page/run.html) | Run website/tests/backend/app + backend `/health` check |

Deep links work too: `page/marketplace.html?cat=Boots`, `page/marketplace.html?open=ariat-rambler`.

`index.html` stays at the repo root (GitHub Pages entry); every other page
lives in the `page/` folder and links back with `../css/style.css`,
`../js/app.js`, `../assets/…` and `../index.html`.

## 🌐 Live link

**👉 https://iimel3952-sketch.github.io/Cowboy/**

![Palmy Cowboy slideshow](docs/palmy-cowboy.gif)

![Palmy Cowboy photo](docs/screenshot.jpg)

## ✨ Features

- **Repo directory** — every Palmy Cowboy GitHub repo in one searchable table
- **How it works** — how the Expo app, the websites and the shared backend
  fit together (one listing / offer / saved item everywhere)
- **Honest status** — what's real today vs. not connected yet, stated plainly
- **Photos** — real product photos: boots, hat, bootcut jeans, shirt, belt
- **Backend included** — zero-dependency Node 22+ API in
  [`backend/`](backend/README.md): listings, offers, saved items, messages,
  notifications, reviews, follows, search alerts, reports, recommendations
  and price history, with tests
- **No build step** — plain HTML pages + `css/` + `js/`, served as-is by
  GitHub Pages

## 📸 Photos

| Ariat Rambler — Boots · Size 8 spotlight · $151.96 | Tecovas Dusty — Boots · $236 | Amarillo Hat — Hats |
| --- | --- | --- |
| ![Ariat Rambler](assets/boot-rambler.jpg) | ![Tecovas Dusty](assets/boot-dusty.jpg) | ![Amarillo Hat](assets/hat-amarillo.jpg) |

| Admiral Bootcut Jeans | Ariat Team Shirt | Tooled Belt |
| --- | --- | --- |
| ![Admiral Bootcut Jeans](assets/jean-admiral.jpg) | ![Ariat Team Shirt](assets/shirt-ariat-team.jpg) | ![Tooled Belt](assets/belt-tooled.jpg) |

## 🔗 All Palmy Cowboy repos

| Repo | What it is |
| --- | --- |
| [Cowboy](https://github.com/iimel3952-sketch/Cowboy) | **This repo** — the multi-page marketplace + docs website, live at https://iimel3952-sketch.github.io/Cowboy/ |
| [Palmy-Cowboy-App](https://github.com/iimel3952-sketch/Palmy-Cowboy-App) | Expo (React Native) marketplace app — Shop / Sell / Saved / Menu, on-device SQLite, `backend/` folder inside |
| [Palmy-Cowboy-Website](https://github.com/iimel3952-sketch/Palmy-Cowboy-Website) | Marketplace website — catalog of real store products, `backend/` folder inside |
| [Palmy-Cowboy-Main-Website](https://github.com/iimel3952-sketch/Palmy-Cowboy-Main-Website) | Main public site — shop front door, categories, app + marketplace links |

## ▶️ Run it

```bash
# 1. Clone this repo
git clone https://github.com/iimel3952-sketch/Cowboy.git
cd Cowboy

# 2. Run the website locally
npx serve .
# then open the local URL it prints (usually http://localhost:3000)

# 3. Run the website tests
npm test

# 4. (Optional) Run the backend API — Node 22+, port 8787
cd backend
npm run dev
npm test        # backend API tests
```

The mobile app lives in
[Palmy-Cowboy-App](https://github.com/iimel3952-sketch/Palmy-Cowboy-App)
and runs with `npx expo start --port 8083 --tunnel` (Expo Go).

## ⚠️ Honest status

- Auth and payments are **not connected yet** — the backend auth routes
  return `501 auth_not_configured` until a real provider is connected, and
  accepting an offer only marks a listing reserved.
- Seed listings are marked **DEMO**.
- The backend still needs deploying for live shared data between the app
  and websites (`EXPO_PUBLIC_API_URL` / `PALMY_COWBOY_API_URL`).
- See [`backend/README.md`](backend/README.md) for the full API and
  deploy notes.

## 📄 License

Palmy Flask LLC — all rights reserved. See [LICENSE.md](LICENSE.md).
