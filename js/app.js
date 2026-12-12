"use strict";
/* Palmy Cowboy — full MULTI-PAGE marketplace + docs website logic.
   Separate pages: index.html at root, the rest in page/ (marketplace / sell / saved / offers / messages /
   app / photos / categories / notifications / repos / docs / backend /
   help / run — all share this file and css/style.css.
   Catalog is embedded so GitHub Pages works with no server.
   Saves / offers / messages / your listings persist in localStorage
   (shared across every page) until the shared backend/ API is deployed.
   No fake auth or payments. Every render guards for its page's elements. */

// index.html lives at the repo root; every other page lives in page/.
// Prefixes keep assets/ and page links correct from both levels.
const IN_PAGE_FOLDER = /\/page\/[^/]*$/.test(location.pathname);
const ROOT_PREFIX = IN_PAGE_FOLDER ? "../" : "";
const PAGE_PREFIX = IN_PAGE_FOLDER ? "" : "page/";

const CATALOG = [
  { id: "ariat-rambler", title: "Ariat Rambler", category: "Boots", price: 151.96, size: "8", condition: "New", location: "Gulf Breeze, FL", img: ROOT_PREFIX + "assets/boot-rambler.jpg", seller: "Palmy Cowboy", demo: true, blurb: "Boots · Size 8 spotlight. Round toe, all-day wear pick." },
  { id: "tecovas-dusty", title: "Tecovas Dusty", category: "Boots", price: 236, size: "", condition: "New", location: "Gulf Breeze, FL", img: ROOT_PREFIX + "assets/boot-dusty.jpg", seller: "Palmy Cowboy", demo: true, blurb: "Boots. Classic western profile." },
  { id: "amarillo-hat", title: "Amarillo Hat", category: "Hats", price: null, size: "", condition: "New", location: "Gulf Breeze, FL", img: ROOT_PREFIX + "assets/hat-amarillo.jpg", seller: "Palmy Cowboy", demo: true, blurb: "Hats. See store for price and sizes." },
  { id: "admiral-jeans", title: "Admiral Bootcut Jeans", category: "Bootcut jeans", price: null, size: "", condition: "New", location: "Gulf Breeze, FL", img: ROOT_PREFIX + "assets/jean-admiral.jpg", seller: "Palmy Cowboy", demo: true, blurb: "Bootcut jeans that sit right over boots." },
  { id: "ariat-team-shirt", title: "Ariat Team Shirt", category: "Shirts", price: null, size: "", condition: "New", location: "Gulf Breeze, FL", img: ROOT_PREFIX + "assets/shirt-ariat-team.jpg", seller: "Palmy Cowboy", demo: true, blurb: "Shirts. See store for price and sizes." },
  { id: "tooled-belt", title: "Tooled Belt", category: "Belts", price: null, size: "", condition: "New", location: "Gulf Breeze, FL", img: ROOT_PREFIX + "assets/belt-tooled.jpg", seller: "Palmy Cowboy", demo: true, blurb: "Belts. Tooled leather look." }
];

const REPOS = [
  ["Cowboy", "https://github.com/iimel3952-sketch/Cowboy", "This multi-page marketplace + docs website — index/marketplace/sell/saved/offers/messages/app/photos/categories/notifications/repos/docs/backend/help/run pages + css/ + js/ + backend/, live on GitHub Pages."],
  ["Palmy-Cowboy-App", "https://github.com/iimel3952-sketch/Palmy-Cowboy-App", "Expo mobile app — Shop / Sell / Saved / Menu, marketplace screens, on-device SQLite, backend/ folder inside."],
  ["Palmy-Cowboy-Website", "https://github.com/iimel3952-sketch/Palmy-Cowboy-Website", "Marketplace website — catalog of real store products, marketplace screens, backend/ folder inside."],
  ["Palmy-Cowboy-Main-Website", "https://github.com/iimel3952-sketch/Palmy-Cowboy-Main-Website", "Main public site — shop front door, categories, app + marketplace links."]
];

