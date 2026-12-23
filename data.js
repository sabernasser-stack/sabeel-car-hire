/* Sabeel Car Hire — fleet data. Every car and price is invented for the demo. */
const CARS = [
  {id:"sunbird", name:"Nissan Sunbird", cls:"Economy", seats:5, trans:"Manual", bags:2, fuel:"Petrol", rate:34, tone:"tone-a", popular:true, body:"hatch"},
  {id:"corolla", name:"Toyota Corolla", cls:"Economy", seats:5, trans:"Automatic", bags:3, fuel:"Petrol", rate:41, tone:"tone-a", popular:true, body:"sedan"},
  {id:"logan", name:"Dacia Logan", cls:"Economy", seats:5, trans:"Manual", bags:3, fuel:"Petrol", rate:29, tone:"tone-b", popular:false, body:"sedan"},
  {id:"sportage", name:"Kia Sportage", cls:"SUV", seats:5, trans:"Automatic", bags:4, fuel:"Petrol", rate:63, tone:"tone-c", popular:true, body:"suv"},
  {id:"tucson", name:"Hyundai Tucson", cls:"SUV", seats:5, trans:"Automatic", bags:4, fuel:"Petrol", rate:67, tone:"tone-c", popular:false, body:"suv"},
  {id:"prado", name:"Toyota Land Cruiser", cls:"SUV", seats:7, trans:"Automatic", bags:5, fuel:"Diesel", rate:104, tone:"tone-b", popular:false, body:"suv"},
  {id:"doblo", name:"Fiat Doblo", cls:"Van", seats:7, trans:"Manual", bags:6, fuel:"Diesel", rate:58, tone:"tone-a", popular:false, body:"van"},
  {id:"transit", name:"Ford Transit Custom", cls:"Van", seats:9, trans:"Manual", bags:8, fuel:"Diesel", rate:76, tone:"tone-b", popular:false, body:"van"},
  {id:"leaf", name:"Nissan Leaf", cls:"Electric", seats:5, trans:"Automatic", bags:2, fuel:"Electric", rate:49, tone:"tone-c", popular:true, body:"hatch"},
  {id:"id3", name:"Volkswagen ID.3", cls:"Electric", seats:5, trans:"Automatic", bags:3, fuel:"Electric", rate:61, tone:"tone-c", popular:false, body:"hatch"},
  {id:"ceed", name:"Kia Ceed", cls:"Economy", seats:5, trans:"Automatic", bags:3, fuel:"Petrol", rate:38, tone:"tone-a", popular:false, body:"hatch"},
  {id:"tiggo", name:"Chery Tiggo 7", cls:"SUV", seats:5, trans:"Automatic", bags:4, fuel:"Petrol", rate:55, tone:"tone-b", popular:false, body:"suv"},
  {id:"megane", name:"Renault Megane", cls:"Economy", seats:5, trans:"Automatic", bags:3, fuel:"Petrol", rate:44, tone:"tone-c", popular:false, body:"sedan"},
  {id:"h1", name:"Hyundai H1", cls:"Van", seats:8, trans:"Automatic", bags:7, fuel:"Diesel", rate:71, tone:"tone-a", popular:false, body:"van"},
  {id:"model3", name:"Tesla Model 3", cls:"Electric", seats:5, trans:"Automatic", bags:3, fuel:"Electric", rate:88, tone:"tone-c", popular:true, body:"sedan"},
  {id:"x1", name:"BMW X1", cls:"SUV", seats:5, trans:"Automatic", bags:4, fuel:"Petrol", rate:79, tone:"tone-b", popular:false, body:"suv"},
  {id:"picanto", name:"Kia Picanto", cls:"Economy", seats:4, trans:"Manual", bags:1, fuel:"Petrol", rate:24, tone:"tone-a", popular:false, body:"hatch"},
  {id:"ex30", name:"Volvo EX30", cls:"Electric", seats:5, trans:"Automatic", bags:3, fuel:"Electric", rate:74, tone:"tone-c", popular:false, body:"suv"}
];

const CITIES = {
  cai:"Cairo — Airport T3",
  dow:"Cairo — Downtown",
  giz:"Giza — Sheikh Zayed",
  alx:"Alexandria — Sidi Gaber"
};

