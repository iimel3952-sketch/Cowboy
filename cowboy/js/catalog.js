"use strict";
/* Loads data/*.json and renders listing cards.
   Image paths in listings.json are repo-root relative ("assets/boot-rambler.jpg",
   mirrored in cowboy/photos/ — see data/photos.json); imgUrl() rebases them
   for pages inside cowboy/ and cowboy/pages/. "photos/..." paths are
   cowboy/-relative and rebase with base only. */
(function () {
  const { esc, money } = window.CowboyFormat;
  async function loadJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(url + " returned HTTP " + res.status);
    return res.json();
  }
  /* base: path from current page to cowboy/ ("" or "../") */
  async function loadListings(base) {
    const data = await loadJson(base + "data/listings.json");
    const mine = window.CowboyStore ? window.CowboyStore.myListings() : [];
    return [...mine, ...data.listings];
  }
  function imgUrl(base, listing) {
    if (!listing.img) return "";
    if (/^(https?:|data:|\/)/.test(listing.img)) return listing.img;
    if (listing.img.startsWith("photos/")) return base + listing.img;
    return base + "../" + listing.img; // cowboy/ -> repo root assets/
  }
  function listingCard(base, listing, saved) {
    const isSaved = saved && saved.has(listing.id);
    return '<article class="card">' +
      (listing.img ? '<img src="' + esc(imgUrl(base, listing)) + '" alt="' + esc(listing.title) + '" loading="lazy">' : "") +
      "<h3>" + esc(listing.title) + "</h3>" +
      '<p class="price">' + money(listing.price) + "</p>" +
      "<p>" +
      '<span class="badge">' + esc(listing.category) + "</span>" +
      (listing.size ? '<span class="badge hot">Size ' + esc(listing.size) + "</span>" : "") +
      (listing.demo ? '<span class="badge">DEMO</span>' : "") +
      "</p>" +
      '<p class="muted">' + esc(listing.blurb || "") + "</p>" +
      '<p class="muted">' + esc(listing.condition || "") +
      (listing.location ? " · " + esc(listing.location) : "") + "</p>" +
      '<a class="btn small" href="' + base + "pages/listing.html?id=" + encodeURIComponent(listing.id) + '">View</a> ' +
      '<button class="btn small ghost" data-save="' + esc(listing.id) + '" aria-pressed="' + !!isSaved + '">' +
      (isSaved ? "Saved ✓" : "Save") + "</button>" +
      "</article>";
  }
  /* Wire every [data-save] button inside a container (event delegation). */
  function wireSaveButtons(container, onChange) {
    container.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-save]");
      if (!btn) return;
      const saved = window.CowboyStore.toggleSaved(btn.dataset.save);
      const isSaved = saved.has(btn.dataset.save);
      btn.setAttribute("aria-pressed", String(isSaved));
      btn.textContent = isSaved ? "Saved ✓" : "Save";
      if (window.CowboyNav) window.CowboyNav.refreshSavedCount();
      if (onChange) onChange(saved);
    });
  }
  function loadError(el) {
    el.innerHTML = '<div class="card"><h3>Could not load the catalog data</h3>' +
      '<p class="muted">The pages in <code>cowboy/</code> read <code>data/*.json</code> with ' +
      "<code>fetch()</code>, which browsers block on <code>file://</code> URLs. " +
      "Serve the repo over HTTP instead — see <code>cowboy/docs/running-locally.md</code> — " +
      "or open the live GitHub Pages site.</p></div>";
  }
  window.CowboyCatalog = { loadJson, loadListings, imgUrl, listingCard, wireSaveButtons, loadError };
})();