const DOCS = [
  ["Marketplace screens", "Marketplace page: browse, search, filter by category, size-8 boots filter, sort by price/name, listing detail, similar items by category."],
  ["Sell a listing", "Post title, category, price, size, condition, location and description. Your listing appears in Marketplace and Your listings, stored in this browser until the backend is deployed."],
  ["Saved items", "Save any listing; the Saved page and nav count update instantly and persist across reloads (localStorage today, GET/POST /api/saved on the backend)."],
  ["Offers", "Make an offer from a listing. Offers list shows amount and status; withdraw anytime. Accepting only marks a listing reserved — payments are not connected yet."],
  ["Messages", "Message a seller from a listing; threads live on the Messages page. Backend equivalent: POST /api/conversations and /api/conversations/:id/messages."],
  ["Backend API", "backend/ is a zero-dependency Node 22+ API: GET /health, /api/listings, offers, saved, categories, locations, stats, conversations, notifications, reviews, follows, search alerts, reports, recommendations, price history. Run: cd backend && npm run dev (port 8787)."],
  ["Auth — honest status", "Real sign-in is not connected yet. POST /api/auth/login and /api/auth/signup return 501 auth_not_configured. There are no fake logins on this site."],
  ["App testing", "Expo app: npx expo start --port 8083 --tunnel, then open in Expo Go. Set EXPO_PUBLIC_API_URL once the backend is deployed."],
  ["Deploying the backend", "Deploy backend/ to any Node 22+ host, then point the app (EXPO_PUBLIC_API_URL) and websites (PALMY_COWBOY_API_URL) at it so listings, offers and saved items are shared everywhere."],
  ["App page", "page/app.html: Expo app screens (Shop / Sell / Saved / Menu), Expo Go test steps (npx expo start --port 8083 --tunnel) and honest store status — no fake store buttons."],
  ["Photos page", "page/photos.html: real product photos, searchable; open any photo to jump to its Marketplace listing."],
  ["Categories page", "page/categories.html: boots, hats, bootcut jeans, shirts and belts with listing counts; pick one to browse it in the Marketplace."],
  ["Notifications page", "page/notifications.html: saved items, offers and conversations at a glance (this browser today, backend notifications API once deployed)."],
  ["Backend page", "page/backend.html: backend/ API routes, run commands and a live /health check against a locally started backend."],
  ["Help page", "page/help.html: searchable quick answers for buying, selling, saved items, offers and messages."]
];

const HELP = [
  ["How do I buy something?", "Open a listing in the Marketplace, then make an offer or message the seller. Payments are not connected yet, so there is no fake checkout — accepting an offer only marks a listing reserved."],
  ["How do I sell?", "Use the Sell page: title, category, price, size, condition, location and description. Your listing appears in the Marketplace right away (stored in this browser until the backend is deployed)."],
  ["Where are my saved items?", "Tap Save on any listing; everything is on the Saved page and the nav count updates instantly. Saved items persist across pages and reloads."],
  ["Size 8 boots?", "In the Marketplace, tick \u201cSize 8 boots only\u201d — the Ariat Rambler size-8 spotlight ($151.96) is the all-day-wear pick."],
  ["Offers and messages", "Make an offer or message a seller from any listing. Track them on the Offers and Messages pages; withdraw an offer anytime."],
  ["Is there an app?", "Yes — the Expo app (Shop / Sell / Saved / Menu). See the App page for Expo Go test steps. No App Store / Google Play listing yet."],
  ["Accounts and payments — honest status", "Real sign-in is not connected yet (auth returns 501 auth_not_configured) and payments are not connected. Seed listings are marked DEMO."]
];

const store = {
  get(key, fallback) { try { const v = JSON.parse(localStorage.getItem("palmy-cowboy:" + key)); return v == null ? fallback : v; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem("palmy-cowboy:" + key, JSON.stringify(value)); } catch {} }
};

