// ===== MALL DATA =====

const CAT_COLORS = {
  anchor:        '#00b7af',
  food:          '#ef4444',
  fashion:       '#8b5cf6',
  electronics:   '#3b82f6',
  beauty:        '#ec4899',
  jewelry:       '#f59e0b',
  entertainment: '#06b6d4',
  home:          '#10b981',
  services:      '#6b7280',
};

const CAT_EMOJIS = {
  anchor:        '🏬',
  food:          '🍕',
  fashion:       '👗',
  electronics:   '📱',
  beauty:        '💄',
  jewelry:       '💎',
  entertainment: '🎬',
  home:          '🏠',
  services:      '🏦',
};

// SVG ViewBox: 0 0 1000 560
// Floor 1 Layout:
//   Left anchor:  x=0,   y=70,  w=140, h=420  (Nordstrom)
//   Right anchor: x=860, y=70,  w=140, h=420  (Macy's)
//   Top row stores: y=70, h=150  (6 stores between x=145..855)
//   Main corridor: y=225, h=110 (center of corridor at y=280)
//   Bottom row: y=340, h=150
//   Food court zone: bottom-right cluster

const STORES = [
  // ---- FLOOR 1 ----
  {
    id: 'nordstrom', name: "Nordstrom", category: 'anchor', floor: 1,
    desc: "Premier department store featuring luxury fashion, shoes, beauty, and home goods. Your destination for curated designer collections.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 901-2200",
    x: 0, y: 70, w: 140, h: 420,
    entry: { x: 140, y: 280 }
  },
  {
    id: 'macys', name: "Macy's", category: 'anchor', floor: 1,
    desc: "America's department store with the latest fashion trends, home furnishings, and beauty products for every style and budget.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 901-2300",
    x: 860, y: 70, w: 140, h: 420,
    entry: { x: 860, y: 280 }
  },
  {
    id: 'apple', name: "Apple Store", category: 'electronics', floor: 1,
    desc: "Experience the latest Apple products. Explore iPhone, iPad, Mac, Apple Watch, and more. Expert Genius Bar support available.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 200-1111",
    x: 145, y: 70, w: 130, h: 150,
    entry: { x: 210, y: 225 }
  },
  {
    id: 'zara', name: "Zara", category: 'fashion', floor: 1,
    desc: "International fashion brand offering the latest trends in clothing, shoes, and accessories for women, men, and kids.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 300-2222",
    x: 280, y: 70, w: 130, h: 150,
    entry: { x: 345, y: 225 }
  },
  {
    id: 'sephora', name: "Sephora", category: 'beauty', floor: 1,
    desc: "Beauty paradise with over 300 brands covering makeup, skincare, fragrance, and hair care. Try before you buy with free samples.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 400-3333",
    x: 415, y: 70, w: 130, h: 150,
    entry: { x: 480, y: 225 }
  },
  {
    id: 'hm', name: "H&M", category: 'fashion', floor: 1,
    desc: "Affordable and on-trend fashion for the entire family. Shop clothing, accessories, and homeware in our bright, spacious store.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 300-4444",
    x: 550, y: 70, w: 130, h: 150,
    entry: { x: 615, y: 225 }
  },
  {
    id: 'footlocker', name: "Foot Locker", category: 'fashion', floor: 1,
    desc: "The premier destination for athletic footwear, apparel, and accessories. Find the latest kicks from Nike, Adidas, Jordan, and more.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 301-5555",
    x: 685, y: 70, w: 130, h: 150,
    entry: { x: 750, y: 225 }
  },
  {
    id: 'bathandbody', name: "Bath & Body Works", category: 'beauty', floor: 1,
    desc: "Fragrant candles, lotions, soaps, and home fragrance. Known for their incredible scents and seasonal collections.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 401-6666",
    x: 145, y: 340, w: 130, h: 150,
    entry: { x: 210, y: 340 }
  },
  {
    id: 'starbucks', name: "Starbucks", category: 'food', floor: 1,
    desc: "Your favorite coffeehouse. Handcrafted beverages, fresh food items, and whole bean and ground coffees. Free Wi-Fi available.",
    hours: "7:00 AM – 9:00 PM", phone: "(555) 500-7777",
    x: 280, y: 340, w: 130, h: 150,
    entry: { x: 345, y: 340 }
  },
  {
    id: 'pandaexpress', name: "Panda Express", category: 'food', floor: 1,
    desc: "American Chinese fast food chain. Known for Orange Chicken, Beijing Beef, and Chow Mein. Fresh wok-cooked meals daily.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 501-8888",
    x: 415, y: 340, w: 130, h: 150,
    entry: { x: 480, y: 340 }
  },
  {
    id: 'subway', name: "Subway", category: 'food', floor: 1,
    desc: "Build your own fresh sub sandwich with your choice of bread, proteins, veggies, and sauces. Eat fresh today!",
    hours: "9:00 AM – 9:30 PM", phone: "(555) 502-9999",
    x: 550, y: 340, w: 130, h: 150,
    entry: { x: 615, y: 340 }
  },
  {
    id: 'att', name: "AT&T", category: 'services', floor: 1,
    desc: "Wireless phones, plans, and accessories. Upgrade your device, manage your account, or explore the latest smartphones.",
    hours: "10:00 AM – 8:00 PM", phone: "(555) 700-1010",
    x: 685, y: 340, w: 130, h: 150,
    entry: { x: 750, y: 340 }
  },

  // ---- FLOOR 2 ----
  {
    id: 'jcpenney', name: "JCPenney", category: 'anchor', floor: 2,
    desc: "Family department store with clothing, home goods, jewelry, and salon services. Great value for every member of the family.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 902-3300",
    x: 0, y: 70, w: 140, h: 420,
    entry: { x: 140, y: 280 }
  },
  {
    id: 'dillards', name: "Dillard's", category: 'anchor', floor: 2,
    desc: "Upscale department store featuring top brands in clothing, cosmetics, home décor, and more. Exceptional service guaranteed.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 902-3400",
    x: 860, y: 70, w: 140, h: 420,
    entry: { x: 860, y: 280 }
  },
  {
    id: 'amc', name: "AMC Theaters", category: 'entertainment', floor: 2,
    desc: "14-screen multiplex with IMAX and Dolby Cinema. Enjoy the latest blockbusters with premium sound and seating experiences.",
    hours: "11:00 AM – 11:00 PM", phone: "(555) 600-1122",
    x: 145, y: 70, w: 260, h: 150,
    entry: { x: 275, y: 225 }
  },
  {
    id: 'americaneagle', name: "American Eagle", category: 'fashion', floor: 2,
    desc: "Casual American style with denim, tees, and accessories. Shop AEO and Aerie for inclusive sizing and trendy looks.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 302-2233",
    x: 415, y: 70, w: 130, h: 150,
    entry: { x: 480, y: 225 }
  },
  {
    id: 'hottopic', name: "Hot Topic", category: 'fashion', floor: 2,
    desc: "Pop culture fashion, music, and entertainment-inspired clothing. Licensed tees, accessories, and collectibles for fans.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 303-3344",
    x: 550, y: 70, w: 130, h: 150,
    entry: { x: 615, y: 225 }
  },
  {
    id: 'hollister', name: "Hollister Co.", category: 'fashion', floor: 2,
    desc: "California-inspired casual wear for teens. Denim, hoodies, tees, and beach-ready styles with a West Coast attitude.",
    hours: "10:00 AM – 9:00 PM", phone: "(555) 304-4455",
    x: 685, y: 70, w: 130, h: 150,
    entry: { x: 750, y: 225 }
  },
  {
    id: 'cinnabon', name: "Cinnabon", category: 'food', floor: 2,
    desc: "Famous cinnamon rolls baked fresh throughout the day. Try our Classic Roll, Minibon, or Caramel Pecanbon. Heavenly!",
    hours: "9:00 AM – 9:00 PM", phone: "(555) 503-5566",
    x: 145, y: 340, w: 130, h: 150,
    entry: { x: 210, y: 340 }
  },
  {
    id: 'auntieAnnes', name: "Auntie Anne's", category: 'food', floor: 2,
    desc: "Hand-rolled soft pretzels made fresh all day long. Original, cinnamon sugar, and savory flavors with delicious dipping sauces.",
    hours: "9:00 AM – 9:30 PM", phone: "(555) 504-6677",
    x: 280, y: 340, w: 130, h: 150,
    entry: { x: 345, y: 340 }
  },
  {
    id: 'chipotle', name: "Chipotle", category: 'food', floor: 2,
    desc: "Burritos, bowls, tacos, and salads made from fresh ingredients. Customize your meal with real, responsibly sourced food.",
    hours: "10:00 AM – 10:00 PM", phone: "(555) 505-7788",
    x: 415, y: 340, w: 130, h: 150,
    entry: { x: 480, y: 340 }
  },
  {
    id: 'kayJewelers', name: "Kay Jewelers", category: 'jewelry', floor: 2,
    desc: "America's #1 jewelry store. Engagement rings, wedding bands, diamonds, gold, and silver jewelry for every occasion.",
    hours: "10:00 AM – 8:30 PM", phone: "(555) 800-8899",
    x: 550, y: 340, w: 130, h: 150,
    entry: { x: 615, y: 340 }
  },
  {
    id: 'pandora', name: "Pandora", category: 'jewelry', floor: 2,
    desc: "Personalized jewelry brand known for customizable charm bracelets. Discover rings, necklaces, earrings, and unique gifts.",
    hours: "10:00 AM – 8:30 PM", phone: "(555) 801-9900",
    x: 685, y: 340, w: 130, h: 150,
    entry: { x: 750, y: 340 }
  },
];

