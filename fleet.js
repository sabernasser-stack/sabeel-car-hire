/* Fleet page: filters, sorting, and the detail drawer with live pricing. */
(function () {
  const state = readSearch();
  let chosen = null;
  const picked = { extras: [] };

  const listEl = document.getElementById("list");
  const emptyEl = document.getElementById("empty");
  const countEl = document.getElementById("count");
  const sortEl = document.getElementById("sort");
  const cityEl = document.getElementById("city");
  const fromEl = document.getElementById("from");
  const toEl = document.getElementById("to");
  const subEl = document.getElementById("subtitle");

  Object.keys(CITIES).forEach(function (k) {
    const o = document.createElement("option");
    o.value = k; o.textContent = CITIES[k];
    cityEl.appendChild(o);
  });
  cityEl.value = state.city; fromEl.value = state.from; toEl.value = state.to;
  fromEl.min = today(); toEl.min = addDays(today(), 1);
  subEl.textContent = CITIES[state.city] + " · " + prettyDate(state.from) + " to " + prettyDate(state.to) + " · " + rentalDays(state) + " days";

  document.getElementById("searchbar").addEventListener("submit", function (e) {
    e.preventDefault();
    if (toEl.value <= fromEl.value) toEl.value = addDays(fromEl.value, 1);
    saveSearch({ city: cityEl.value, from: fromEl.value, to: toEl.value });
    location.reload();
  });

  function filters() {
    const cls = [].slice.call(document.querySelectorAll("[data-f=cls]:checked")).map(function (i) { return i.value; });
    const trans = [].slice.call(document.querySelectorAll("[data-f=trans]:checked")).map(function (i) { return i.value; });
    const seats = Number((document.querySelector("[name=seats]:checked") || {}).value || 0);
    const max = Number((document.querySelector("[name=max]:checked") || {}).value || 0);
    return { cls: cls, trans: trans, seats: seats, max: max };
  }

  function apply() {
    const f = filters();
    let rows = CARS.filter(function (c) {
      if (f.cls.length && f.cls.indexOf(c.cls) === -1) return false;
      if (f.trans.length && f.trans.indexOf(c.trans) === -1) return false;
      if (f.seats && c.seats < f.seats) return false;
      if (f.max && c.rate > f.max) return false;
      return true;
    });
    const sort = sortEl.value;
    rows.sort(function (a, b) {
      if (sort === "rate") return a.rate - b.rate;
      if (sort === "rate-desc") return b.rate - a.rate;
      if (sort === "seats") return b.seats - a.seats || a.rate - b.rate;
      return a.name.localeCompare(b.name);
    });

    const days = rentalDays(state);
    countEl.textContent = rows.length + (rows.length === 1 ? " car" : " cars") + " · " + days + " days";
    emptyEl.hidden = rows.length > 0;
    listEl.innerHTML = rows.map(function (car) {
      return '<article class="row">' +
        '<div class="car-art ' + car.tone + '">' + carArt(car) + '</div>' +
        '<div><div class="card-top"><h3>' + car.name + '</h3><span class="tag">' + car.cls + '</span></div>' +
        '<ul class="specs"><li>' + car.seats + ' seats</li><li>' + car.trans + '</li><li>' + car.bags + ' bags</li><li>' + car.fuel + '</li></ul>' +
        '<p style="font-size:13.5px;color:var(--muted)">Full-to-full fuel, third-party insurance and the second driver are included.</p></div>' +
        '<div class="row-side"><div class="price"><strong>' + money(car.rate) + '</strong><span>/ day</span></div>' +
        '<p class="total">' + money(carTotal(car, days)) + ' total</p>' +
        '<button class="btn btn-solid" data-view="' + car.id + '">View</button></div></article>';
    }).join("");
  }

  listEl.addEventListener("click", function (e) {
    const b = e.target.closest("[data-view]");
    if (b) openDrawer(b.getAttribute("data-view"));
  });
  document.querySelectorAll(".filters input").forEach(function (i) { i.addEventListener("change", apply); });
  sortEl.addEventListener("change", apply);

  /* drawer */
  const wrap = document.getElementById("drawerWrap");
  const body = document.getElementById("drawerBody");
  const title = document.getElementById("drawerTitle");
  const totalEl = document.getElementById("drawerTotal");
  const daysEl = document.getElementById("drawerDays");
  const go = document.getElementById("drawerGo");

  function priceDrawer() {
    const days = rentalDays(state);
    const base = carTotal(chosen, days);
    const ext = extrasTotal(picked.extras, days);
    totalEl.textContent = money(base + ext);
    daysEl.textContent = "for " + days + " days" + (ext ? ", extras in" : "");
  }

  function openDrawer(id) {
    chosen = carById(id);
    picked.extras = [];
    const days = rentalDays(state);
    title.textContent = chosen.name;
    body.innerHTML =
      '<div class="car-art ' + chosen.tone + '" style="border-radius:12px">' + carArt(chosen, true) + '</div>' +
      '<div class="spec-grid">' +
        '<div><span>Class</span><b>' + chosen.cls + '</b></div>' +
        '<div><span>Gearbox</span><b>' + chosen.trans + '</b></div>' +
        '<div><span>Seats</span><b>' + chosen.seats + '</b></div>' +
        '<div><span>Bags</span><b>' + chosen.bags + '</b></div>' +
        '<div><span>Fuel</span><b>' + chosen.fuel + '</b></div>' +
        '<div><span>Pick-up</span><b>' + CITIES[state.city].split(" — ")[1] + '</b></div>' +
      '</div>' +
      '<h3 style="font-family:inherit;font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:10px">Add to the rental</h3>' +
      '<ul class="extras">' + EXTRAS.map(function (x) {
        return '<label class="extra"><input type="checkbox" data-extra="' + x.id + '">' +
          '<span><b>' + x.name + '</b><small>' + x.note + '</small></span>' +
          '<span class="p">' + (x.price ? money(x.price) + "/day" : "Included") + '</span></label>';
      }).join("") + '</ul>' +
      '<div class="breakdown" id="breakdown"></div>';

    const bd = body.querySelector("#breakdown");
    function paint() {
      const base = carTotal(chosen, days);
      const ext = extrasTotal(picked.extras, days);
      const rows = ['<div><span>' + chosen.name + ' × ' + days + ' days</span><span>' + money(base) + '</span></div>'];
      EXTRAS.filter(function (x) { return picked.extras.indexOf(x.id) > -1 && x.price; }).forEach(function (x) {
        rows.push('<div><span>' + x.name + '</span><span>' + money(x.price * days) + '</span></div>');
      });
      rows.push('<div><span>Airport and city fee</span><span>Included</span></div>');
      rows.push('<div><span>Insurance</span><span>Included</span></div>');
      rows.push('<div class="sum"><span>Total</span><span>' + money(base + ext) + '</span></div>');
      bd.innerHTML = rows.join("");
      priceDrawer();
    }
    body.querySelectorAll("[data-extra]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        const id = cb.getAttribute("data-extra");
        if (cb.checked) picked.extras.push(id);
        else picked.extras = picked.extras.filter(function (x) { return x !== id; });
        paint();
      });
    });
    paint();
    wrap.classList.add("on"); wrap.setAttribute("aria-hidden", "false");
    go.onclick = function (e) {
      e.preventDefault();
      localStorage.setItem(PICK_KEY, JSON.stringify({ car: chosen.id, city: state.city, from: state.from, to: state.to, extras: picked.extras }));
      location.href = "booking.html";
    };
    document.getElementById("drawerClose").focus();
  }

  function closeDrawer() { wrap.classList.remove("on"); wrap.setAttribute("aria-hidden", "true"); }
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  document.getElementById("drawerBack").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });

  apply();

  const wanted = new URLSearchParams(location.search).get("car");
  if (wanted && carById(wanted)) openDrawer(wanted);
})();