let myListings = store.get("myListings", []);
let saved = new Set(store.get("saved", []));
let offers = store.get("offers", []);
let threads = store.get("threads", []);
let activeCategory = "All";
let selectedId = null;

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (p) => (p == null || p === "" ? "See store" : "$" + Number(p).toFixed(2).replace(/\.00$/, ""));
const allListings = () => [...myListings, ...CATALOG];
const byId = (id) => allListings().find((l) => l.id === id);

function persist() {
  store.set("myListings", myListings);
  store.set("saved", [...saved]);
  store.set("offers", offers);
  store.set("threads", threads);
}

function listingCard(l) {
  const isSaved = saved.has(l.id);
  return `<article class="card">
    ${l.img ? `<img src="${esc(l.img)}" alt="${esc(l.title)}">` : ""}
    <p><span class="badge">${esc(l.category)}</span>${l.size ? `<span class="badge hot">Size ${esc(l.size)}</span>` : ""}${l.demo ? `<span class="badge">DEMO</span>` : ""}${l.mine ? `<span class="badge hot">Yours</span>` : ""}</p>
    <h3>${esc(l.title)}</h3>
    <p class="muted">${esc(l.blurb || l.description || "")}</p>
    <p class="muted">${esc(l.condition || "")}${l.location ? " · " + esc(l.location) : ""} · Seller: ${esc(l.seller || "You")}</p>
    <p class="price">${money(l.price)}</p>
    <button class="btn small" data-open="${esc(l.id)}">Open</button>
    <button class="btn small ghost" data-save="${esc(l.id)}" aria-pressed="${isSaved}">${isSaved ? "Saved ✓" : "Save"}</button>
  </article>`;
}

function visibleListings() {
  const q = ($("#search")?.value || "").trim().toLowerCase();
  const size8 = $("#size8")?.checked || false;
  const sort = $("#sort")?.value || "featured";
  let list = allListings().filter((l) =>
    (activeCategory === "All" || l.category === activeCategory) &&
    (!size8 || (l.category === "Boots" && String(l.size) === "8")) &&
    (!q || [l.title, l.category, l.size, l.blurb, l.description, l.location].join(" ").toLowerCase().includes(q)));
  if (sort === "low") list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === "high") list.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));
  return list;
}

