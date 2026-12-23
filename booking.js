/* Booking page: summary from the fleet choice, extras, validation, confirmation. */
(function () {
  let pick = null;
  try { pick = JSON.parse(localStorage.getItem(PICK_KEY) || "null"); } catch (e) { pick = null; }
  if (!pick || !carById(pick.car)) {
    const s = readSearch();
    pick = { car: "corolla", city: s.city, from: s.from, to: s.to, extras: [] };
  }
  const car = carById(pick.car);
  const days = rentalDays(pick);
  const extras = pick.extras.slice();

  const citySel = document.getElementById("bCity");
  Object.keys(CITIES).forEach(function (k) {
    const o = document.createElement("option"); o.value = k; o.textContent = CITIES[k]; citySel.appendChild(o);
  });
  citySel.value = pick.city;
  document.getElementById("datesLine").textContent = prettyDate(pick.from) + " to " + prettyDate(pick.to) + " · " + days + " days";

  document.getElementById("sumCar").innerHTML =
    '<div class="car-art ' + car.tone + '">' + carArt(car) + '</div>' +
    '<div><b>' + car.name + '</b><small>' + car.cls + ' · ' + car.trans + ' · ' + car.seats + ' seats</small></div>';

  const list = document.getElementById("extrasList");
  list.innerHTML = EXTRAS.map(function (x) {
    const on = extras.indexOf(x.id) > -1 ? " checked" : "";
    return '<label class="extra"><input type="checkbox" data-extra="' + x.id + '"' + on + '>' +
      '<span><b>' + x.name + '</b><small>' + x.note + '</small></span>' +
      '<span class="p">' + (x.price ? money(x.price) + "/day" : "Included") + '</span></label>';
  }).join("");

  function paint() {
    const base = carTotal(car, days);
    const ext = extrasTotal(extras, days);
    const lines = ['<div><span>' + car.name + ' × ' + days + ' days</span><span>' + money(base) + '</span></div>'];
    EXTRAS.filter(function (x) { return extras.indexOf(x.id) > -1 && x.price; }).forEach(function (x) {
      lines.push('<div><span>' + x.name + '</span><span>' + money(x.price * days) + '</span></div>');
    });
    lines.push('<div><span>' + CITIES[citySel.value].split(" — ")[1] + '</span><span>Included</span></div>');
    document.getElementById("sumLines").innerHTML = lines.join("");
    document.getElementById("sumTotal").textContent = money(base + ext);
  }
  list.addEventListener("change", function (e) {
    const cb = e.target.closest("[data-extra]");
    if (!cb) return;
    const id = cb.getAttribute("data-extra");
    const at = extras.indexOf(id);
    if (cb.checked && at === -1) extras.push(id);
    if (!cb.checked && at > -1) extras.splice(at, 1);
    paint();
  });
  citySel.addEventListener("change", paint);
  paint();

  /* validation */
  function bad(el, isBad) { el.closest(".field").classList.toggle("bad", isBad); return !isBad; }
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const licence = document.getElementById("licence");

  [name, email, phone, licence].forEach(function (el) {
    el.addEventListener("input", function () { el.closest(".field").classList.remove("bad"); });
  });

  document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const okName = bad(name, name.value.trim().length < 3);
    const okMail = bad(email, !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()));
    const okPhone = bad(phone, phone.value.replace(/\D/g, "").length < 8);
    const yr = Number(licence.value);
    const okLic = bad(licence, !(yr >= 1980 && yr <= 2026));
    if (!(okName && okMail && okPhone && okLic)) {
      const first = document.querySelector(".field.bad input");
      if (first) first.focus();
      return;
    }
    const ref = "SBL-" + String(Math.floor(100000 + Math.random() * 899999));
    document.getElementById("doneCar").textContent = car.name;
    document.getElementById("doneFrom").textContent = prettyDate(pick.from);
    document.getElementById("doneTo").textContent = prettyDate(pick.to);
    document.getElementById("doneRef").textContent = ref;
    document.getElementById("bookingForm").style.display = "none";
    document.querySelector(".summary").style.display = "none";
    const done = document.getElementById("done");
    done.classList.add("on");
    done.scrollIntoView({ block: "center" });
  });
})();
