# Sabeel Car Hire

![Sabeel at work: the search, the fleet filters, the car drawer pricing extras, and a booking going through](docs/preview.gif)

A three-page car-hire site for an invented Egyptian fleet: search a city and dates, filter eighteen cars, price the extras in a drawer, then book.

**Live demo:** https://sabernasser-stack.github.io/sabeel-car-hire/

**This is a self-built demo by Eng Saber**, made to show front-end and interface work. Sabeel is an invented company: the eighteen cars, the prices in EGP, the four pick-up points and the confirmation reference are all made up. No booking is real, no card is taken and the form sends nothing anywhere. It is not client work.

## What it demonstrates

- **A search that carries through the site**: city, pick-up and return dates on the home page, with a live day count. The search is saved in `localStorage`, so the fleet and booking pages open with it already filled in, and the fleet header repeats it back.
- **Eighteen cars with four filters that combine**: class, gearbox, seats and maximum price per day, plus a live count ("6 cars · 3 days"), a Popular shortlist on the home page and sorting by price either way, seats or name. When nothing matches, an empty state says which way to widen.
- **A drawer that prices as you tick**: every car opens a slide-in panel with class, gearbox, seats, bags, fuel and pick-up point, then four extras — full cover at 12 EGP a day, child seat 5, second driver free, in-car Wi-Fi 7 — recalculating the whole-rental total and the button as you go.
- **A booking page that validates inline**: name, email, phone, licence year, optional second driver, city and time, each field with its own message and its own rule; a summary panel that fills in as you type; a confirmation screen with a made-up `SBL-` reference.
- **The choice follows you**: the chosen car, dates and extras are written to `localStorage` on the way to booking, so a reload does not lose the rental.
- **Cars drawn, not photographed**: all eighteen vehicles are CSS and SVG silhouettes in four body shapes and three tones, so the whole site is about 50 KB of code and makes no image requests.
- **Responsive to 390px**: the search, the filter rail and the drawer all stack to the full width of a phone, with 44px tap targets and the running total pinned to the bottom of the drawer.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Search bar with dates, the popular cars, how it works, the FAQ |
| `fleet.html` | Eighteen cars, the four filters, sorting, the car drawer and the extras |
| `booking.html` | Driver details and extras with inline validation, live summary, confirmation |

## Screenshots

| Home, desktop | Home, 390px |
| --- | --- |
| ![Home](docs/preview.png) | ![Home on a phone](docs/preview-mobile.png) |

| Fleet, desktop | Car drawer, desktop |
| --- | --- |
| ![Fleet](docs/fleet.png) | ![Drawer](docs/drawer.png) |

| Booking, desktop | Confirmed, desktop |
| --- | --- |
| ![Booking](docs/booking.png) | ![Confirmation](docs/confirmed.png) |

| Fleet, 390px | Drawer, 390px |
| --- | --- |
| ![Fleet on a phone](docs/fleet-mobile.png) | ![Drawer on a phone](docs/drawer-mobile.png) |

The full home page in one capture is in [docs/full.png](docs/full.png).

## Files

```
index.html      search, popular cars, how it works, FAQ
fleet.html      the fleet, filters, sorting, the drawer
booking.html    driver form, extras, summary, confirmation
styles.css      all styling, palette in custom properties
data.js         eighteen cars, four cities, four extras
site.js         search state, day count, header, reveals
fleet.js        filtering, sorting, the drawer, extras pricing
booking.js      validation, summary, confirmation
docs/           the preview and the captures used in this README
```

## Run it locally

No build step and no dependencies:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Notes

- Every car, price and place is invented for the demo; the footer says so on every page.
- Prices are per day in EGP. Extras are charged per day of the rental, the second driver is free and listed only so the list is complete.
- The confirmation reference is generated in the browser and means nothing outside it.
- The search opens on a three-day rental starting two days out, and the whole flow works from `file://` as well as from a server.

---

Built by **Eng Saber** — front-end developer and UI designer.
[Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)