function renderStats() {
  const list = allListings();
  const cats = new Set(list.map((l) => l.category)).size;
  if ($("#stats")) $("#stats").innerHTML = [
    [list.length, "listings"], [cats, "categories"], [saved.size, "saved"],
    [offers.length, "offers"], [threads.length, "conversations"], [REPOS.length, "GitHub repos"]
  ].map(([n, label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`).join("");
  document.querySelectorAll("#savedCount").forEach((el) => { el.textContent = saved.size; });
}

function renderChips() {
  const cats = ["All", ...new Set(allListings().map((l) => l.category))];
  if ($("#categoryChips")) $("#categoryChips").innerHTML = cats.map((c) =>
    `<button class="chip${c === activeCategory ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  if ($("#categoryGrid")) $("#categoryGrid").innerHTML = cats.slice(1).map((c) => {
    const items = allListings().filter((l) => l.category === c);
    const priced = items.filter((l) => l.price != null).map((l) => l.price);
    return `<article class="card"><h3>${esc(c)}</h3>
      <p class="muted">${items.length} listing${items.length === 1 ? "" : "s"}${priced.length ? " · from " + money(Math.min(...priced)) : " · see store for prices"}</p>
      <button class="btn small ghost" data-cat="${esc(c)}">Browse ${esc(c)}</button></article>`;
  }).join("");
}

function renderMarketplace() {
  if (!$("#listingGrid")) return;
  const list = visibleListings();
  $("#listingGrid").innerHTML = list.map(listingCard).join("");
  $("#emptyState").hidden = list.length > 0;
  $("#resultCount").textContent = list.length + " listing" + (list.length === 1 ? "" : "s") + (activeCategory !== "All" ? " in " + activeCategory : "");
}

function renderSaved() {
  if (!$("#savedGrid")) return;
  const list = allListings().filter((l) => saved.has(l.id));
  $("#savedGrid").innerHTML = list.map(listingCard).join("");
  $("#savedEmpty").hidden = list.length > 0;
}

function renderMine() {
  if (!$("#myListings")) return;
  $("#myListings").innerHTML = myListings.length
    ? myListings.map((l) => listingCard(l) + "").join("")
    : `<p class="card muted">You have not posted a listing yet.</p>`;
}

function renderOffers() {
  if (!$("#offerList")) return;
  $("#offersEmpty").hidden = offers.length > 0;
  $("#offerList").innerHTML = offers.map((o, i) => `<div class="card">
    <h3>${money(o.amount)} — ${esc(o.title)}</h3>
    <p class="muted">Status: ${esc(o.status)}${o.message ? " · “" + esc(o.message) + "”" : ""}</p>
    ${o.status === "sent" ? `<button class="btn small ghost" data-withdraw="${i}">Withdraw offer</button>` : ""}
  </div>`).join("");
}

function renderThreads() {
  if (!$("#threadList")) return;
  $("#messagesEmpty").hidden = threads.length > 0;
  $("#threadList").innerHTML = threads.map((t, i) => `<div class="card">
    <h3>${esc(t.title)} — ${esc(t.seller)}</h3>
    ${t.messages.map((m) => `<p class="muted"><b>${esc(m.from)}:</b> ${esc(m.text)}</p>`).join("")}
    <form data-reply="${i}" class="toolbar"><input name="text" required maxlength="500" placeholder="Reply…" aria-label="Reply"><button class="btn small" type="submit">Send</button></form>
  </div>`).join("");
}

function openDetail(id) {
  const l = byId(id);
  if (!l) return;
  if (!$("#detail")) { location.href = PAGE_PREFIX + "marketplace.html?open=" + encodeURIComponent(id); return; }
  selectedId = id;
  const similar = allListings().filter((x) => x.category === l.category && x.id !== l.id);
  $("#detail").hidden = false;
  $("#detailCard").innerHTML = `
    ${l.img ? `<img src="${esc(l.img)}" alt="${esc(l.title)}">` : "<div></div>"}
    <div>
      <p><span class="badge">${esc(l.category)}</span>${l.size ? `<span class="badge hot">Size ${esc(l.size)}</span>` : ""}${l.demo ? `<span class="badge">DEMO</span>` : ""}</p>
      <h3>${esc(l.title)}</h3>
      <p class="price">${money(l.price)}</p>
      <p class="muted">${esc(l.blurb || l.description || "")}</p>
      <p class="muted">Condition: ${esc(l.condition || "—")} · Location: ${esc(l.location || "—")} · Seller: ${esc(l.seller || "You")}</p>
      <button class="btn small ghost" data-save="${esc(l.id)}" aria-pressed="${saved.has(l.id)}">${saved.has(l.id) ? "Saved ✓" : "Save"}</button>
      <form id="offerForm" class="form" style="margin-top:14px">
        <label>Your offer (USD) <input name="amount" type="number" min="1" step="0.01" required placeholder="120"></label>
        <label>Message <input name="message" maxlength="200" placeholder="Can pick up this week"></label>
        <button class="btn" type="submit">Make offer</button>
      </form>
      <form id="messageForm" class="form" style="margin-top:10px">
        <label class="wide">Message seller <input name="text" required maxlength="500" placeholder="Is this still available?"></label>
        <button class="btn ghost" type="submit">Send message</button>
      </form>
      <p id="detailMsg" class="muted" role="status"></p>
      ${similar.length ? `<h3>More like this</h3><div class="grid">${similar.map(listingCard).join("")}</div>` : ""}
    </div>`;
  $("#detail").scrollIntoView({ behavior: "smooth" });

  $("#offerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    offers.unshift({ listingId: l.id, title: l.title, amount: Number(fd.get("amount")), message: fd.get("message"), status: "sent" });
    persist(); renderAll();
    $("#detailMsg").textContent = "Offer sent — see the Offers page (page/offers.html). Payments are not connected yet.";
  });
  $("#messageForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = new FormData(e.target).get("text");
    let t = threads.find((x) => x.listingId === l.id);
    if (!t) { t = { listingId: l.id, title: l.title, seller: l.seller || "You", messages: [] }; threads.unshift(t); }
    t.messages.push({ from: "You", text });
    persist(); renderAll();
    $("#detailMsg").textContent = "Message sent — see the Messages page (page/messages.html).";
  });
}