// Waypoints for routing on each floor
// Main corridor center: y=280
// Stores connect to corridor at their entry points
const YAH = { x: 500, y: 280, floor: 1 };

// Escalator/elevator position
const ESCALATOR_F1 = { x: 820, y: 280 };
const ESCALATOR_F2 = { x: 820, y: 280 };

// ===== STATE =====
let state = {
  floor: 1,
  selectedStore: null,
  searchQuery: '',
  categoryFilter: 'all',
  listFloorFilter: 'all',
  routeAnimating: false,
  drawingRoute: false,  // prevent double-draw on floor switch
};

// ===== DOM REFS =====
const $ = id => document.getElementById(id);
const mallMap = $('mallMap');
const floor1Map = $('floor1Map');
const floor2Map = $('floor2Map');
const routeLayer = $('routeLayer');
const yahLayer = $('yahLayer');
const storePanel = $('storePanel');
const storeList = $('storeList');
const searchInput = $('searchInput');
const clockEl = $('clock');

// ===== INIT =====
function init() {
  buildFloor(1);
  buildFloor(2);
  renderYAH();
  renderStoreList();
  bindEvents();
  updateClock();
  setInterval(updateClock, 1000);
  // Start floor 1
  switchFloor(1);
}

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  clockEl.textContent = `${h}:${m} ${ampm}`;
}

