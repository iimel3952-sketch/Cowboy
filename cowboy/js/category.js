"use strict";
/* cowboy/pages/{boots,hats,jeans,shirts,belts}.html — one script for all five
   category pages. The page sets <body data-category="Boots" data-slug="boots">;
   listings come from ../data/listings.json (+ your own posted listings),
   the hero photo from ../data/photos.json. Sort is client-side, real data. */
(async function () {
  const base = "../";
  const category = document.body.dataset.category;
  const slug = document.body.dataset.slug;
  CowboyNav.render({ base, active: slug });
  const grid = document.getElementById("categoryGrid");
  const countEl = document.getElementById("categoryCount");
  const sortEl = document.getElementById("categorySort");
  const heroEl = document.getElementById("categoryPhoto");
  const othersEl = document.getElementById("otherCategories");
  try {
    const [listings, cats, photos] = await Promise.all([
      CowboyCatalog.loadListings(base),
      CowboyCatalog.loadJson(base + "data/categories.json"),
      CowboyCatalog.loadJson(base + "data/photos.json")
    ]);
    const mine = CowboyFilters.filterListings(listings, { category });
    const photo = photos.photos.find((p) => p.category === category);
    if (photo && heroEl) {
      heroEl.innerHTML = '<img src="' + CowboyFormat.esc(base + "../" + photo.servedFrom) +
        '" alt="' + CowboyFormat.esc(photo.alt) + '" style="width:100%;max-height:420px;object-fit:cover;border-radius:20px;border:1px solid var(--line)">' +
        '<p class="muted">' + CowboyFormat.esc(photo.alt) + ' · photo in <code>cowboy/photos/' +
        CowboyFormat.esc(photo.file) + "</code></p>";
    }
    function draw() {
      const sorted = CowboyFilters.sortListings(mine, sortEl ? sortEl.value : "featured");
      countEl.textContent = mine.length + " listing(s) in " + category +
        (category === "Boots" ? " · size-8 spotlight included" : "");
      grid.innerHTML = sorted.length
        ? sorted.map((l) => CowboyCatalog.listingCard(base, l, CowboyStore.savedIds())).join("")
        : '<div class="card"><h3>Nothing here yet</h3><p class="muted">No ' +
          CowboyFormat.esc(category) + ' listings right now — <a href="sell.html">post the first one</a>.</p></div>';
    }
    if (sortEl) sortEl.addEventListener("change", draw);
    CowboyCatalog.wireSaveButtons(grid, draw);
    draw();
    if (othersEl) {
      othersEl.innerHTML = cats.categories
        .filter((c) => c.name !== category)
        .map((c) => '<a class="btn small ghost" href="' + CowboyFormat.esc(c.page.replace("pages/", "")) + '">' +
          c.icon + " " + CowboyFormat.esc(c.name) + "</a>")
        .join(" ");
    }
  } catch (err) {
    CowboyCatalog.loadError(grid);
  }
})();