function renderRepos() {
  if (!$("#repoTable")) return;
  const q = ($("#repoSearch")?.value || "").trim().toLowerCase();
  $("#repoTable").innerHTML = REPOS
    .filter(([name, , desc]) => !q || (name + " " + desc).toLowerCase().includes(q))
    .map(([name, url, desc]) => `<tr><td><a href="${url}">${esc(name)}</a></td><td>${esc(desc)}</td></tr>`).join("");
}

function renderDocs() {
  if (!$("#docGrid")) return;
  const q = ($("#docSearch")?.value || "").trim().toLowerCase();
  $("#docGrid").innerHTML = DOCS
    .filter(([t, b]) => !q || (t + " " + b).toLowerCase().includes(q))
    .map(([t, b]) => `<article class="card"><h3>${esc(t)}</h3><p class="muted">${esc(b)}</p></article>`).join("")
    || `<p class="card muted">No docs match that search.</p>`;
}

function renderPhotos() {
  if (!$("#photoGrid")) return;
  const q = ($("#photoSearch")?.value || "").trim().toLowerCase();
  const list = CATALOG.filter((l) => !q ||
    [l.title, l.category, l.size, l.blurb].join(" ").toLowerCase().includes(q));
  $("#photoGrid").innerHTML = list.map((l) => `<article class="card">
    <img src="${esc(l.img)}" alt="${esc(l.title)}"><h3>${esc(l.title)}</h3>
    <p class="muted">${esc(l.category)}${l.size ? " · Size " + esc(l.size) + " spotlight" : ""}</p>
    <p class="price">${money(l.price)}</p>
    <button class="btn small" data-open="${esc(l.id)}">Open listing</button>
    <button class="btn small ghost" data-save="${esc(l.id)}" aria-pressed="${saved.has(l.id)}">${saved.has(l.id) ? "Saved ✓" : "Save"}</button></article>`).join("");
  if ($("#photosEmpty")) $("#photosEmpty").hidden = list.length > 0;
}

function renderNotifications() {
  if (!$("#notificationList")) return;
  const items = [
    ...offers.map((o) => ["💬 Offer", `${money(o.amount)} — ${o.title} (${o.status})`, PAGE_PREFIX + "offers.html"]),
    ...threads.map((t) => ["✉️ Message", `${t.title} — ${t.seller}: ${t.messages.length} message${t.messages.length === 1 ? "" : "s"}`, PAGE_PREFIX + "messages.html"]),
    ...allListings().filter((l) => saved.has(l.id)).map((l) => ["🔖 Saved", l.title, PAGE_PREFIX + "saved.html"]),
    ...myListings.map((l) => ["🏷️ Your listing", l.title, PAGE_PREFIX + "sell.html"])
  ];
  $("#notificationList").innerHTML = items.map(([kind, text, href]) =>
    `<div class="card"><h3>${esc(kind)}</h3><p class="muted">${esc(text)}</p><a class="btn small ghost" href="${href}">Open</a></div>`).join("");
  if ($("#notificationsEmpty")) $("#notificationsEmpty").hidden = items.length > 0;
}