// ===== MAP BUILDING =====
function buildFloor(floor) {
  const group = floor === 1 ? floor1Map : floor2Map;
  group.innerHTML = '';

  // Mall background
  const bg = svgEl('rect', { x:0, y:0, width:1000, height:560, fill:'#e8ecf0', rx:8 });
  group.appendChild(bg);

  // Outer walls
  const walls = svgEl('rect', { x:1, y:1, width:998, height:558, fill:'none',
    stroke:'#c4cdd6', 'stroke-width':3, rx:8, 'stroke-linejoin':'round' });
  group.appendChild(walls);

  // Corridors
  // Main horizontal corridor
  const mainCorridor = svgEl('rect', { x:0, y:225, width:1000, height:110,
    fill:'#f5f7fa', stroke:'#d1d9e0', 'stroke-width':1 });
  group.appendChild(mainCorridor);

  // Corridor center line (subtle)
  const centerLine = svgEl('line', { x1:140, y1:280, x2:860, y2:280,
    stroke:'#c8d2dc', 'stroke-width':1, 'stroke-dasharray':'8 6' });
  group.appendChild(centerLine);

  // Atrium / center feature
  const atrium = svgEl('rect', { x:430, y:250, width:140, height:60,
    fill:'#e0f7f6', stroke:'#00b7af', 'stroke-width':1.5, rx:8 });
  group.appendChild(atrium);
  const atriumLabel = svgEl('text', { x:500, y:284, class:'facility-label', fill:'#00b7af' });
  atriumLabel.textContent = floor === 1 ? '🗺 INFO' : '↕ ESCALATOR';
  group.appendChild(atriumLabel);

  // Escalator icons at sides
  [ESCALATOR_F1].forEach(esc => {
    const escBox = svgEl('rect', { x: esc.x - 30, y: esc.y - 20, width:60, height:40,
      fill:'#fef3c7', stroke:'#f59e0b', 'stroke-width':1.5, rx:6 });
    group.appendChild(escBox);
    const escLabel = svgEl('text', { x: esc.x, y: esc.y + 4, class:'facility-label', fill:'#d97706' });
    escLabel.textContent = '⬆ ESC';
    group.appendChild(escLabel);
  });

  // Restrooms indicator
  const restroomBox = svgEl('rect', { x:160, y:250, width:60, height:40,
    fill:'#f0f9ff', stroke:'#7dd3fc', 'stroke-width':1.5, rx:6 });
  group.appendChild(restroomBox);
  const restroomLabel = svgEl('text', { x:190, y:275, class:'facility-label', fill:'#0284c7' });
  restroomLabel.textContent = '🚻 WC';
  group.appendChild(restroomLabel);

  // Floor label
  const floorBadge = svgEl('text', { x:500, y:35, class:'map-section-label', fill:'#94a3b8', 'font-size':12 });
  floorBadge.textContent = floor === 1 ? 'FLOOR 1 — MAIN LEVEL' : 'FLOOR 2 — UPPER LEVEL';
  group.appendChild(floorBadge);

  // Draw stores
  const floorStores = STORES.filter(s => s.floor === floor);
  floorStores.forEach(store => drawStore(group, store));
}

