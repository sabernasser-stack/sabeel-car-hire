/* Shared helpers for Sabeel: dates, the search state, and the small card renderer. */
const DAY = 86400000;
const KEY = "sabeel.search";
const PICK_KEY = "sabeel.pick";

function iso(d) { return d.toISOString().slice(0, 10); }
function addDays(dateStr, n) { return iso(new Date(new Date(dateStr + "T12:00:00").getTime() + n * DAY)); }
function today() { return iso(new Date()); }

function readSearch() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { s = null; }
  if (!s || !s.from || !s.to) s = { city: "cai", from: addDays(today(), 2), to: addDays(today(), 5) };
  if (s.from < today()) s.from = addDays(today(), 1);
  if (s.to <= s.from) s.to = addDays(s.from, 2);
  return s;
}
function saveSearch(s) { localStorage.setItem(KEY, JSON.stringify(s)); }

function rentalDays(s) {
  const a = new Date(s.from + "T12:00:00"), b = new Date(s.to + "T12:00:00");
  return Math.max(1, Math.round((b - a) / DAY));
}
function carTotal(car, days) { return car.rate * days; }
function extrasTotal(ids, days) {
  return EXTRAS.filter(e => ids.indexOf(e.id) > -1).reduce((n, e) => n + e.price * days, 0);
}
function prettyDate(s) {
  const d = new Date(s + "T12:00:00");
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}
function carById(id) { return CARS.filter(c => c.id === id)[0]; }

function cardHTML(car, days) {
  return `<article class="card">
    <div class="car-art ${car.tone}">${carArt(car)}</div>
    <div class="card-body">
      <div class="card-top"><h3>${car.name}</h3><span class="tag">${car.cls}</span></div>
      <ul class="specs"><li>${car.seats} seats</li><li>${car.trans}</li><li>${car.bags} bags</li><li>${car.fuel}</li></ul>
      <div class="price"><strong>${money(car.rate)}</strong><span>/ day</span></div>
      <p class="total" style="font-size:13px;color:var(--muted)">${money(carTotal(car, days))} for ${days} ${days === 1 ? "day" : "days"}</p>
      <a class="btn btn-ghost" href="fleet.html?car=${car.id}">View and book</a>
    </div>
  </article>`;
}

/* index page wiring */
(function initIndex() {
  const form = document.getElementById("search");
  if (!form) return;
  const s = readSearch();
  const city = document.getElementById("city");
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const count = document.getElementById("dayCount");

  city.value = s.city; from.value = s.from; to.value = s.to;
  from.min = today(); to.min = addDays(today(), 1);

  function sync() {
    if (to.value <= from.value) to.value = addDays(from.value, 1);
    const days = rentalDays({ from: from.value, to: to.value });
    count.textContent = days + (days === 1 ? " day" : " days") + " · " + prettyDate(from.value) + " to " + prettyDate(to.value);
  }
  from.addEventListener("change", sync); to.addEventListener("change", sync); sync();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    saveSearch({ city: city.value, from: from.value, to: to.value });
    location.href = "fleet.html";
  });

  const popular = CARS.filter(c => c.popular).slice(0, 3);
  const days = rentalDays(s);
  document.getElementById("popularCards").innerHTML = popular.map(c => cardHTML(c, days)).join("");
})();