function renderHelp() {
  if (!$("#helpGrid")) return;
  const q = ($("#helpSearch")?.value || "").trim().toLowerCase();
  $("#helpGrid").innerHTML = HELP
    .filter(([t, b]) => !q || (t + " " + b).toLowerCase().includes(q))
    .map(([t, b]) => `<article class="card"><h3>${esc(t)}</h3><p class="muted">${esc(b)}</p></article>`).join("")
    || `<p class="card muted">No help topics match that search.</p>`;
}

function renderFeatured() {
  if (!$("#featuredGrid")) return;
  $("#featuredGrid").innerHTML = allListings().slice(0, 6).map(listingCard).join("");
}

function renderAll() {
  renderStats(); renderChips(); renderMarketplace(); renderSaved();
  renderMine(); renderOffers(); renderThreads(); renderRepos(); renderDocs(); renderPhotos(); renderNotifications(); renderHelp(); renderFeatured();
}

document.addEventListener("click", (e) => {
  const open = e.target.closest("[data-open]");
  if (open) return openDetail(open.dataset.open);
  const save = e.target.closest("[data-save]");
  if (save) {
    saved.has(save.dataset.save) ? saved.delete(save.dataset.save) : saved.add(save.dataset.save);
    persist(); renderAll();
    if (selectedId && $("#detail") && !$("#detail").hidden) openDetail(selectedId);
    return;
  }
  const chip = e.target.closest("[data-cat]");
  if (chip) {
    if (!$("#listingGrid")) { location.href = PAGE_PREFIX + "marketplace.html?cat=" + encodeURIComponent(chip.dataset.cat); return; }
    activeCategory = chip.dataset.cat;
    renderChips(); renderMarketplace();
    $("#marketplace")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  const withdraw = e.target.closest("[data-withdraw]");
  if (withdraw) { offers[Number(withdraw.dataset.withdraw)].status = "withdrawn"; persist(); renderAll(); }
});

document.addEventListener("submit", (e) => {
  const reply = e.target.closest("[data-reply]");
  if (reply) {
    e.preventDefault();
    threads[Number(reply.dataset.reply)].messages.push({ from: "You", text: new FormData(reply).get("text") });
    persist(); renderAll();
  }
});

$("#search")?.addEventListener("input", renderMarketplace);
$("#sort")?.addEventListener("change", renderMarketplace);
$("#size8")?.addEventListener("change", renderMarketplace);
$("#repoSearch")?.addEventListener("input", renderRepos);
$("#docSearch")?.addEventListener("input", renderDocs);
$("#photoSearch")?.addEventListener("input", renderPhotos);
$("#helpSearch")?.addEventListener("input", renderHelp);

$("#sellForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const price = fd.get("price");
  const listing = {
    id: "mine-" + Date.now(), title: fd.get("title"), category: fd.get("category"),
    price: price === "" ? null : Number(price), size: fd.get("size"),
    condition: fd.get("condition"), location: fd.get("location"),
    description: fd.get("description"), seller: "You", mine: true, img: ""
  };
  myListings.unshift(listing);
  persist(); renderAll(); e.target.reset();
  $("#sellMsg").textContent = "Posted: " + listing.title + " — now on the Marketplace page and in Your listings below (stored in this browser until the backend is deployed).";
});

$("#healthBtn")?.addEventListener("click", async () => {
  const out = $("#healthOut");
  out.textContent = "Checking http://localhost:8787/health …";
  try {
    const res = await fetch("http://localhost:8787/health");
    const data = await res.json();
    out.textContent = "Backend reachable: " + JSON.stringify(data);
  } catch {
    out.textContent = "Backend not reachable from this page (expected on GitHub Pages until backend/ is deployed). Run: cd backend && npm run dev";
  }
});

document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
const params = new URLSearchParams(location.search);
if (params.get("cat")) activeCategory = params.get("cat");
if (params.get("q") && $("#search")) $("#search").value = params.get("q");
renderAll();
if (params.get("open")) openDetail(params.get("open"));