function drawStore(parent, store) {
  const color = CAT_COLORS[store.category];
  const isAnchor = store.category === 'anchor';

  const g = svgEl('g', { class: 'store-cell', 'data-id': store.id, id: `cell-${store.id}` });

  // Main rect
  const rect = svgEl('rect', {
    class: 'cell-bg',
    x: store.x, y: store.y, width: store.w, height: store.h,
    fill: isAnchor ? color : lightenColor(color, 0.85),
    stroke: color,
    'stroke-width': isAnchor ? 3 : 2,
    rx: 4
  });
  g.appendChild(rect);

  // Color header bar (non-anchor stores)
  if (!isAnchor) {
    const header = svgEl('rect', {
      x: store.x, y: store.y, width: store.w, height: 28,
      fill: color, rx: 4,
      'pointer-events': 'none'
    });
    // square bottom corners
    const headerSquare = svgEl('rect', {
      x: store.x, y: store.y + 14, width: store.w, height: 14,
      fill: color, 'pointer-events': 'none'
    });
    g.appendChild(header);
    g.appendChild(headerSquare);
  }

  // Category emoji
  const emoji = svgEl('text', {
    x: store.x + store.w / 2,
    y: isAnchor ? store.y + store.h / 2 - 18 : store.y + 14,
    'text-anchor': 'middle',
    'dominant-baseline': 'middle',
    'font-size': isAnchor ? '28' : '13',
    'pointer-events': 'none',
    'font-family': 'Apple Color Emoji, Segoe UI Emoji, sans-serif',
    'fill': 'white'
  });
  emoji.textContent = CAT_EMOJIS[store.category];
  g.appendChild(emoji);

  // Store name (split into lines)
  const lines = wrapText(store.name, isAnchor ? 10 : 12);
  const textY = isAnchor
    ? store.y + store.h / 2 + (lines.length > 1 ? 6 : 14)
    : store.y + 55 + (store.h - 60) / 2 - (lines.length - 1) * 7;

  lines.forEach((line, i) => {
    const t = svgEl('text', {
      x: store.x + store.w / 2,
      y: textY + i * 15,
      class: `store-label ${isAnchor ? 'anchor-label' : ''}`,
      fill: isAnchor ? 'white' : '#1e293b',
      'font-size': isAnchor ? '13' : '11',
      'font-weight': '700',
      'font-family': "'Inter', sans-serif",
      'pointer-events': 'none'
    });
    t.textContent = line;
    g.appendChild(t);
  });

  g.addEventListener('click', () => selectStore(store.id));
  g.addEventListener('mouseenter', () => g.classList.add('hover'));
  g.addEventListener('mouseleave', () => g.classList.remove('hover'));
  parent.appendChild(g);
}

