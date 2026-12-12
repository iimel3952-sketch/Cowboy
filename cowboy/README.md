# 🤠 cowboy/ — Palmy Cowboy section

The `cowboy/` folder of the [Cowboy repo](https://github.com/iimel3952-sketch/Cowboy):
a self-contained mini-site with its own pages, styles, scripts, data and docs.
Live on GitHub Pages at **https://iimel3952-sketch.github.io/Cowboy/cowboy/**
(main site: https://iimel3952-sketch.github.io/Cowboy/).

Boots, hats, bootcut jeans, shirts and belts — including the size-8 boots
spotlight. Seed listings are marked **DEMO** (real product photos from
`../assets/`); real sign-in and payments are not connected yet, so there is
no fake checkout. Saved items, offers, messages and listings you post are
stored in your browser under the same `palmy-cowboy:*` keys as the main
site, so both share one saved list until the `../backend/` API is deployed.

## 📁 What's in here

| Folder / file | What it does |
| --- | --- |
| [`index.html`](index.html) | Cowboy home — stats, categories, featured listings, folder map |
| [`pages/boots.html`](pages/boots.html) · [`hats`](pages/hats.html) · [`jeans`](pages/jeans.html) · [`shirts`](pages/shirts.html) · [`belts`](pages/belts.html) | One page per cowboy thing — hero photo, live count, sort, listings, other categories |
| [`pages/marketplace.html`](pages/marketplace.html) | Search, category chips, size-8 filter, max price, sort |
| [`pages/listing.html`](pages/listing.html) | Listing detail (`?id=ariat-rambler`) — save, offer, message, similar |
| [`pages/sell.html`](pages/sell.html) | Post a listing (validated) + your listings, delete |
| [`pages/saved.html`](pages/saved.html) | Everything you saved |
| [`pages/size-guide.html`](pages/size-guide.html) | Boot size chart (US men's/women's/EU), fit tips, print |
| [`pages/help.html`](pages/help.html) | Searchable help answers |
| [`css/cowboy.css`](css/cowboy.css) | Dark western theme, responsive |
| [`css/print.css`](css/print.css) | Print styles for the size chart / listings |
| [`js/format.js`](js/format.js) | `esc`, `money`, `slugify` (browser + Node) |
| [`js/filters.js`](js/filters.js) | Pure filter/sort/count/similar logic (unit-tested) |
| [`js/validate.js`](js/validate.js) | Sell-form + offer validation (unit-tested) |
| [`js/store.js`](js/store.js) | localStorage store, shared keys with the main site |
| [`js/nav.js`](js/nav.js) | Shared header/footer for every page |
| [`js/catalog.js`](js/catalog.js) | Loads `data/*.json`, renders listing cards, save buttons |
| [`js/category.js`](js/category.js) | Shared script for the five category pages |
| `js/home.js` … `js/help.js` | One script per page |
| [`data/listings.json`](data/listings.json) | Seed catalog (DEMO listings, real photos) |
| [`data/categories.json`](data/categories.json) | Boots / hats / bootcut jeans / shirts / belts (+ each category's page) |
| [`data/photos.json`](data/photos.json) | Photo manifest: file, category, listing id, alt text |
| [`photos/`](photos/README.md) | Real product photos (mirrored in `../assets/`, which Pages serves) |
| [`data/size-guide.json`](data/size-guide.json) | Size chart rows + fit tips |
| [`data/help.json`](data/help.json) | Help questions and answers |
| [`docs/`](docs/README.md) | How it works, data format, running locally, backend notes |
| [`test/cowboy.test.js`](test/cowboy.test.js) | Node tests for data + logic |

Deep links work: `pages/boots.html`, `pages/hats.html`, `pages/jeans.html`,
`pages/shirts.html`, `pages/belts.html`, `pages/marketplace.html?cat=Boots&size8=1`,
`pages/listing.html?id=ariat-rambler`.

## ▶️ Run it

Pages read `data/*.json` with `fetch()`, so serve the repo over HTTP
(opening the files directly with `file://` will not load the data):

```sh
# from the repo root
python3 -m http.server 8000
# then open http://localhost:8000/cowboy/
```

Tests (Node 22+):

```sh
node --test cowboy/test/*.test.js
```

More detail in [`docs/`](docs/README.md).