const EXTRAS = [
  {id:"cover", name:"Full cover, zero excess", note:"Takes the 4,000 EGP excess down to nothing.", price:12},
  {id:"seat", name:"Child seat", note:"Rear-facing or forward, fitted at pick-up.", price:5},
  {id:"driver", name:"Second driver", note:"Already included — listed so you can see it.", price:0},
  {id:"wifi", name:"In-car Wi-Fi", note:"10 GB, works in all three cities.", price:7}
];

/* Simple side-on car drawing. The silhouette changes with the body type and
   the paint with the class, so a row of cards does not read as one car. */
const PAINT = {
  Economy:  ["#2F5D4F", "#16302A"],
  SUV:      ["#3B4450", "#1B2028"],
  Van:      ["#2C4A6B", "#152536"],
  Electric: ["#3E6B66", "#1B3330"]
};

function carArt(car, big) {
  const spec = {
    sedan: { roofY: 34, rs: 82, re: 196, top: 58, r: 16, nose: 26, tail: 278 },
    hatch: { roofY: 38, rs: 70, re: 208, top: 60, r: 15, nose: 30, tail: 272 },
    suv:   { roofY: 26, rs: 78, re: 206, top: 52, r: 19, nose: 24, tail: 280 },
    van:   { roofY: 20, rs: 58, re: 236, top: 48, r: 17, nose: 22, tail: 282 }
  }[car.body] || { roofY: 34, rs: 82, re: 196, top: 58, r: 16, nose: 26, tail: 278 };
  const p = PAINT[car.cls] || PAINT.Economy;
  const h = big ? 132 : 92;
  const wheelY = spec.top + 26;
  const mid = spec.rs + (spec.re - spec.rs) / 2;
  const winTop = spec.roofY + 6;
  const winH = spec.top - winTop - 8;
  return `<svg viewBox="0 0 300 130" width="100%" height="${h}" role="img" aria-label="${car.name}, ${car.body} silhouette" style="display:block">
    <defs>
      <linearGradient id="paint-${car.id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/>
      </linearGradient>
    </defs>
    <ellipse cx="150" cy="${wheelY + 22}" rx="124" ry="7" fill="#16241F" opacity=".13"/>
    <path d="M${spec.rs} ${spec.top} L${spec.rs + 8} ${spec.roofY} Q${spec.rs + 12} ${spec.roofY - 5} ${spec.rs + 24} ${spec.roofY - 5}
             L${spec.re} ${spec.roofY - 5} Q${spec.re + 12} ${spec.roofY - 3} ${spec.re + 16} ${spec.roofY + 9}
             L${spec.re + 22} ${spec.top} Z" fill="url(#paint-${car.id})"/>
    <path d="M${spec.nose} ${spec.top - 6} Q${spec.nose + 4} ${spec.top + 6} ${spec.nose + 6} ${spec.top + 8}
             L${spec.tail - 6} ${spec.top + 8} Q${spec.tail} ${spec.top + 6} ${spec.tail} ${spec.top - 4}
             L${spec.tail} ${wheelY + 6} Q${spec.tail} ${wheelY + 14} ${spec.tail - 12} ${wheelY + 14}
             L${spec.nose + 12} ${wheelY + 14} Q${spec.nose} ${wheelY + 14} ${spec.nose} ${wheelY + 4} Z" fill="url(#paint-${car.id})"/>
    <rect x="${spec.rs + 12}" y="${winTop}" width="${mid - spec.rs - 20}" height="${winH}" rx="4" fill="#D7E4DE" opacity=".9"/>
    <rect x="${mid + 4}" y="${winTop}" width="${spec.re - mid - 18}" height="${winH}" rx="4" fill="#D7E4DE" opacity=".9"/>
    <circle cx="${spec.nose + 44}" cy="${wheelY + 12}" r="${spec.r}" fill="#1B2E28"/>
    <circle cx="${spec.nose + 44}" cy="${wheelY + 12}" r="${Math.round(spec.r / 2.4)}" fill="#CBBFA8"/>
    <circle cx="${spec.tail - 46}" cy="${wheelY + 12}" r="${spec.r}" fill="#1B2E28"/>
    <circle cx="${spec.tail - 46}" cy="${wheelY + 12}" r="${Math.round(spec.r / 2.4)}" fill="#CBBFA8"/>
    <rect x="${spec.nose + 2}" y="${spec.top + 12}" width="12" height="6" rx="3" fill="#EBCB8B"/>
    <rect x="${spec.tail - 12}" y="${spec.top + 12}" width="10" height="6" rx="3" fill="#B9563F"/>
  </svg>`;
}

function money(n) { return n.toLocaleString("en-GB") + " EGP"; }