function wrapText(text, maxLen) {
  if (text.length <= maxLen) return [text];
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length <= maxLen) {
      line = (line + ' ' + word).trim();
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function lightenColor(hex, alpha) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  const lr = Math.round(r + (255-r)*alpha);
  const lg = Math.round(g + (255-g)*alpha);
  const lb = Math.round(b + (255-b)*alpha);
  return `rgb(${lr},${lg},${lb})`;
}

function svgEl(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

// ===== YAH MARKER =====
function renderYAH() {
  yahLayer.innerHTML = '';
  const { x, y } = YAH;

  // Pulsing ring
  const ring = svgEl('circle', { cx: x, cy: y, r: 14, class: 'yah-ring' });
  yahLayer.appendChild(ring);

  // Inner dot
  const dot = svgEl('circle', { cx: x, cy: y, r: 10, class: 'yah-dot' });
  yahLayer.appendChild(dot);

  // YAH icon (person)
  const icon = svgEl('text', {
    x, y: y + 4, 'text-anchor': 'middle', 'dominant-baseline': 'middle',
    'font-size': '12', 'pointer-events': 'none',
    'font-family': 'Apple Color Emoji, Segoe UI Emoji, sans-serif'
  });
  icon.textContent = '📍';
  yahLayer.appendChild(icon);

  // Label
  const label = svgEl('text', {
    x, y: y - 22, 'text-anchor': 'middle', 'dominant-baseline': 'middle',
    'font-size': '9.5', 'font-weight': '700', fill: '#00b7af',
    'font-family': "'Inter', sans-serif",
    'letter-spacing': '0.5', 'pointer-events': 'none'
  });
  label.textContent = 'YOU ARE HERE';
  yahLayer.appendChild(label);
}

// ===== ROUTING =====
function computeRoute(store) {
  const corridorY = 280;
  const end = store.entry;
  const points = [];

  if (store.floor === 1) {
    // Floor 1: route from YAH along corridor to store
    const start = { x: YAH.x, y: YAH.y };
    points.push(start);
    // Dodge the info kiosk box (x:430-570, y:250-310) if store is on other side
    points.push({ x: end.x, y: corridorY });
    points.push(end);
  } else {
    // Floor 2: route starts from escalator arrival point on floor 2
    const escStart = { x: ESCALATOR_F2.x, y: ESCALATOR_F2.y };
    points.push(escStart);
    points.push({ x: end.x, y: corridorY });
    points.push(end);
  }

  return points;
}

function drawRoute(store) {
  state.drawingRoute = true;
  routeLayer.innerHTML = '';

  // If store on different floor, switch floor first
  const needsFloorSwitch = store.floor !== state.floor;
  if (needsFloorSwitch) {
    switchFloor(store.floor);
    showToast(`Take escalator ↑ to Floor ${store.floor}`);
  }

  const points = computeRoute(store);
  if (points.length < 2) return;

  const pointsStr = points.map(p => `${p.x},${p.y}`).join(' ');

  // Shadow path
  const shadow = svgEl('polyline', {
    points: pointsStr,
    fill: 'none',
    stroke: 'rgba(0,0,0,0.15)',
    'stroke-width': 8,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  routeLayer.appendChild(shadow);

  // Main route path
  const path = svgEl('polyline', {
    points: pointsStr,
    class: 'route-path',
    id: 'routePath'
  });
  routeLayer.appendChild(path);

  // Animate stroke-dashoffset
  const totalLen = estimatePolylineLength(points);
  path.style.strokeDasharray = `${totalLen} ${totalLen}`;
  path.style.strokeDashoffset = totalLen;
  path.style.transition = `stroke-dashoffset 1.2s ease-out`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      path.style.strokeDashoffset = 0;
      setTimeout(() => {
        path.classList.add('animated');
        path.style.strokeDasharray = '12 6';
        path.style.strokeDashoffset = '';
        path.style.transition = '';
      }, 1300);
    });
  });

  // Escalator start marker (floor 2)
  if (store.floor === 2) {
    const escG = svgEl('g', {});
    const escCircle = svgEl('circle', {
      cx: ESCALATOR_F2.x, cy: ESCALATOR_F2.y, r: 14,
      fill: '#fef3c7', stroke: '#f59e0b', 'stroke-width': 2.5
    });
    const escText = svgEl('text', {
      x: ESCALATOR_F2.x, y: ESCALATOR_F2.y + 4,
      'text-anchor': 'middle', 'dominant-baseline': 'middle',
      'font-size': '13', 'pointer-events': 'none',
      'font-family': 'Apple Color Emoji, Segoe UI Emoji, sans-serif'
    });
    escText.textContent = '↑';
    escG.appendChild(escCircle);
    escG.appendChild(escText);
    routeLayer.appendChild(escG);
  }

  // Destination marker
  const destEntry = store.entry;
  const destGroup = svgEl('g', { class: 'dest-marker' });

  const destRing = svgEl('circle', {
    cx: destEntry.x, cy: destEntry.y, r: 16,
    fill: 'rgba(255,107,0,0.2)',
    stroke: '#ff6b00',
    'stroke-width': 2.5
  });
  const destDot = svgEl('circle', {
    cx: destEntry.x, cy: destEntry.y, r: 8,
    fill: '#ff6b00'
  });
  const destText = svgEl('text', {
    x: destEntry.x, y: destEntry.y + 4,
    'text-anchor': 'middle', 'dominant-baseline': 'middle',
    'font-size': '10', fill: 'white', 'font-weight': '700',
    'font-family': "'Inter', sans-serif"
  });
  destText.textContent = '★';

  destGroup.appendChild(destRing);
  destGroup.appendChild(destDot);
  destGroup.appendChild(destText);
  routeLayer.appendChild(destGroup);
  state.drawingRoute = false;
}

function estimatePolylineLength(points) {
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i-1].x;
    const dy = points[i].y - points[i-1].y;
    len += Math.sqrt(dx*dx + dy*dy);
  }
  return Math.ceil(len) + 50;
}

// ===== STORE SELECTION =====
function selectStore(id) {
  const store = STORES.find(s => s.id === id);
  if (!store) return;

  state.selectedStore = id;

  // Deselect all cells
  document.querySelectorAll('.store-cell').forEach(el => el.classList.remove('selected'));

  // Select this cell (on correct floor)
  const cell = document.getElementById(`cell-${id}`);
  if (cell) cell.classList.add('selected');

  // Switch to store's floor if needed
  if (store.floor !== state.floor) {
    switchFloor(store.floor);
  }

  // Highlight in sidebar list
  document.querySelectorAll('.store-item').forEach(el => el.classList.remove('active'));
  const listItem = document.querySelector(`.store-item[data-id="${id}"]`);
  if (listItem) {
    listItem.classList.add('active');
    listItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Show store panel
  showStorePanel(store);

  // Draw route
  drawRoute(store);
}

function showStorePanel(store) {
  const color = CAT_COLORS[store.category];
  const emoji = CAT_EMOJIS[store.category];

  $('panelIcon').style.background = color;
  $('panelIcon').textContent = emoji;
  $('panelCategory').textContent = getCategoryLabel(store.category);
  $('panelCategory').style.color = color;
  $('panelName').textContent = store.name;
  $('panelFloor').textContent = `Floor ${store.floor} — ${store.floor === 1 ? 'Main Level' : 'Upper Level'}`;
  $('panelHours').textContent = store.hours;
  $('panelPhone').textContent = store.phone;
  $('panelDesc').textContent = store.desc;

  // Generate directions
  const steps = generateDirections(store);
  const stepsEl = $('dirSteps');
  stepsEl.innerHTML = '';
  steps.forEach((step, i) => {
    const div = document.createElement('div');
    div.className = 'dir-step';
    div.innerHTML = `<div class="dir-step-num">${i+1}</div><span>${step}</span>`;
    stepsEl.appendChild(div);
  });

  storePanel.classList.remove('hidden');
  storePanel.style.display = '';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      storePanel.classList.add('visible');
    });
  });
}

function generateDirections(store) {
  const steps = [];
  const isRight = store.entry.x > YAH.x;
  const isNorth = store.entry.y < YAH.y;
  const floorDiff = store.floor !== YAH.floor;

  steps.push('Start at the main entrance (center kiosk)');

  if (floorDiff) {
    steps.push(`Head to the escalator on the right side of Floor 1`);
    steps.push(`Take escalator up to Floor ${store.floor}`);
  }

  const dir = isRight ? 'right (east)' : 'left (west)';
  const dist = Math.abs(store.entry.x - YAH.x);
  const meters = Math.round(dist * 0.12);

  if (store.category === 'anchor') {
    steps.push(`Walk ${dir} along the main corridor (~${meters}m)`);
    steps.push(`${store.name} will be directly ahead — anchor store at the end`);
  } else if (isNorth) {
    steps.push(`Walk ${dir} along the main corridor (~${meters}m)`);
    steps.push(`Look for ${store.name} on your left (north side)`);
  } else {
    steps.push(`Walk ${dir} along the main corridor (~${meters}m)`);
    steps.push(`${store.name} is on your right (south side)`);
  }

  return steps;
}

function getCategoryLabel(cat) {
  const labels = {
    anchor: 'Department Store', food: 'Food & Dining',
    fashion: 'Fashion & Apparel', electronics: 'Electronics & Tech',
    beauty: 'Health & Beauty', jewelry: 'Jewelry & Accessories',
    entertainment: 'Entertainment', home: 'Home & Living',
    services: 'Services'
  };
  return labels[cat] || cat;
}

function closePanel() {
  storePanel.classList.remove('visible');
  setTimeout(() => {
    storePanel.classList.add('hidden');
    storePanel.style.display = 'none';
  }, 350);
  state.selectedStore = null;
  routeLayer.innerHTML = '';
  document.querySelectorAll('.store-cell').forEach(el => el.classList.remove('selected'));
  document.querySelectorAll('.store-item').forEach(el => el.classList.remove('active'));
}

// ===== FLOOR SWITCHING =====
function switchFloor(floor) {
  state.floor = floor;

  // Toggle SVG groups
  floor1Map.style.display = floor === 1 ? '' : 'none';
  floor2Map.style.display = floor === 2 ? '' : 'none';

  // Show YAH on floor 1, hide on floor 2
  yahLayer.style.display = floor === YAH.floor ? '' : 'none';

  // Update floor buttons
  document.querySelectorAll('.floor-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.floor == floor);
  });

  // Animate
  const activeGroup = floor === 1 ? floor1Map : floor2Map;
  activeGroup.classList.remove('map-floor-enter');
  void activeGroup.offsetWidth;
  activeGroup.classList.add('map-floor-enter');

  // Re-render route if there's a selected store on this floor (manual floor switch only)
  if (!state.drawingRoute && state.selectedStore) {
    const store = STORES.find(s => s.id === state.selectedStore);
    if (store && store.floor === floor) {
      routeLayer.innerHTML = '';
      drawRoute(store);
    } else {
      routeLayer.innerHTML = '';
    }
  }
}

// ===== STORE LIST =====
function renderStoreList() {
  const q = state.searchQuery.toLowerCase().trim();
  const cat = state.categoryFilter;
  const floorF = state.listFloorFilter;

  let filtered = STORES.filter(store => {
    const matchQ = !q || store.name.toLowerCase().includes(q) ||
                   getCategoryLabel(store.category).toLowerCase().includes(q) ||
                   store.desc.toLowerCase().includes(q);
    const matchCat = cat === 'all' || store.category === cat;
    const matchFloor = floorF === 'all' || store.floor === parseInt(floorF);
    return matchQ && matchCat && matchFloor;
  });

  // Sort: anchors last, then alphabetical
  filtered.sort((a, b) => {
    if (a.category === 'anchor' && b.category !== 'anchor') return 1;
    if (a.category !== 'anchor' && b.category === 'anchor') return -1;
    return a.name.localeCompare(b.name);
  });

  $('storeCount').textContent = `${filtered.length} Store${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    storeList.innerHTML = `
      <div class="no-results">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <p>No stores found</p>
        <small>Try a different search or category</small>
      </div>`;
    return;
  }

  storeList.innerHTML = '';
  filtered.forEach(store => {
    const item = document.createElement('div');
    item.className = `store-item${state.selectedStore === store.id ? ' active' : ''}`;
    item.dataset.id = store.id;
    item.innerHTML = `
      <div class="store-item-icon" style="background:${CAT_COLORS[store.category]}">${CAT_EMOJIS[store.category]}</div>
      <div class="store-item-info">
        <div class="store-item-name">${store.name}</div>
        <div class="store-item-meta">${getCategoryLabel(store.category)}</div>
      </div>
      <div class="store-item-floor">F${store.floor}</div>`;
    item.addEventListener('click', () => selectStore(store.id));
    storeList.appendChild(item);
  });
}

// ===== EVENTS =====
function bindEvents() {
  // Search
  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    $('clearSearch').style.display = searchInput.value ? '' : 'none';
    renderStoreList();
  });

  $('clearSearch').addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    $('clearSearch').style.display = 'none';
    renderStoreList();
    searchInput.focus();
  });

  // Category chips
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.categoryFilter = chip.dataset.cat;
      renderStoreList();
    });
  });

  // Floor buttons (main map)
  document.querySelectorAll('.floor-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchFloor(parseInt(btn.dataset.floor));
    });
  });

  // Floor mini buttons (sidebar)
  document.querySelectorAll('.floor-btn-mini').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.floor-btn-mini').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.listFloorFilter = btn.dataset.floor;
      renderStoreList();
    });
  });

  // Close panel
  $('closePanel').addEventListener('click', closePanel);

  // Get directions button (re-draw route)
  $('getDirectionsBtn').addEventListener('click', () => {
    if (state.selectedStore) {
      const store = STORES.find(s => s.id === state.selectedStore);
      if (store) {
        routeLayer.innerHTML = '';
        drawRoute(store);
        showToast(`Route to ${store.name} shown on map`);
      }
    }
  });

  // Click on map background clears selection
  mallMap.addEventListener('click', (e) => {
    if (e.target === mallMap || e.target.tagName === 'rect' && !e.target.closest('.store-cell')) {
      // Only deselect if clicking on corridor/bg
    }
  });

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
  });
}

// ===== TOAST =====
function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('show');
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.classList.add('hidden'), 300);
  }, 2500);
}

// ===== START =====
init();
