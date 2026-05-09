// ═══════════════════════════════════════════════════════════════════════════
// app.js — Osmica Finance PWA
// Vanilla JS app with state-driven rendering
// ═══════════════════════════════════════════════════════════════════════════

(function() {
"use strict";

// ─── MENU DATA ─────────────────────────────────────────────────────────────
const MENU = [
  // Klasika
  { id: "cev-1", cat: "Klasika", name: "Ćevap (komad)", price: 0.7 },
  { id: "cev-k-1", cat: "Klasika", name: "Ćevap u kajmaku (komad)", price: 0.8 },
  { id: "cev-s", cat: "Klasika", name: "Ćevapi (mala)", price: 3.5 },
  { id: "cev-l", cat: "Klasika", name: "Ćevapi (velika)", price: 7 },
  { id: "cev-k-s", cat: "Klasika", name: "Ćevapi u kajmaku (mala)", price: 4 },
  { id: "cev-k-l", cat: "Klasika", name: "Ćevapi u kajmaku (velika)", price: 8 },
  { id: "pil-file-s", cat: "Klasika", name: "Pileći file (mala)", price: 2.5 },
  { id: "pil-file", cat: "Klasika", name: "Pileći file (velika)", price: 5 },
  { id: "pil-batak", cat: "Klasika", name: "Pileći batak", price: 4.8 },
  { id: "sudzuk-s", cat: "Klasika", name: "Sudžuk (mala)", price: 2.5 },
  { id: "sudzuk", cat: "Klasika", name: "Sudžuk (velika)", price: 4.8 },
  { id: "dzig-s", cat: "Klasika", name: "Džigerica (mala)", price: 3 },
  { id: "dzig", cat: "Klasika", name: "Džigerica (velika)", price: 6 },
  { id: "punj-plj", cat: "Klasika", name: "Punjena pljeskavica", price: 6 },
  { id: "gur-plj", cat: "Klasika", name: "Gurmanska pljeskavica", price: 6.5 },
  { id: "kob-s", cat: "Klasika", name: "Kobasice (mala)", price: 3 },
  { id: "kob", cat: "Klasika", name: "Kobasice (velika)", price: 5.5 },
  { id: "pil-raz-s", cat: "Klasika", name: "Pileći ražnjić (mala)", price: 2.5 },
  { id: "pil-raz", cat: "Klasika", name: "Pileći ražnjić (velika)", price: 5 },
  { id: "tel-raz-s", cat: "Klasika", name: "Teleći ražnjić (mala)", price: 4.5 },
  { id: "tel-raz", cat: "Klasika", name: "Teleći ražnjić (velika)", price: 9 },
  { id: "gril-tel-s", cat: "Klasika", name: "Grilovana teletina (mala)", price: 6 },
  { id: "gril-tel", cat: "Klasika", name: "Grilovana teletina (velika)", price: 12 },
  { id: "pas-s", cat: "Klasika", name: "Pasulj/Gulaš (mala)", price: 3 },
  { id: "pas-l", cat: "Klasika", name: "Pasulj/Gulaš (velika)", price: 6.5 },
  // Urbana
  { id: "burg", cat: "Urbana", name: "Osmica Burger", price: 6.2 },
  { id: "ch-burg", cat: "Urbana", name: "Chicken Burger", price: 5.4 },
  { id: "tort-p", cat: "Urbana", name: "Tortilja piletina", price: 4.8 },
  { id: "tort-t", cat: "Urbana", name: "Tortilja teletina", price: 6.8 },
  { id: "sand-p", cat: "Urbana", name: "Sendvič piletina", price: 4.8 },
  { id: "sand-o", cat: "Urbana", name: "Osmica sendvič", price: 6.8 },
  { id: "poh-pil-s", cat: "Urbana", name: "Pohovana piletina (mala)", price: 3 },
  { id: "poh-pil", cat: "Urbana", name: "Pohovana piletina (velika)", price: 4.8 },
  { id: "plan-kar", cat: "Urbana", name: "Planinski karambol", price: 4.8 },
  { id: "pil-kar", cat: "Urbana", name: "Pileći karambol", price: 4.5 },
  // Posebna
  { id: "plan-sand", cat: "Posebna", name: "Planinski sendvič", price: 9 },
  { id: "jufke-s", cat: "Posebna", name: "Jufke sa suhim mesom (mala)", price: 6 },
  { id: "jufke", cat: "Posebna", name: "Jufke sa suhim mesom (velika)", price: 12 },
  // Doručak
  { id: "dor-t", cat: "Doručak", name: "Doručak teletina", price: 6 },
  { id: "dor-p", cat: "Doručak", name: "Doručak piletina", price: 4.5 },
  { id: "dor-k", cat: "Doručak", name: "Doručak kobasica", price: 5 },
  // Prilozi
  { id: "pomf-s", cat: "Prilozi", name: "Pomfrit (mala)", price: 1 },
  { id: "pomf", cat: "Prilozi", name: "Pomfrit (velika)", price: 2 },
  { id: "pek-s", cat: "Prilozi", name: "Pekarski krompir (mala)", price: 1.4 },
  { id: "pek", cat: "Prilozi", name: "Pekarski krompir (velika)", price: 2.8 },
  { id: "os-sal", cat: "Prilozi", name: "Osmica salata", price: 2.3 },
  { id: "kup-sal", cat: "Prilozi", name: "Kupus salata", price: 1.3 },
  { id: "kajm", cat: "Prilozi", name: "Kajmak", price: 1.3 },
  { id: "sir", cat: "Prilozi", name: "Sir", price: 1.3 },
  { id: "sos-hl", cat: "Prilozi", name: "Sos hladni", price: 0.7 },
  { id: "hlj", cat: "Prilozi", name: "Hljeb", price: 0.5 },
  // Dezert
  { id: "dez", cat: "Dezert", name: "Dezert u čaši", price: 2.5 },
  { id: "bakl", cat: "Dezert", name: "Domaća baklava", price: 2 },
  // Napici
  { id: "cola", cat: "Napici", name: "Sultan cola", price: 1.8 },
  { id: "sok", cat: "Napici", name: "Sok limenka", price: 1.8 },
  { id: "gaz-v", cat: "Napici", name: "Gazirana voda", price: 1.3 },
  { id: "fl-v", cat: "Napici", name: "Flaširana voda", price: 1.3 },
  { id: "lim", cat: "Napici", name: "Limunada", price: 1.3 },
  { id: "bor", cat: "Napici", name: "Borovnica", price: 1.5 },
  { id: "mal", cat: "Napici", name: "Malinada", price: 1.6 },
  { id: "jog", cat: "Napici", name: "Jogurt", price: 0.7 },
  { id: "ajr", cat: "Napici", name: "Ajran", price: 0.7 },
  { id: "kis-ml", cat: "Napici", name: "Kiselo mlijeko", price: 1.5 },
  { id: "kafa", cat: "Napici", name: "Kafa", price: 1 },
  { id: "caj", cat: "Napici", name: "Čaj", price: 1 },
];

const MENU_BY_ID = Object.fromEntries(MENU.map(m => [m.id, m]));
const CATEGORIES = ["Klasika", "Urbana", "Posebna", "Doručak", "Prilozi", "Dezert", "Napici"];

// ─── CONFIG ────────────────────────────────────────────────────────────────
const NUM_TABLES = 12;
const NUM_TAKEAWAY = 8;
const FIXED_RENT = 1000;
const OPERATING_DAYS = 26;
const INSIGHT_MIN_DAYS = 6;

const UTILITY_TYPES = [
  { key: "electricity", label: "Struja", icon: "⚡" },
  { key: "water", label: "Voda", icon: "💧" },
  { key: "gas", label: "Gas", icon: "🔥" },
  { key: "garbage", label: "Smeće", icon: "🗑️" },
  { key: "fuel", label: "Gorivo", icon: "⛽" },
];

// ─── UTILS ─────────────────────────────────────────────────────────────────
const todayISO = () => new Date().toISOString().split("T")[0];
const fmtEUR = (n) => `€${(n || 0).toFixed(2)}`;
const fmtDate = (iso) => new Date(iso).toLocaleDateString("sr-Latn", { day: "numeric", month: "short" });
const formatFullDate = (iso) => new Date(iso).toLocaleDateString("sr-Latn", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function monthLabel(monthKey) {
  const [y, m] = monthKey.split("-");
  const months = ["Januar", "Februar", "Mart", "April", "Maj", "Jun", "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"];
  return `${months[parseInt(m) - 1]} ${y}`;
}

function getDaysInMonth(monthKey) {
  const [y, m] = monthKey.split("-").map(Number);
  return new Date(y, m, 0).getDate();
}

function makeEmptySlot(i, type) {
  return {
    id: `${type}-${i}`,
    name: type === "table" ? `Sto ${i}` : `Ponesi ${i}`,
    items: {},
    openedAt: null,
  };
}

function makeEmptyDay(date) {
  return {
    date,
    slots: {
      tables: Array.from({ length: NUM_TABLES }, (_, i) => makeEmptySlot(i + 1, "table")),
      takeaway: Array.from({ length: NUM_TAKEAWAY }, (_, i) => makeEmptySlot(i + 1, "takeaway")),
    },
    closedOrders: [],
    costs: { meat: "", produce: "", bakery: "", drinks: "", supplies: "", other: "", notes: "" },
  };
}

function flashMsg(msg, ms = 1800) {
  const existing = document.querySelector(".flash");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.className = "flash";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

// ─── STORAGE ADAPTERS ──────────────────────────────────────────────────────
async function loadAllDays() {
  try {
    const list = await window.storage.list("day:");
    if (!list?.keys?.length) return {};
    const days = {};
    for (const key of list.keys) {
      try {
        const r = await window.storage.get(key);
        if (r?.value) {
          const day = JSON.parse(r.value);
          if (!day.slots) day.slots = makeEmptyDay(day.date).slots;
          if (!day.closedOrders) day.closedOrders = [];
          if (!day.costs) day.costs = makeEmptyDay(day.date).costs;
          days[day.date] = day;
        }
      } catch (e) {}
    }
    return days;
  } catch (e) { return {}; }
}

async function saveDay(day) {
  return await window.storage.set(`day:${day.date}`, JSON.stringify(day), false);
}

async function deleteDayStorage(date) {
  return await window.storage.delete(`day:${date}`);
}

async function loadAllUtilities() {
  try {
    const list = await window.storage.list("util:");
    if (!list?.keys?.length) return [];
    const bills = [];
    for (const key of list.keys) {
      try {
        const r = await window.storage.get(key);
        if (r?.value) bills.push(JSON.parse(r.value));
      } catch (e) {}
    }
    return bills.sort((a, b) => b.date.localeCompare(a.date));
  } catch (e) { return []; }
}

async function saveUtility(bill) {
  return await window.storage.set(`util:${bill.id}`, JSON.stringify(bill), false);
}

async function deleteUtility(id) {
  return await window.storage.delete(`util:${id}`);
}

async function loadAllCatering() {
  try {
    const list = await window.storage.list("cater:");
    if (!list?.keys?.length) return [];
    const events = [];
    for (const key of list.keys) {
      try {
        const r = await window.storage.get(key);
        if (r?.value) events.push(JSON.parse(r.value));
      } catch (e) {}
    }
    return events.sort((a, b) => b.date.localeCompare(a.date));
  } catch (e) { return []; }
}

async function saveCatering(event) {
  return await window.storage.set(`cater:${event.id}`, JSON.stringify(event), false);
}

async function deleteCatering(id) {
  return await window.storage.delete(`cater:${id}`);
}

// ─── PURCHASE LOG (v5) ─────────────────────────────────────────────────────
// New unified cost entry system. Replaces the old daily field-based costs.
// Old day.costs data is preserved and read via compatibility layer in analytics.

const PURCHASE_CATEGORIES = [
  { key: "meso", label: "Meso", icon: "🥩" },
  { key: "hljeb", label: "Hljeb", icon: "🥖" },
  { key: "lepinje", label: "Lepinje/Zemičke", icon: "🍞" },
  { key: "pomfrit", label: "Pomfrit", icon: "🍟" },
  { key: "pek-krompir", label: "Pek. krompir", icon: "🥔" },
  { key: "povrce", label: "Povrće", icon: "🥬" },
  { key: "kajmak-sir", label: "Kajmak/Sir", icon: "🧀" },
  { key: "napici", label: "Napici", icon: "🥤" },
  { key: "ulje-zacini", label: "Ulje/Začini", icon: "🫒" },
  { key: "potrosni", label: "Potrošni", icon: "📦" },
  { key: "ostalo", label: "Ostalo", icon: "•" },
];
const PURCHASE_CAT_BY_KEY = Object.fromEntries(PURCHASE_CATEGORIES.map(c => [c.key, c]));

const PURCHASE_TYPES = [
  { key: "dnevna", label: "Dnevna", sub: "Pojede se isti dan" },
  { key: "sedmicna", label: "Sedmična", sub: "Sedmična nabavka" },
  { key: "jednokratna", label: "Jednokratna", sub: "Veća nabavka, traje duže" },
];

const PURCHASE_DESTINATIONS = [
  { key: "restoran", label: "Restoran", color: "#8B1A1A" },
  { key: "catering", label: "Catering", color: "#C9A961" },
  { key: "oboje", label: "Oboje", color: "#6B7280" },
];

async function loadAllPurchases() {
  try {
    const list = await window.storage.list("purchase:");
    if (!list?.keys?.length) return [];
    const items = [];
    for (const key of list.keys) {
      try {
        const r = await window.storage.get(key);
        if (r?.value) items.push(JSON.parse(r.value));
      } catch (e) {}
    }
    return items.sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));
  } catch (e) { return []; }
}

async function savePurchase(p) {
  return await window.storage.set(`purchase:${p.id}`, JSON.stringify(p), false);
}

async function deletePurchaseStorage(id) {
  return await window.storage.delete(`purchase:${id}`);
}

// ─── APP STATE ─────────────────────────────────────────────────────────────
const state = {
  days: {},
  utilities: [],
  catering: [],
  purchases: [],
  currentDate: todayISO(),
  monthView: todayISO().substring(0, 7),
  weekView: todayISO(),
  tab: 0, // 0=POS 1=Troškovi 2=Režije 3=Catering 4=Dashboard 5=Savjeti 6=Istorija 7=Backup
  activeSlot: null,
  activeCat: "Klasika",
  closingSlot: null,
  addingUtility: false,
  utilityForm: { type: "electricity", amount: "", date: todayISO(), notes: "" },
  editingSlotName: false,
  slotNameDraft: "",
  saving: false,
  cateringEditingId: null,
  cateringForm: { eventName: "", date: todayISO(), revenue: "", groceries: "", dnevnice: "", notes: "" },
  // Purchase entry state
  purchaseStep: 0, // 0=closed, 1=amount, 2=category, 3=type, 4=destination/notes
  purchaseEditingId: null, // null = adding new; "<id>" = editing
  purchaseForm: { amount: "", category: "", type: "", destination: "", date: todayISO(), notes: "" },
  purchaseLastCategory: null, // remember last for quick re-entry
  // Dashboard drilldown state
  dashboardCostExpanded: null, // null | "restoran" | "catering"
  dashboardView: "weekly", // "daily" | "weekly" | "monthly"
};

function getCurrentDay() {
  return state.days[state.currentDate] || makeEmptyDay(state.currentDate);
}

async function updateDay(newDay) {
  state.days = { ...state.days, [newDay.date]: newDay };
  state.saving = true;
  render();
  await saveDay(newDay);
  state.saving = false;
  render();
}

// Update state and persist WITHOUT re-rendering — preserves input focus on Android.
// Used by all free-form text/number inputs (cost fields, paid amount, notes).
let _quietSaveTimer = null;
function updateDayQuiet(newDay) {
  state.days = { ...state.days, [newDay.date]: newDay };
  // Debounce disk writes so rapid typing doesn't hammer IndexedDB
  if (_quietSaveTimer) clearTimeout(_quietSaveTimer);
  _quietSaveTimer = setTimeout(() => {
    saveDay(newDay);
    _quietSaveTimer = null;
  }, 400);
}

// Update a specific DOM element by ID without triggering a full re-render.
function updateElementText(id, newText) {
  const el = document.getElementById(id);
  if (el) el.textContent = newText;
}

function updateElementHTML(id, newHTML) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = newHTML;
}

function toggleElementClass(id, className, on) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle(className, on);
}

async function removeDay(date) {
  await deleteDayStorage(date);
  const copy = { ...state.days };
  delete copy[date];
  state.days = copy;
  render();
}

async function addUtilityBill(bill) {
  await saveUtility(bill);
  state.utilities = [bill, ...state.utilities].sort((a, b) => b.date.localeCompare(a.date));
  render();
}

async function removeUtilityBill(id) {
  await deleteUtility(id);
  state.utilities = state.utilities.filter(u => u.id !== id);
  render();
}

async function upsertCatering(event) {
  await saveCatering(event);
  const idx = state.catering.findIndex(e => e.id === event.id);
  if (idx >= 0) {
    state.catering = [...state.catering];
    state.catering[idx] = event;
  } else {
    state.catering = [event, ...state.catering];
  }
  state.catering.sort((a, b) => b.date.localeCompare(a.date));
  render();
}

async function removeCatering(id) {
  await deleteCatering(id);
  state.catering = state.catering.filter(e => e.id !== id);
  render();
}

async function upsertPurchase(p) {
  await savePurchase(p);
  const idx = state.purchases.findIndex(x => x.id === p.id);
  if (idx >= 0) {
    state.purchases = [...state.purchases];
    state.purchases[idx] = p;
  } else {
    state.purchases = [p, ...state.purchases];
  }
  state.purchases.sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));
  render();
}

async function removePurchase(id) {
  await deletePurchaseStorage(id);
  state.purchases = state.purchases.filter(p => p.id !== id);
  render();
}

// ═══════════════════════════════════════════════════════════════════════════
// HELPER COMPUTATIONS
// ═══════════════════════════════════════════════════════════════════════════
function slotTotal(slot) {
  return Object.entries(slot.items).reduce((s, [id, q]) => s + (MENU_BY_ID[id]?.price || 0) * q, 0);
}
function slotItems(slot) {
  return Object.values(slot.items).reduce((a, b) => a + b, 0);
}
function dayCostSum(costs) {
  return ["meat", "produce", "bakery", "drinks", "supplies", "other"]
    .reduce((s, k) => s + (parseFloat(costs?.[k]) || 0), 0);
}
function dayRevenue(day) {
  return (day.closedOrders || []).reduce((s, o) => s + o.subtotal, 0);
}
function dayTips(day) {
  return (day.closedOrders || []).reduce((s, o) => s + (o.tip || 0), 0);
}

function getMonthDays(days, monthKey) {
  return Object.values(days)
    .filter(d => d.date.startsWith(monthKey))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(d => {
      const orders = d.closedOrders || [];
      const revenue = orders.reduce((s, o) => s + o.subtotal, 0);
      const tips = orders.reduce((s, o) => s + (o.tip || 0), 0);
      const c = d.costs || {};
      const cost = ["meat", "produce", "bakery", "drinks", "supplies", "other"].reduce((s, k) => s + (parseFloat(c[k]) || 0), 0);
      return { ...d, revenue, tips, cost, profit: revenue - cost, orders };
    });
}

function computeAnalytics(days, utilities, monthKey, purchases) {
  const monthDays = getMonthDays(days, monthKey);
  const totalRevenue = monthDays.reduce((s, d) => s + d.revenue, 0);
  const legacyVarCost = monthDays.reduce((s, d) => s + d.cost, 0);
  // New purchase-based variable cost (restoran + oboje)
  const purchaseList = purchases || [];
  const newVarCost = purchaseList
    .filter(p => p.date.startsWith(monthKey) && (p.destination === "restoran" || p.destination === "oboje"))
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const totalVarCost = legacyVarCost + newVarCost;
  const totalTips = monthDays.reduce((s, d) => s + d.tips, 0);
  const daysLogged = monthDays.length;
  const avgDailyRevenue = daysLogged > 0 ? totalRevenue / daysLogged : 0;

  const utilitiesThisMonth = utilities.filter(u => u.date.startsWith(monthKey)).reduce((s, u) => s + u.amount, 0);

  const daysInMonth = getDaysInMonth(monthKey);
  const fixedMonthly = FIXED_RENT + utilitiesThisMonth;
  const fixedAllocated = (daysLogged / Math.max(daysInMonth, 1)) * fixedMonthly;
  const netProfit = totalRevenue - totalVarCost - fixedAllocated;
  const netMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  const allOrders = monthDays.flatMap(d => d.orders);
  const totalOrders = allOrders.length;
  const inHouseOrders = allOrders.filter(o => o.type === "table").length;
  const takeawayOrders = allOrders.filter(o => o.type === "takeaway").length;
  const inHouseRevenue = allOrders.filter(o => o.type === "table").reduce((s, o) => s + o.subtotal, 0);
  const takeawayRevenue = allOrders.filter(o => o.type === "takeaway").reduce((s, o) => s + o.subtotal, 0);

  const itemAgg = {};
  allOrders.forEach(o => {
    Object.entries(o.items || {}).forEach(([id, qty]) => {
      const item = MENU_BY_ID[id];
      if (!item) return;
      if (!itemAgg[id]) itemAgg[id] = { id, name: item.name, price: item.price, qty: 0, revenue: 0 };
      itemAgg[id].qty += qty;
      itemAgg[id].revenue += qty * item.price;
    });
  });
  const itemRevenue = Object.values(itemAgg).sort((a, b) => b.revenue - a.revenue);

  const costBreakdown = { meat: 0, produce: 0, bakery: 0, drinks: 0, supplies: 0, other: 0 };
  monthDays.forEach(d => {
    Object.keys(costBreakdown).forEach(k => {
      costBreakdown[k] += parseFloat(d.costs?.[k] || 0);
    });
  });

  const catRevenue = {};
  itemRevenue.forEach(i => {
    const item = MENU_BY_ID[i.id];
    if (!item) return;
    catRevenue[item.cat] = (catRevenue[item.cat] || 0) + i.revenue;
  });

  return {
    totalRevenue, totalVarCost, legacyVarCost, newVarCost, totalTips, fixedAllocated, netProfit, netMargin,
    daysLogged, avgDailyRevenue, itemRevenue, costBreakdown, catRevenue, monthDays,
    utilitiesThisMonth, totalOrders, inHouseOrders, takeawayOrders, inHouseRevenue, takeawayRevenue,
  };
}

function computeCateringAnalytics(catering, monthKey, purchases) {
  const monthEvents = catering.filter(e => e.date.startsWith(monthKey));
  const totalRevenue = monthEvents.reduce((s, e) => s + (parseFloat(e.revenue) || 0), 0);
  // Legacy per-event groceries (kept for backward compat with existing v4 events)
  const eventGroceries = monthEvents.reduce((s, e) => s + (parseFloat(e.groceries) || 0), 0);
  // New: catering-tagged purchases (catering + oboje)
  const purchaseList = purchases || [];
  const purchaseGroceries = purchaseList
    .filter(p => p.date.startsWith(monthKey) && (p.destination === "catering" || p.destination === "oboje"))
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const totalGroceries = eventGroceries + purchaseGroceries;
  const totalDnevnice = monthEvents.reduce((s, e) => s + (parseFloat(e.dnevnice) || 0), 0);
  const totalCost = totalGroceries + totalDnevnice;
  const profit = totalRevenue - totalCost;
  const margin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;
  const eventCount = monthEvents.length;
  const avgEventRevenue = eventCount > 0 ? totalRevenue / eventCount : 0;
  return { monthEvents, totalRevenue, totalGroceries, eventGroceries, purchaseGroceries, totalDnevnice, totalCost, profit, margin, eventCount, avgEventRevenue };
}

// ─── PURCHASE ANALYTICS (v5) ──────────────────────────────────────────────
// Returns ISO YYYY-MM-DD for Monday of the week containing this date.
function getWeekStart(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  const dow = d.getDay(); // 0=Sun, 1=Mon, ... 6=Sat
  const diff = dow === 0 ? -6 : 1 - dow; // back to Monday
  d.setDate(d.getDate() + diff);
  return d.toISOString().split("T")[0];
}
function getWeekEnd(isoDate) {
  const start = new Date(getWeekStart(isoDate) + "T00:00:00");
  start.setDate(start.getDate() + 5); // Mon..Sat
  return start.toISOString().split("T")[0];
}
function isInWeek(isoDate, weekRefIso) {
  return isoDate >= getWeekStart(weekRefIso) && isoDate <= getWeekEnd(weekRefIso);
}
function fmtWeekLabel(weekRefIso) {
  const start = new Date(getWeekStart(weekRefIso) + "T00:00:00");
  const end = new Date(getWeekEnd(weekRefIso) + "T00:00:00");
  const months = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"];
  return `${start.getDate()}. ${months[start.getMonth()]} – ${end.getDate()}. ${months[end.getMonth()]} ${end.getFullYear()}`;
}

// Legacy compatibility: old day.costs object → equivalent purchase total tagged restoran/dnevna
function legacyCostsForDay(day) {
  const c = day.costs || {};
  const total = ["meat", "produce", "bakery", "drinks", "supplies", "other"]
    .reduce((s, k) => s + (parseFloat(c[k]) || 0), 0);
  return total;
}

function computePurchaseAnalytics(purchases, days, monthKey, weekRefIso) {
  // ─ Month period ─
  const monthPurchases = purchases.filter(p => p.date.startsWith(monthKey));
  const monthDaysList = Object.values(days).filter(d => d.date.startsWith(monthKey));

  // Restaurant purchases this month (Restoran + Oboje counted as restaurant)
  const monthRestoran = monthPurchases.filter(p => p.destination === "restoran" || p.destination === "oboje");
  const monthRestoranTotal = monthRestoran.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  // Catering purchases (Catering + Oboje)
  const monthCatering = monthPurchases.filter(p => p.destination === "catering" || p.destination === "oboje");
  const monthCateringTotal = monthCatering.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  // Pure restoran (excluding oboje overlap) for combined math
  const monthRestoranOnly = monthPurchases.filter(p => p.destination === "restoran")
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const monthCateringOnly = monthPurchases.filter(p => p.destination === "catering")
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const monthOboje = monthPurchases.filter(p => p.destination === "oboje")
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);

  // Legacy costs from old day.costs format — counted as restoran
  const legacyMonthCosts = monthDaysList.reduce((s, d) => s + legacyCostsForDay(d), 0);

  // Category breakdown for restaurant
  const restoranByCategory = {};
  PURCHASE_CATEGORIES.forEach(c => { restoranByCategory[c.key] = 0; });
  monthRestoran.forEach(p => {
    if (restoranByCategory[p.category] !== undefined) {
      restoranByCategory[p.category] += parseFloat(p.amount) || 0;
    }
  });
  // Category breakdown for catering
  const cateringByCategory = {};
  PURCHASE_CATEGORIES.forEach(c => { cateringByCategory[c.key] = 0; });
  monthCatering.forEach(p => {
    if (cateringByCategory[p.category] !== undefined) {
      cateringByCategory[p.category] += parseFloat(p.amount) || 0;
    }
  });

  // ─ Week period ─
  const weekStart = getWeekStart(weekRefIso);
  const weekEnd = getWeekEnd(weekRefIso);
  const weekPurchases = purchases.filter(p => p.date >= weekStart && p.date <= weekEnd);
  const weekRestoran = weekPurchases.filter(p => p.destination === "restoran" || p.destination === "oboje")
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const weekDaysList = Object.values(days).filter(d => d.date >= weekStart && d.date <= weekEnd);
  const weekRevenue = weekDaysList.reduce((s, d) => s + (d.closedOrders || []).reduce((ss, o) => ss + o.subtotal, 0), 0);
  const weekLegacyCosts = weekDaysList.reduce((s, d) => s + legacyCostsForDay(d), 0);
  const weekTotalRestoCosts = weekRestoran + weekLegacyCosts;
  const weekProfit = weekRevenue - weekTotalRestoCosts;
  const weekMargin = weekRevenue > 0 ? (weekProfit / weekRevenue) * 100 : 0;

  // Day-by-day breakdown for the week (Mon-Sat = 6 days)
  const weekDayBreakdown = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(weekStart + "T00:00:00");
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const dayObj = days[iso];
    const rev = dayObj ? (dayObj.closedOrders || []).reduce((s, o) => s + o.subtotal, 0) : 0;
    const dayPurchases = purchases.filter(p => p.date === iso && (p.destination === "restoran" || p.destination === "oboje"));
    const dayCost = dayPurchases.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0)
      + (dayObj ? legacyCostsForDay(dayObj) : 0);
    const hasBatch = dayPurchases.some(p => p.type === "jednokratna");
    weekDayBreakdown.push({ date: iso, revenue: rev, cost: dayCost, hasBatch, profit: rev - dayCost });
  }

  // ─ Day period (today's daily estimate) ─
  const todayPurchases = purchases.filter(p => p.date === state.currentDate
    && (p.destination === "restoran" || p.destination === "oboje")
    && p.type === "dnevna");
  const todayDailyCost = todayPurchases.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const todayDayObj = days[state.currentDate];
  const todayLegacy = todayDayObj ? legacyCostsForDay(todayDayObj) : 0;
  const todayRevenue = todayDayObj ? (todayDayObj.closedOrders || []).reduce((s, o) => s + o.subtotal, 0) : 0;
  const todayEstProfit = todayRevenue - todayDailyCost - todayLegacy;
  const todayEstMargin = todayRevenue > 0 ? (todayEstProfit / todayRevenue) * 100 : 0;

  return {
    monthRestoranTotal, monthCateringTotal, monthRestoranOnly, monthCateringOnly, monthOboje,
    legacyMonthCosts, restoranByCategory, cateringByCategory,
    weekStart, weekEnd, weekRestoran, weekLegacyCosts, weekTotalRestoCosts,
    weekRevenue, weekProfit, weekMargin, weekDayBreakdown,
    todayDailyCost, todayLegacy, todayRevenue, todayEstProfit, todayEstMargin,
    monthPurchases,
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// INSIGHTS
// ═══════════════════════════════════════════════════════════════════════════
function hasCateringNotes(days) {
  return Object.values(days).some(d => (d.costs?.notes || "").toLowerCase().includes("catering"));
}

function generateInsights(analytics, days, monthKey, cateringAnalytics) {
  const insights = [];
  const { totalRevenue, totalVarCost, daysLogged, avgDailyRevenue, itemRevenue, costBreakdown, monthDays,
          utilitiesThisMonth, totalOrders, inHouseOrders, takeawayOrders, inHouseRevenue, takeawayRevenue } = analytics;

  if (daysLogged < INSIGHT_MIN_DAYS) return insights;

  const varRatio = totalRevenue > 0 ? totalVarCost / totalRevenue : 0.4;
  const cmRatio = 1 - varRatio;
  const fixedMonthly = FIXED_RENT + utilitiesThisMonth;
  const monthlyBE = cmRatio > 0 ? fixedMonthly / cmRatio : 0;
  const projectedMonthly = (totalRevenue / daysLogged) * OPERATING_DAYS;

  if (projectedMonthly < monthlyBE) {
    const shortfall = monthlyBE - projectedMonthly;
    insights.push({
      level: "critical",
      title: `Mjesec ide u gubitak — nedostaje ${fmtEUR(shortfall)}`,
      body: `Pri trenutnom tempu (${fmtEUR(avgDailyRevenue)}/dan), mjesečni promet će biti ~${fmtEUR(projectedMonthly)}, a trebaš ${fmtEUR(monthlyBE)} samo za pokrivanje fiksnih troškova (kirija + režije) i trenutne stope varijabilnih troškova.`,
      action: `Dnevni minimum: ${fmtEUR(monthlyBE/OPERATING_DAYS)}. Razlika/dan: ${fmtEUR((monthlyBE - projectedMonthly)/OPERATING_DAYS)}. Fokus: prosjek po gostu ili povećaj broj gostiju kroz marketing.`,
    });
  }

  if (varRatio > 0.5 && totalRevenue > 0) {
    insights.push({
      level: "warning",
      title: `Varijabilni troškovi su ${(varRatio * 100).toFixed(0)}% prometa`,
      body: `Menu računa na 2.25×–3.25× markup, što znači da var. troškovi treba da budu 30–45% prometa. ${(varRatio * 100).toFixed(0)}% ukazuje na bacanje, krađu ili pogrešno knjiženje.`,
      action: `Provjeri: 1) da li se nabavlja više nego što se prodaje, 2) da li se nešto baca na kraju dana, 3) da li porcije odgovaraju menuu.`,
    });
  } else if (varRatio > 0 && varRatio < 0.25) {
    insights.push({
      level: "info",
      title: `Varijabilni troškovi su samo ${(varRatio * 100).toFixed(0)}% — provjeri unos`,
      body: `Nerealno nisko za ugostiteljstvo. Vjerovatno ne unosiš sve troškove dnevno.`,
      action: `Svakog dana unesi sve nabavke i potrošnu robu, i najmanji iznos.`,
    });
  }

  if (totalOrders >= 20) {
    const takeawayPct = (takeawayOrders / totalOrders) * 100;
    if (takeawayPct > 60) {
      insights.push({
        level: "info",
        title: `${takeawayPct.toFixed(0)}% narudžbi je ponesi — kapacitet stolova neiskorišćen`,
        body: `Ako većina gostiju ponese, možda ti stolovi zauzimaju mjesto koje bi mogao iskoristiti za više ponesi narudžbi ili manji uredniji prostor. Takođe, ponesi narudžba generiše manje napojnica.`,
        action: `Razmisli: 1) Optimizacija kuhinje za veći protok ponesi, 2) Razlozi zašto gosti ne ostaju — brzina, atmosfera, cijena?`,
      });
    } else if (takeawayPct < 15 && totalOrders >= 30) {
      insights.push({
        level: "opportunity",
        title: `Samo ${takeawayPct.toFixed(0)}% je ponesi — velika prilika`,
        body: `Gosti u Rožaju često nemaju vremena za sjedenje. Ponesi je najbrži put do povećanja kapaciteta bez dodatnog prostora.`,
        action: `Promoviši ponesi opciju na Instagramu, napravi jasne natpise u lokalu, ponudi kombinovane ponesi pakete (burger + pomfrit + piće) sa malim popustom.`,
      });
    }

    const avgIH = inHouseOrders > 0 ? inHouseRevenue / inHouseOrders : 0;
    const avgTA = takeawayOrders > 0 ? takeawayRevenue / takeawayOrders : 0;
    if (avgIH > 0 && avgTA > 0 && avgIH > avgTA * 1.4) {
      insights.push({
        level: "opportunity",
        title: `Gost za stolom troši ${((avgIH/avgTA - 1) * 100).toFixed(0)}% više nego ponesi`,
        body: `Za stolom: ${fmtEUR(avgIH)}/narudžba · Ponesi: ${fmtEUR(avgTA)}/narudžba. Za stolom gosti naručuju piće, predjelo, dezert.`,
        action: `Za ponesi: ponudi "combo" cijenu koja uključuje piće (npr. burger + pomfrit + piće = paket sa simboličnim popustom). Povećaće prosječnu narudžbu.`,
      });
    }
  }

  const catEntries = Object.entries(analytics.catRevenue).sort((a, b) => b[1] - a[1]);
  if (catEntries.length >= 3) {
    const lowest = catEntries[catEntries.length - 1];
    const lowestPct = (lowest[1] / totalRevenue) * 100;
    if (lowestPct < 5) {
      insights.push({
        level: "info",
        title: `Kategorija "${lowest[0]}" donosi samo ${lowestPct.toFixed(0)}% prometa`,
        body: `Razmisli da li vrijedi držati sve stavke iz ove kategorije. Manji menu = manje otpada, brža priprema, fokusiraniji brend.`,
        action: `Provjeri koje stavke iz "${lowest[0]}" se uopšte ne prodaju i ukloni ih ili zamijeni probnim jelom.`,
      });
    }
  }

  const soldIds = new Set(itemRevenue.map(i => i.id));
  const neverSold = MENU.filter(m => !soldIds.has(m.id));
  if (neverSold.length >= 5 && daysLogged >= 10) {
    insights.push({
      level: "warning",
      title: `${neverSold.length} jela nisu prodata ovog mjeseca`,
      body: `Jela bez prodaje: ${neverSold.slice(0, 5).map(m => m.name).join(", ")}${neverSold.length > 5 ? "..." : ""}. Zauzimaju mjesto na meniu i u frižideru.`,
      action: `Ukloni ili rotiraj. Manji menu obično povećava prosječnu narudžbu jer gost brže odluči.`,
    });
  }

  if (itemRevenue.length > 0) {
    const top = itemRevenue[0];
    const topPct = (top.revenue / totalRevenue) * 100;
    if (topPct > 25) {
      insights.push({
        level: "opportunity",
        title: `${top.name} donosi ${topPct.toFixed(0)}% prometa`,
        body: `Tvoj signature item. Gosti dolaze zbog njega. Iskoristi to strateški u marketingu umjesto objavljivanja 50 različitih jela.`,
        action: `Profesionalna fotografija ${top.name} kao pinned post na Instagramu. Svaka sedmica minimum jedan sadržaj o njemu.`,
      });
    }
  }

  const mainCourseQty = itemRevenue.filter(i => {
    const item = MENU_BY_ID[i.id];
    return item && ["Klasika", "Urbana", "Posebna", "Doručak"].includes(item.cat);
  }).reduce((s, i) => s + i.qty, 0);
  const drinkQty = itemRevenue.filter(i => {
    const item = MENU_BY_ID[i.id];
    return item && item.cat === "Napici";
  }).reduce((s, i) => s + i.qty, 0);
  const attachRate = mainCourseQty > 0 ? (drinkQty / mainCourseQty) * 100 : 0;

  if (mainCourseQty >= 20 && attachRate < 50) {
    insights.push({
      level: "opportunity",
      title: `Samo ${attachRate.toFixed(0)}% gostiju naručuje piće`,
      body: `Pića imaju marže >70%. Svaki gost bez pića je propuštena zarada od 1–2€. Prosjek u ugostiteljstvu je 80%+ attach rate.`,
      action: `Osoblje MORA automatski pitati "Šta ćete za piće?". Natpis "Osmica Burger + Limunada — 7€" kao mini kombo može pomoći.`,
    });
  }

  if (inHouseRevenue > 0 && analytics.totalTips > 0) {
    const tipRate = (analytics.totalTips / inHouseRevenue) * 100;
    if (tipRate < 5 && inHouseOrders >= 20) {
      insights.push({
        level: "info",
        title: `Napojnica je samo ${tipRate.toFixed(1)}% prometa za stolom`,
        body: `Nizak tip rate obično znači: cijene su visoke u odnosu na percipiranu vrijednost, ili servis nije upečatljiv. Napojnice su indikator zadovoljstva.`,
        action: `Observiraj šta se dešava pri naplati. Osmijeh, brzi odgovor, pitanje "kako je bilo?" — male stvari drastično povećavaju napojnice.`,
      });
    } else if (tipRate > 15) {
      insights.push({
        level: "opportunity",
        title: `Odlične napojnice — ${tipRate.toFixed(1)}% prometa za stolom`,
        body: `To je signal da su gosti izuzetno zadovoljni. Iskoristi to — zamoli za Google recenzije.`,
        action: `Postavi natpis "Hvala na napojnici — ostavite nam recenziju" sa QR kodom na Google Maps stranicu. 5★ recenzije direktno donose nove goste.`,
      });
    }
  }

  if (daysLogged >= 14) {
    const byDow = Array(7).fill(null).map(() => ({ rev: 0, count: 0 }));
    monthDays.forEach(d => {
      const dow = new Date(d.date).getDay();
      byDow[dow].rev += d.revenue;
      byDow[dow].count += 1;
    });
    const dowAvgs = byDow.map((b, i) => ({ dow: i, avg: b.count > 0 ? b.rev / b.count : 0, count: b.count }))
      .filter(b => b.count > 0).sort((a, b) => b.avg - a.avg);
    if (dowAvgs.length >= 3) {
      const dayNames = ["Ned", "Pon", "Uto", "Sri", "Čet", "Pet", "Sub"];
      const best = dowAvgs[0], worst = dowAvgs[dowAvgs.length - 1];
      if (best.avg > worst.avg * 1.4) {
        insights.push({
          level: "info",
          title: `${dayNames[best.dow]} je ${((best.avg / worst.avg - 1) * 100).toFixed(0)}% jači od ${dayNames[worst.dow]}`,
          body: `Prosjek ${dayNames[best.dow]}: ${fmtEUR(best.avg)} · ${dayNames[worst.dow]}: ${fmtEUR(worst.avg)}. Sporiji dani su prilika za ponude.`,
          action: `Uvedi "${dayNames[worst.dow]} specijal" — popust ili kombo samo tog dana. Marketing fokus upravo na sporije dane.`,
        });
      }
    }
  }

  if (totalVarCost > 0) {
    const costEntries = Object.entries(costBreakdown).sort((a, b) => b[1] - a[1]);
    const top = costEntries[0];
    const topPct = (top[1] / totalVarCost) * 100;
    const catLabels = { meat: "Meso", produce: "Povrće", bakery: "Hljeb (pekara)", drinks: "Napici", supplies: "Potrošni materijal", other: "Ostalo" };
    if (topPct > 60 && top[0] !== "meat") {
      insights.push({
        level: "warning",
        title: `"${catLabels[top[0]]}" je ${topPct.toFixed(0)}% troškova`,
        body: `U grill housu meso bi trebalo da bude najveća kategorija. Ako nešto drugo dominira, ili kupuješ previše tog ili premalo mesa.`,
        action: `Provjeri nabavke za posljednjih 7 dana. Ima li nečeg što si kupio a nisi potrošio?`,
      });
    }
  }

  if (daysLogged >= 10 && utilitiesThisMonth === 0) {
    insights.push({
      level: "info",
      title: "Nije unešen nijedan račun za režije ovog mjeseca",
      body: `Struja, voda, gas, smeće, gorivo — bez unosa, break-even ne računa tačno. Podcjenjuju se fiksni troškovi.`,
      action: `Kad stigne bilo koji račun, odmah ga unesi u "Režije" tab. To je 30 sekundi rada za tačne brojke.`,
    });
  }

  // ─── CATERING INSIGHTS ─────────────────────────────────────────────────
  const cat = cateringAnalytics;
  if (cat && cat.eventCount === 0 && daysLogged >= 10) {
    insights.push({
      level: "opportunity",
      title: "Nije evidentiran nijedan catering ovog mjeseca",
      body: `Catering je dodatni izvor prihoda bez dodatnih fiksnih troškova. Jedan event može vrijediti 2-3 dana restoranskog prometa.`,
      action: `Instagram post sedmično sa pozivom na catering. Ciljaj rođendane, firme, slave. Navedi okvirnu cijenu po osobi.`,
    });
  } else if (cat && cat.eventCount > 0) {
    const costRatio = cat.totalRevenue > 0 ? (cat.totalCost / cat.totalRevenue) : 0;
    if (costRatio > 0.7 && cat.totalRevenue > 0) {
      insights.push({
        level: "warning",
        title: `Catering: troškovi su ${(costRatio * 100).toFixed(0)}% prihoda`,
        body: `Trošak/prihod ratio od ${(costRatio * 100).toFixed(0)}% znači da ti od svakog € prihoda ostane manje od ${(100 - costRatio*100).toFixed(0)} centi. Catering bi trebalo da nosi marže 35-50%.`,
        action: `Provjeri: 1) da li dnevnice su prevelike za veličinu eventa, 2) da li možeš naplatiti više po osobi, 3) da li nabavljaš preskupo zato što kupuješ na sitno.`,
      });
    } else if (costRatio < 0.4 && cat.totalRevenue > 100) {
      insights.push({
        level: "opportunity",
        title: `Catering ima odličnu maržu — ${(cat.margin).toFixed(0)}%`,
        body: `Trenutno zarađuješ ${fmtEUR(cat.profit)} na ${cat.eventCount} eventa. Ovo je profitabilniji kanal od restorana po jedinici prihoda.`,
        action: `Skaliraj catering. Više postova, jasna ponuda paketa po osobi (mali, srednji, veliki), aktivno traženje firmi za poslovne ručkove.`,
      });
    }

    if (cat.totalDnevnice > cat.totalRevenue * 0.3) {
      insights.push({
        level: "warning",
        title: `Dnevnice su ${((cat.totalDnevnice / cat.totalRevenue) * 100).toFixed(0)}% catering prihoda`,
        body: `Plaćaš pomagaču više od trećine prihoda. To radi samo ako je marža na namirnicama jako visoka — provjeri da li je.`,
        action: `Razmisli: 1) Plaća se po eventu ili po satu, šta se više isplati, 2) Da li možeš sam nositi manje evente bez pomoćnika.`,
      });
    }
  }

  // ─── PURCHASE-BASED INSIGHTS (v5) ───────────────────────────────────────
  if (state.purchases && state.purchases.length > 0) {
    const monthPurchases = state.purchases.filter(p => p.date.startsWith(monthKey));

    // Meat as % of restaurant purchases
    const restoMonth = monthPurchases.filter(p => p.destination === "restoran" || p.destination === "oboje");
    const restoTotal = restoMonth.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
    const meatTotal = restoMonth.filter(p => p.category === "meso").reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
    if (restoTotal > 200 && meatTotal / restoTotal > 0.65) {
      insights.push({
        level: "info",
        title: `Meso je ${((meatTotal/restoTotal)*100).toFixed(0)}% restoranskih troškova`,
        body: `U grill house operaciji, ovo je u očekivanom rasponu (50-65%). Iznad 65% može značiti previsoke nabavne cijene ili veće porcije nego potrebno.`,
        action: `Provjeri trenutnu nabavnu cijenu mesa. Ako je porasla više od menu cijena — vrijeme za korekciju cijena ili pregovore sa dobavljačem.`,
      });
    }

    // Big batch purchase in low-revenue week
    const monthDaysList = Object.values(days).filter(d => d.date.startsWith(monthKey));
    const monthRevenue = monthDaysList.reduce((s, d) => s + (d.closedOrders || []).reduce((ss, o) => ss + o.subtotal, 0), 0);
    const monthAvgWeekRev = monthRevenue / Math.max(1, monthDaysList.length / 6);
    const bigBatches = monthPurchases.filter(p => p.type === "jednokratna" && (parseFloat(p.amount) || 0) > monthAvgWeekRev * 0.4);
    if (bigBatches.length >= 1 && monthRevenue > 0) {
      insights.push({
        level: "info",
        title: `${bigBatches.length} ${bigBatches.length === 1 ? 'velika' : 'velikih'} jednokratnih nabavki ovog mjeseca`,
        body: `Velike nabavke izobliče dnevne marže. Zato je sedmična slika tačnija od dnevne. Pratiš sve OK ako sedmična marža ostaje stabilna.`,
        action: `Ako planuješ veliku nabavku, idealno je obaviti je u sedmici sa očekivano visokim prihodom (vikendi, blizu praznika).`,
      });
    }

    // Oboje (split between restaurant and catering) tagged purchases > 20% of catering
    const obojeMonth = monthPurchases.filter(p => p.destination === "oboje").reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
    const cateringPurchases = monthPurchases.filter(p => p.destination === "catering" || p.destination === "oboje").reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
    if (cateringPurchases > 0 && obojeMonth / cateringPurchases > 0.3 && obojeMonth > 50) {
      insights.push({
        level: "info",
        title: `${((obojeMonth/cateringPurchases)*100).toFixed(0)}% catering troškova označeno "Oboje"`,
        body: `Stavke označene "Oboje" su uračunate i u restoran i u catering — što daje aproksimaciju, ne tačnu sliku po kanalu.`,
        action: `Ako želiš tačnije razdvajanje, pri sledećoj nabavci pokušaj odmah označiti čisto Restoran ili čisto Catering tamo gdje je jasno.`,
      });
    }
  }

  const order = { critical: 0, warning: 1, opportunity: 2, info: 3 };
  return insights.sort((a, b) => order[a.level] - order[b.level]);
}

// ═══════════════════════════════════════════════════════════════════════════
// ACTIONS (event handlers exposed on window)
// ═══════════════════════════════════════════════════════════════════════════
const actions = {
  setTab(i) {
    state.tab = i;
    state.activeSlot = null;
    state.closingSlot = null;
    render();
  },

  setDate(v) { state.currentDate = v; render(); },
  setMonth(v) { state.monthView = v; render(); },

  openSlot(type, idx) {
    state.activeSlot = { type, idx };
    state.activeCat = "Klasika";
    state.editingSlotName = false;
    render();
  },

  closeSlotEditor() {
    state.activeSlot = null;
    render();
  },

  setActiveCat(c) { state.activeCat = c; render(); },

  addItem(id) {
    const { type, idx } = state.activeSlot;
    const day = { ...getCurrentDay() };
    const key = type === "table" ? "tables" : "takeaway";
    day.slots = { ...day.slots };
    day.slots[key] = [...day.slots[key]];
    const slot = { ...day.slots[key][idx] };
    slot.items = { ...slot.items, [id]: (slot.items[id] || 0) + 1 };
    if (!slot.openedAt) slot.openedAt = Date.now();
    day.slots[key][idx] = slot;
    updateDay(day);
  },

  removeItem(id) {
    const { type, idx } = state.activeSlot;
    const day = { ...getCurrentDay() };
    const key = type === "table" ? "tables" : "takeaway";
    day.slots = { ...day.slots };
    day.slots[key] = [...day.slots[key]];
    const slot = { ...day.slots[key][idx] };
    if (!slot.items[id]) return;
    slot.items = { ...slot.items };
    if (slot.items[id] <= 1) delete slot.items[id];
    else slot.items[id] -= 1;
    day.slots[key][idx] = slot;
    updateDay(day);
  },

  clearSlot() {
    if (!confirm("Obrisati sve stavke ovog slota?")) return;
    const { type, idx } = state.activeSlot;
    const day = { ...getCurrentDay() };
    const key = type === "table" ? "tables" : "takeaway";
    day.slots = { ...day.slots };
    day.slots[key] = [...day.slots[key]];
    day.slots[key][idx] = { ...day.slots[key][idx], items: {}, openedAt: null };
    updateDay(day);
  },

  startRenameSlot() {
    const { type, idx } = state.activeSlot;
    const slot = getCurrentDay().slots[type === "table" ? "tables" : "takeaway"][idx];
    state.editingSlotName = true;
    state.slotNameDraft = slot.name;
    render();
  },

  updateSlotNameDraft(v) { state.slotNameDraft = v; /* no re-render to preserve cursor */ },

  confirmRename() {
    const { type, idx } = state.activeSlot;
    const day = { ...getCurrentDay() };
    const key = type === "table" ? "tables" : "takeaway";
    day.slots = { ...day.slots };
    day.slots[key] = [...day.slots[key]];
    const newName = state.slotNameDraft.trim() || day.slots[key][idx].name;
    day.slots[key][idx] = { ...day.slots[key][idx], name: newName };
    state.editingSlotName = false;
    updateDay(day);
  },

  startClosing() {
    const { type, idx } = state.activeSlot;
    const slot = getCurrentDay().slots[type === "table" ? "tables" : "takeaway"][idx];
    state.closingSlot = { type, idx, slot: { ...slot, items: { ...slot.items } }, paid: slotTotal(slot).toFixed(2) };
    state.activeSlot = null;
    render();
  },

  updatePaid(v) {
    if (!state.closingSlot) return;
    state.closingSlot.paid = v;
    // Surgical update — change only the tip preview and confirm button label.
    // NO full re-render here or Android closes the keypad mid-keystroke.
    const subtotal = slotTotal(state.closingSlot.slot);
    const paidNum = parseFloat(v) || 0;
    const tip = Math.max(0, paidNum - subtotal);
    updateElementText("tip-value", fmtEUR(tip));
    toggleElementClass("tip-box", "active", tip > 0);
    updateElementText("confirm-label", `✓ Potvrdi — ${fmtEUR(paidNum)}`);
  },

  setPaidByQuickTip(tipAmount) {
    if (!state.closingSlot) return;
    const subtotal = slotTotal(state.closingSlot.slot);
    const newPaid = (subtotal + tipAmount).toFixed(2);
    state.closingSlot.paid = newPaid;
    // Update the input value directly and the tip display
    const input = document.getElementById("paid-input");
    if (input) input.value = newPaid;
    const tip = Math.max(0, parseFloat(newPaid) - subtotal);
    updateElementText("tip-value", fmtEUR(tip));
    toggleElementClass("tip-box", "active", tip > 0);
    updateElementText("confirm-label", `✓ Potvrdi — ${fmtEUR(parseFloat(newPaid) || 0)}`);
  },

  cancelClose() {
    state.closingSlot = null;
    render();
  },

  confirmClose() {
    if (!state.closingSlot) return;
    const { type, idx, slot, paid } = state.closingSlot;
    const subtotal = slotTotal(slot);
    const paidNum = parseFloat(paid) || subtotal;
    const tip = Math.max(0, paidNum - subtotal);
    const order = {
      id: `ord-${Date.now()}`,
      type, slotName: slot.name,
      items: { ...slot.items },
      subtotal,
      paid: paidNum,
      tip,
      closedAt: Date.now(),
    };
    const day = { ...getCurrentDay() };
    day.closedOrders = [...(day.closedOrders || []), order];
    const key = type === "table" ? "tables" : "takeaway";
    day.slots = { ...day.slots };
    day.slots[key] = [...day.slots[key]];
    day.slots[key][idx] = { ...slot, items: {}, openedAt: null };
    state.closingSlot = null;
    updateDay(day);
  },

  deleteOrder(orderId) {
    const day = getCurrentDay();
    const order = (day.closedOrders || []).find(o => o.id === orderId);
    if (!order) return;
    const qty = Object.values(order.items).reduce((a, b) => a + b, 0);
    if (!confirm(`Obrisati narudžbu "${order.slotName}" (${fmtEUR(order.paid)}, ${qty} jela)?\n\nOvo će trajno ukloniti ovu narudžbu iz dnevnog prometa. Ne može se vratiti.`)) return;
    const newDay = { ...day };
    newDay.closedOrders = newDay.closedOrders.filter(o => o.id !== orderId);
    updateDay(newDay);
    flashMsg("✓ Narudžba obrisana");
  },

  reopenOrder(orderId) {
    const day = getCurrentDay();
    const order = (day.closedOrders || []).find(o => o.id === orderId);
    if (!order) return;

    // Find the original slot by matching the slot name among the correct type
    const key = order.type === "table" ? "tables" : "takeaway";
    const slots = day.slots[key];
    let targetIdx = slots.findIndex(s => s.name === order.slotName);

    // If original slot still exists AND is empty, restore items there
    // If it's occupied, find any empty slot of the same type
    // If all occupied, warn the user
    if (targetIdx >= 0 && slotItems(slots[targetIdx]) > 0) {
      // Original slot is in use — find first empty slot of same type
      const emptyIdx = slots.findIndex(s => slotItems(s) === 0);
      if (emptyIdx < 0) {
        alert(`Svi ${order.type === 'table' ? 'stolovi' : 'ponesi slotovi'} su zauzeti. Zatvori jedan prije nego vratiš ovu narudžbu.`);
        return;
      }
      if (!confirm(`Originalni slot "${order.slotName}" je zauzet novom narudžbom.\n\nVratiti ovu narudžbu u prvi slobodan slot (${slots[emptyIdx].name})?`)) return;
      targetIdx = emptyIdx;
    } else if (targetIdx < 0) {
      // Slot not found (edge case — shouldn't happen normally)
      const emptyIdx = slots.findIndex(s => slotItems(s) === 0);
      if (emptyIdx < 0) {
        alert("Nema slobodnog slota za vraćanje narudžbe.");
        return;
      }
      targetIdx = emptyIdx;
    } else {
      // Original slot found and empty — confirm
      if (!confirm(`Vratiti narudžbu u "${order.slotName}"? Narudžba će biti uklonjena iz zatvorenih i vraćena u aktivni slot za izmjene.`)) return;
    }

    const newDay = { ...day };
    newDay.closedOrders = newDay.closedOrders.filter(o => o.id !== orderId);
    newDay.slots = { ...newDay.slots };
    newDay.slots[key] = [...newDay.slots[key]];
    newDay.slots[key][targetIdx] = {
      ...newDay.slots[key][targetIdx],
      name: order.slotName, // restore original name even if slot was renamed
      items: { ...order.items },
      openedAt: Date.now(),
    };
    updateDay(newDay);
    flashMsg("✓ Narudžba vraćena — možeš je urediti i ponovo zatvoriti");
    // Auto-open the slot editor so user can fix things immediately
    state.activeSlot = { type: order.type, idx: targetIdx };
    state.activeCat = "Klasika";
    state.editingSlotName = false;
    setTimeout(() => render(), 50);
  },

  setCost(field, v) {
    const day = { ...getCurrentDay() };
    day.costs = { ...day.costs, [field]: v };
    updateDayQuiet(day);
    // Update live summary numbers without re-rendering (which would close the keypad)
    const rev = dayRevenue(day);
    const tips = dayTips(day);
    const sum = dayCostSum(day.costs);
    const profit = rev - sum;
    const margin = rev > 0 ? (profit / rev) * 100 : 0;
    updateElementText("summary-costs", fmtEUR(sum));
    updateElementText("summary-profit", fmtEUR(profit));
    updateElementText("summary-margin", `${margin.toFixed(0)}%`);
    const profitEl = document.getElementById("summary-profit");
    if (profitEl) profitEl.style.color = profit >= 0 ? "var(--green)" : "var(--red)";
  },

  setNotes(v) {
    const day = { ...getCurrentDay() };
    day.costs = { ...day.costs, notes: v };
    updateDayQuiet(day);
  },

  startAddUtility() {
    state.addingUtility = true;
    state.utilityForm = { type: "electricity", amount: "", date: todayISO(), notes: "" };
    render();
  },

  cancelAddUtility() {
    state.addingUtility = false;
    render();
  },

  setUtilityField(field, v) {
    state.utilityForm = { ...state.utilityForm, [field]: v };
    // Only re-render for type changes, not for free-form text inputs (preserves focus)
    if (field === "type") render();
  },

  saveUtility() {
    const f = state.utilityForm;
    const amount = parseFloat(f.amount);
    if (isNaN(amount) || amount <= 0) return;
    const bill = {
      id: `u-${Date.now()}`,
      type: f.type,
      amount,
      date: f.date,
      notes: f.notes,
    };
    addUtilityBill(bill);
    state.addingUtility = false;
    flashMsg("✓ Račun sačuvan");
    render();
  },

  deleteUtilityBill(id) {
    if (!confirm("Obrisati račun?")) return;
    removeUtilityBill(id);
  },

  // ─── Catering ──────────────────────────────────────────────────────────
  startAddCatering() {
    state.cateringEditingId = "new";
    state.cateringForm = { eventName: "", date: todayISO(), revenue: "", groceries: "", dnevnice: "", notes: "" };
    render();
  },

  startEditCatering(id) {
    const e = state.catering.find(x => x.id === id);
    if (!e) return;
    state.cateringEditingId = id;
    state.cateringForm = {
      eventName: e.eventName || "",
      date: e.date,
      revenue: String(e.revenue ?? ""),
      groceries: String(e.groceries ?? ""),
      dnevnice: String(e.dnevnice ?? ""),
      notes: e.notes || "",
    };
    render();
  },

  cancelCateringForm() {
    state.cateringEditingId = null;
    render();
  },

  setCateringField(field, v) {
    state.cateringForm = { ...state.cateringForm, [field]: v };
    // Don't re-render for text fields — preserves keypad. Date/eventName/notes also use updateDayQuiet pattern.
  },

  saveCateringEvent() {
    const f = state.cateringForm;
    const revenue = parseFloat(f.revenue) || 0;
    const groceries = parseFloat(f.groceries) || 0;
    const dnevnice = parseFloat(f.dnevnice) || 0;
    if (revenue <= 0 && groceries <= 0 && dnevnice <= 0) {
      alert("Unesi bar jedan iznos (prihod, namirnice ili dnevnice).");
      return;
    }
    const id = state.cateringEditingId === "new" ? `cat-${Date.now()}` : state.cateringEditingId;
    const event = {
      id,
      date: f.date || todayISO(),
      eventName: (f.eventName || "").trim(),
      revenue,
      groceries,
      dnevnice,
      notes: (f.notes || "").trim(),
    };
    upsertCatering(event);
    state.cateringEditingId = null;
    flashMsg(state.cateringEditingId === "new" ? "✓ Catering sačuvan" : "✓ Sačuvano");
  },

  deleteCateringEvent(id) {
    const e = state.catering.find(x => x.id === id);
    if (!e) return;
    const label = e.eventName || `${fmtEUR(e.revenue || 0)} · ${fmtDate(e.date)}`;
    if (!confirm(`Obrisati catering "${label}"? Ne može se vratiti.`)) return;
    removeCatering(id);
    flashMsg("✓ Obrisano");
  },

  // ─── Purchase entry workflow (v5) ─────────────────────────────────────
  startAddPurchase() {
    state.purchaseEditingId = null;
    state.purchaseStep = 1;
    state.purchaseForm = {
      amount: "",
      category: state.purchaseLastCategory || "",
      type: "",
      destination: "",
      date: todayISO(),
      notes: "",
    };
    render();
  },

  cancelPurchase() {
    state.purchaseStep = 0;
    state.purchaseEditingId = null;
    render();
  },

  setPurchaseAmount(v) {
    state.purchaseForm = { ...state.purchaseForm, amount: v };
    // Don't render — preserve keypad
  },

  goPurchaseStep2() {
    const amt = parseFloat(state.purchaseForm.amount);
    if (!amt || amt <= 0) {
      flashMsg("Unesi iznos");
      return;
    }
    state.purchaseStep = 2;
    render();
  },

  setPurchaseCategory(key) {
    state.purchaseForm = { ...state.purchaseForm, category: key };
    state.purchaseLastCategory = key;
    state.purchaseStep = 3;
    render();
  },

  setPurchaseType(key) {
    state.purchaseForm = { ...state.purchaseForm, type: key };
    state.purchaseStep = 4;
    render();
  },

  setPurchaseDestination(key) {
    state.purchaseForm = { ...state.purchaseForm, destination: key };
    render();
  },

  setPurchaseField(field, v) {
    state.purchaseForm = { ...state.purchaseForm, [field]: v };
    // Don't render — preserve keypad/focus
  },

  goPurchaseStep(n) {
    state.purchaseStep = n;
    render();
  },

  confirmPurchase() {
    const f = state.purchaseForm;
    const amount = parseFloat(f.amount);
    if (!amount || amount <= 0 || !f.category || !f.type || !f.destination) {
      flashMsg("Popuni sva polja");
      return;
    }
    const id = state.purchaseEditingId || `pur-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
    const purchase = {
      id,
      amount,
      category: f.category,
      type: f.type,
      destination: f.destination,
      date: f.date || todayISO(),
      notes: (f.notes || "").trim(),
      createdAt: state.purchaseEditingId ? (state.purchases.find(p => p.id === id)?.createdAt || Date.now()) : Date.now(),
    };
    upsertPurchase(purchase);
    state.purchaseStep = 0;
    state.purchaseEditingId = null;
    flashMsg(state.purchaseEditingId ? "✓ Sačuvano" : "✓ Nabavka sačuvana");
  },

  startEditPurchase(id) {
    const p = state.purchases.find(x => x.id === id);
    if (!p) return;
    state.purchaseEditingId = id;
    state.purchaseForm = {
      amount: String(p.amount),
      category: p.category,
      type: p.type,
      destination: p.destination,
      date: p.date,
      notes: p.notes || "",
    };
    state.purchaseStep = 4; // jump to confirm screen with all info filled
    render();
  },

  deletePurchase(id) {
    const p = state.purchases.find(x => x.id === id);
    if (!p) return;
    const cat = PURCHASE_CAT_BY_KEY[p.category]?.label || p.category;
    if (!confirm(`Obrisati nabavku ${cat} (${fmtEUR(p.amount)})?`)) return;
    removePurchase(id);
    flashMsg("✓ Obrisano");
  },

  // ─── Dashboard interaction ────────────────────────────────────────────
  setDashboardView(v) {
    state.dashboardView = v;
    render();
  },

  toggleCostDrilldown(dest) {
    state.dashboardCostExpanded = state.dashboardCostExpanded === dest ? null : dest;
    render();
  },

  setWeekRef(iso) {
    state.weekView = iso;
    render();
  },

  weekShift(direction) {
    const d = new Date(state.weekView + "T00:00:00");
    d.setDate(d.getDate() + direction * 7);
    state.weekView = d.toISOString().split("T")[0];
    render();
  },

  openDay(date) {
    state.currentDate = date;
    state.tab = 0;
    render();
  },

  deleteDayConfirm(date) {
    if (!confirm(`Obrisati podatke za ${fmtDate(date)}? Ne može se vratiti.`)) return;
    removeDay(date);
  },

  async exportBackup() {
    try {
      const count = await window.osmicaBackup.export();
      flashMsg(`✓ Backup preuzet (${count} zapisa)`);
    } catch (e) {
      alert("Greška pri preuzimanju: " + e.message);
    }
  },

  async importBackup(input) {
    const file = input.files?.[0];
    if (!file) return;
    if (!confirm("Uvoz backupa će dodati/ažurirati postojeće podatke. Nastaviti?")) return;
    try {
      const { count, exportedAt } = await window.osmicaBackup.import(file, "merge");
      // Reload data
      const [d, u, c, p] = await Promise.all([loadAllDays(), loadAllUtilities(), loadAllCatering(), loadAllPurchases()]);
      state.days = d;
      state.utilities = u;
      state.catering = c;
      state.purchases = p;
      flashMsg(`✓ Uvezeno ${count} zapisa`);
      render();
    } catch (e) {
      alert("Greška pri uvozu: " + e.message);
    }
    input.value = "";
  },

  async clearAllData() {
    const confirmation = prompt('OPASNO: Ovo briše SVE podatke zauvijek. Otkucaj "OBRIŠI" za potvrdu:');
    if (confirmation !== "OBRIŠI") return;
    await window.osmicaBackup.clear();
    state.days = {};
    state.utilities = [];
    state.catering = [];
    state.purchases = [];
    flashMsg("Svi podaci obrisani");
    render();
  },

  exportCSV() {
    const dayList = Object.values(state.days).sort((a, b) => b.date.localeCompare(a.date));
    const header = "Datum,Promet,Napojnice,Narudzbi,ZaStolom,Ponesi,Meso,Povrce,Hljeb,Napici,Potrosni,Ostalo,UkupniTroskovi,Zarada,Marza%\n";
    const rows = dayList.map(d => {
      const rev = (d.closedOrders || []).reduce((s, o) => s + o.subtotal, 0);
      const tips = (d.closedOrders || []).reduce((s, o) => s + (o.tip || 0), 0);
      const ih = (d.closedOrders || []).filter(o => o.type === "table").reduce((s, o) => s + o.subtotal, 0);
      const ta = (d.closedOrders || []).filter(o => o.type === "takeaway").reduce((s, o) => s + o.subtotal, 0);
      const c = d.costs || {};
      const tc = ["meat", "produce", "bakery", "drinks", "supplies", "other"].reduce((s, k) => s + (parseFloat(c[k]) || 0), 0);
      const profit = rev - tc;
      const margin = rev > 0 ? (profit / rev * 100).toFixed(1) : "0";
      return `${d.date},${rev.toFixed(2)},${tips.toFixed(2)},${(d.closedOrders || []).length},${ih.toFixed(2)},${ta.toFixed(2)},${parseFloat(c.meat)||0},${parseFloat(c.produce)||0},${parseFloat(c.bakery)||0},${parseFloat(c.drinks)||0},${parseFloat(c.supplies)||0},${parseFloat(c.other)||0},${tc.toFixed(2)},${profit.toFixed(2)},${margin}`;
    }).join("\n");

    let csv = header + rows;

    // Append catering section
    if (state.catering.length > 0) {
      csv += "\n\n=== CATERING ===\nDatum,Naziv,Prihod,Namirnice,Dnevnice,UkupniTrosak,Zarada,Marza%,Biljeske\n";
      const sortedCat = [...state.catering].sort((a, b) => b.date.localeCompare(a.date));
      const catRows = sortedCat.map(e => {
        const rev = parseFloat(e.revenue) || 0;
        const cost = (parseFloat(e.groceries) || 0) + (parseFloat(e.dnevnice) || 0);
        const profit = rev - cost;
        const margin = rev > 0 ? (profit / rev * 100).toFixed(1) : "0";
        const safe = (s) => `"${(s || "").replace(/"/g, '""')}"`;
        return `${e.date},${safe(e.eventName)},${rev.toFixed(2)},${(parseFloat(e.groceries)||0).toFixed(2)},${(parseFloat(e.dnevnice)||0).toFixed(2)},${cost.toFixed(2)},${profit.toFixed(2)},${margin},${safe(e.notes)}`;
      }).join("\n");
      csv += catRows;
    }

    // Append purchases section
    if (state.purchases.length > 0) {
      csv += "\n\n=== NABAVKE ===\nDatum,Kategorija,Iznos,Tip,Destinacija,Bilješka\n";
      const safe = (s) => `"${(s || "").replace(/"/g, '""')}"`;
      const sortedPur = [...state.purchases].sort((a, b) => b.date.localeCompare(a.date));
      const purRows = sortedPur.map(p => {
        const cat = PURCHASE_CAT_BY_KEY[p.category]?.label || p.category;
        return `${p.date},${safe(cat)},${(parseFloat(p.amount)||0).toFixed(2)},${p.type},${p.destination},${safe(p.notes)}`;
      }).join("\n");
      csv += purRows;
    }

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `osmica-${todayISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    flashMsg("✓ CSV preuzet");
  },
};

window.osmicaActions = actions;

// ═══════════════════════════════════════════════════════════════════════════
// SVG LOGO HELPER
// ═══════════════════════════════════════════════════════════════════════════
function logoSvg(size = 26, color = "#F5ECD7") {
  const inverse = color === "#F5ECD7" ? "#8B1A1A" : "#F5ECD7";
  return `<svg width="${size}" height="${size * 1.3}" viewBox="0 0 40 52" fill="none">
    <path d="M20 2 C17 7 14 10 16 15 C13 14 14 9 15 8 C11 11 9 17 14 22 C14 22 13 17 17 17 C15 22 18 27 20 28 C22 27 24 22 22 17 C26 17 25 22 25 22 C30 17 28 11 24 8 C26 9 27 14 24 15 C26 10 23 7 20 2Z" fill="${color}" />
    <circle cx="20" cy="16" r="3" fill="${inverse}" />
    <circle cx="20" cy="34" r="10" fill="${color}" />
    <rect x="14" y="32" width="12" height="1.5" fill="${inverse}" />
    <rect x="15" y="36" width="2" height="6" fill="${inverse}" />
    <rect x="19" y="36" width="2" height="6" fill="${inverse}" />
    <rect x="23" y="36" width="2" height="6" fill="${inverse}" />
  </svg>`;
}

// ═══════════════════════════════════════════════════════════════════════════
// VIEW TEMPLATES
// ═══════════════════════════════════════════════════════════════════════════

function renderHeader() {
  const controls = [];
  if (state.tab === 0 || state.tab === 1) {
    // POS, Troškovi → date picker
    controls.push(`<input type="date" value="${state.currentDate}" onchange="osmicaActions.setDate(this.value)" />`);
  } else if (state.tab >= 2 && state.tab <= 5) {
    // Režije, Catering, Dashboard, Savjeti → month picker
    controls.push(`<input type="month" value="${state.monthView}" onchange="osmicaActions.setMonth(this.value)" />`);
  }
  return `<div class="header">
    <div class="header-inner">
      <div class="header-brand">
        ${logoSvg(26)}
        <div class="header-text">
          <div class="header-kicker">Osmica · Finance</div>
          <div class="header-title">Dashboard</div>
        </div>
      </div>
      <div class="header-controls">
        ${state.saving ? '<div class="saving-indicator">Čuvam...</div>' : ''}
        ${controls.join('')}
      </div>
    </div>
  </div>`;
}

function renderTabs() {
  const tabs = [
    { label: "POS", icon: "🍽️" },
    { label: "Troškovi", icon: "📋" },
    { label: "Režije", icon: "⚡" },
    { label: "Catering", icon: "🎉" },
    { label: "Dashboard", icon: "📊" },
    { label: "Savjeti", icon: "💡" },
    { label: "Istorija", icon: "📅" },
    { label: "Backup", icon: "☁️" },
  ];
  return `<div class="tabs">
    ${tabs.map((t, i) => `
      <button class="tab-btn ${state.tab === i ? 'active' : ''}" onclick="osmicaActions.setTab(${i})">
        <span class="tab-icon">${t.icon}</span>
        ${t.label}
      </button>
    `).join('')}
  </div>`;
}

// ─── POS TAB ──────────────────────────────────────────────────────────────
function renderPOS() {
  if (state.activeSlot) return renderSlotEditor();
  if (state.closingSlot) return renderCloseModal();

  const day = getCurrentDay();
  const rev = dayRevenue(day);
  const tips = dayTips(day);
  const orders = day.closedOrders.length;
  const openTables = day.slots.tables.filter(t => slotItems(t) > 0).length;
  const openTakeaway = day.slots.takeaway.filter(t => slotItems(t) > 0).length;

  return `
    <div class="hero-card">
      <div class="day-summary-kicker" style="opacity:0.7; color: var(--cream); margin-bottom: 0.6rem;">
        Danas · zatvorene narudžbe
      </div>
      <div class="stat-grid cols-3">
        <div>
          <div class="stat-value" style="font-size:1.5rem;">${fmtEUR(rev)}</div>
          <div class="stat-label" style="color:rgba(245,236,215,0.6); margin-top:2px;">Promet</div>
        </div>
        <div>
          <div class="stat-value" style="font-size:1.5rem; color: var(--gold);">${fmtEUR(tips)}</div>
          <div class="stat-label" style="color:rgba(245,236,215,0.6); margin-top:2px;">Napojnice</div>
        </div>
        <div>
          <div class="stat-value" style="font-size:1.5rem;">${orders}</div>
          <div class="stat-label" style="color:rgba(245,236,215,0.6); margin-top:2px;">Narudžbi</div>
        </div>
      </div>
    </div>

    <div class="section-header">
      <h3>Stolovi</h3>
      <div class="section-count">${openTables}/${NUM_TABLES} otvoreno</div>
    </div>
    <div class="slot-grid tables">
      ${day.slots.tables.map((t, i) => renderSlotTile(t, "table", i, false)).join('')}
    </div>

    <div class="section-header">
      <h3>Ponesi</h3>
      <div class="section-count">${openTakeaway}/${NUM_TAKEAWAY} otvoreno</div>
    </div>
    <div class="slot-grid takeaway">
      ${day.slots.takeaway.map((t, i) => renderSlotTile(t, "takeaway", i, true)).join('')}
    </div>

    ${day.closedOrders.length > 0 ? `
      <div style="margin-top:1.5rem;">
        <div class="section-header">
          <h3>Zatvorene narudžbe</h3>
          <div class="section-count">${orders} danas</div>
        </div>
        ${day.closedOrders.slice().reverse().map(o => {
          const time = new Date(o.closedAt).toLocaleTimeString("sr-Latn", { hour: "2-digit", minute: "2-digit" });
          const qty = Object.values(o.items).reduce((a, b) => a + b, 0);
          return `<div class="closed-order ${o.type === 'takeaway' ? 'takeaway' : ''}">
            <div style="flex:1; min-width:0;">
              <div class="closed-order-name">${esc(o.slotName)}</div>
              <div class="closed-order-meta">
                ${time} · ${qty} jela
                ${o.tip > 0 ? `<span class="closed-order-tip">+ ${fmtEUR(o.tip)} napojnica</span>` : ''}
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:0.4rem; flex-shrink:0;">
              <div class="closed-order-total">${fmtEUR(o.paid)}</div>
              <button class="order-action-btn reopen" onclick="osmicaActions.reopenOrder('${o.id}')" title="Vrati u slot">↺</button>
              <button class="order-action-btn delete" onclick="osmicaActions.deleteOrder('${o.id}')" title="Obriši">✕</button>
            </div>
          </div>`;
        }).join('')}
      </div>
    ` : ''}
  `;
}

function renderSlotTile(slot, type, idx, compact) {
  const total = slotTotal(slot);
  const count = slotItems(slot);
  const isOpen = count > 0;
  return `
    <button class="slot-tile ${isOpen ? 'open' : ''} ${compact ? 'compact' : ''}" onclick="osmicaActions.openSlot('${type}', ${idx})">
      <div class="slot-name">${esc(slot.name)}</div>
      ${isOpen ? `
        <div class="slot-total">${fmtEUR(total)}</div>
        <div class="slot-sub">${count} jela</div>
      ` : `
        <div class="slot-empty">Prazan</div>
      `}
    </button>
  `;
}

function renderSlotEditor() {
  const { type, idx } = state.activeSlot;
  const day = getCurrentDay();
  const slot = day.slots[type === "table" ? "tables" : "takeaway"][idx];
  const total = slotTotal(slot);
  const itemCount = slotItems(slot);
  const orderedItems = Object.entries(slot.items).map(([id, qty]) => ({ ...MENU_BY_ID[id], qty })).filter(i => i.name);
  const filtered = MENU.filter(m => m.cat === state.activeCat);

  return `
    <div class="slot-editor-header ${type === 'takeaway' ? 'takeaway' : ''}">
      <div class="slot-editor-toolbar">
        <button class="btn-back" onclick="osmicaActions.closeSlotEditor()">← Natrag</button>
        <span class="slot-editor-kicker">${type === 'table' ? 'Sto' : 'Ponesi'}</span>
      </div>
      ${state.editingSlotName ? `
        <div style="display:flex; gap:0.3rem; margin-bottom: 0.4rem;">
          <input id="slot-name-input" value="${esc(state.slotNameDraft)}" 
            oninput="osmicaActions.updateSlotNameDraft(this.value)"
            onkeydown="if(event.key==='Enter') osmicaActions.confirmRename()"
            style="flex:1; background:rgba(245,236,215,0.2); border:1px solid rgba(245,236,215,0.4); color:var(--cream); padding:0.3rem 0.5rem; border-radius:4px; font-size:1rem; font-family:inherit; outline:none;" />
          <button onclick="osmicaActions.confirmRename()" style="background:var(--cream); color:var(--crimson); border:none; padding:0.3rem 0.7rem; border-radius:4px; font-size:0.72rem; font-weight:700; cursor:pointer;">✓</button>
        </div>
      ` : `
        <div style="display:flex; align-items:baseline; gap:0.5rem; margin-bottom: 0.4rem;">
          <h2 class="slot-editor-name">${esc(slot.name)}</h2>
          <button class="btn-linklike" onclick="osmicaActions.startRenameSlot()">preimenuj</button>
        </div>
      `}
      <div class="slot-editor-row">
        <div style="font-size:0.7rem; opacity:0.7;">${itemCount} ${itemCount === 1 ? 'jelo' : 'jela'}</div>
        <div class="playfair" style="font-size:1.8rem; font-weight:900;">${fmtEUR(total)}</div>
      </div>
    </div>

    ${orderedItems.length > 0 ? `
      <div class="receipt">
        <div class="receipt-title">
          <span>Narudžba</span>
          <button class="btn-tiny" onclick="osmicaActions.clearSlot()">obriši sve</button>
        </div>
        ${orderedItems.map(item => `
          <div class="receipt-item">
            <span><span class="receipt-qty">${item.qty}×</span>${esc(item.name)}</span>
            <span style="font-weight:600;">${fmtEUR(item.qty * item.price)}</span>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${itemCount > 0 ? `
      <button class="btn-success" onclick="osmicaActions.startClosing()" style="margin-bottom: 0.75rem;">
        ✓ Zatvori narudžbu — ${fmtEUR(total)}
      </button>
    ` : ''}

    <div class="cat-tabs">
      ${CATEGORIES.map(c => `
        <button class="cat-btn ${state.activeCat === c ? 'active' : ''}" onclick="osmicaActions.setActiveCat('${c}')">${c}</button>
      `).join('')}
    </div>

    ${filtered.map(item => {
      const count = slot.items[item.id] || 0;
      return `
        <div class="menu-item ${count > 0 ? 'has-count' : ''}">
          <div>
            <div class="menu-item-name">${esc(item.name)}</div>
            <div class="menu-item-sub">
              ${fmtEUR(item.price)}
              ${count > 0 ? `<span class="price-sum">· ${fmtEUR(count * item.price)}</span>` : ''}
            </div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn dec" ${count === 0 ? 'disabled' : ''} onclick="osmicaActions.removeItem('${item.id}')">−</button>
            <div class="qty-count">${count}</div>
            <button class="qty-btn inc" onclick="osmicaActions.addItem('${item.id}')">+</button>
          </div>
        </div>
      `;
    }).join('')}
  `;
}

function renderCloseModal() {
  const { slot, paid } = state.closingSlot;
  const subtotal = slotTotal(slot);
  const paidNum = parseFloat(paid) || 0;
  const tip = Math.max(0, paidNum - subtotal);
  const orderedItems = Object.entries(slot.items).map(([id, qty]) => ({ ...MENU_BY_ID[id], qty })).filter(i => i.name);

  return `
    <div class="modal-backdrop" onclick="osmicaActions.cancelClose()">
      <div class="modal-sheet" onclick="event.stopPropagation()">
        <div class="receipt-header">
          <div class="receipt-brand">Osmica Grill House</div>
          <div class="receipt-slot">${esc(slot.name)}</div>
          <div class="receipt-meta">
            ${state.closingSlot.type === 'table' ? 'Za stolom' : 'Ponesi'} · 
            ${new Date().toLocaleTimeString("sr-Latn", { hour: "2-digit", minute: "2-digit" })}
          </div>
        </div>

        <div style="margin-bottom:1rem;">
          ${orderedItems.map(item => `
            <div class="receipt-item">
              <span><span class="receipt-qty">${item.qty}×</span>${esc(item.name)}</span>
              <span style="font-weight:600;">${fmtEUR(item.qty * item.price)}</span>
            </div>
          `).join('')}
        </div>

        <div class="subtotal-box">
          <span class="subtotal-label">Iznos računa</span>
          <span class="subtotal-value">${fmtEUR(subtotal)}</span>
        </div>

        <div style="margin-bottom:0.6rem;">
          <label class="form-label" style="color:var(--charcoal); font-weight:700; font-size:0.7rem;">Plaćeno (uključujući napojnicu)</label>
          <div class="paid-input-wrap">
            <input id="paid-input" type="number" step="0.01" inputmode="decimal" class="paid-input" value="${paid}" 
              oninput="osmicaActions.updatePaid(this.value)" />
            <span style="font-size:1.2rem; font-weight:700; color:var(--crimson);">€</span>
          </div>
        </div>

        <div id="tip-box" class="tip-box ${tip > 0 ? 'active' : ''}">
          <span class="tip-label">Napojnica</span>
          <span id="tip-value" class="tip-value">${fmtEUR(tip)}</span>
        </div>

        <div class="tip-quick">
          ${[0, 0.5, 1, 2].map(t => `
            <button class="tip-quick-btn" onclick="osmicaActions.setPaidByQuickTip(${t})">
              ${t === 0 ? 'Bez napojnice' : `+€${t}`}
            </button>
          `).join('')}
        </div>

        <div class="modal-actions">
          <button class="btn-cancel" onclick="osmicaActions.cancelClose()">Otkaži</button>
          <button class="btn-confirm" onclick="osmicaActions.confirmClose()"><span id="confirm-label">✓ Potvrdi — ${fmtEUR(paidNum)}</span></button>
        </div>
      </div>
    </div>
  `;
}

// ─── COSTS TAB ────────────────────────────────────────────────────────────
function renderCosts() {
  // ─── New unified purchase log (v5) ─────────────────────────────────────
  const step = state.purchaseStep;
  const f = state.purchaseForm;
  const isEditing = state.purchaseEditingId !== null;

  // Today's quick stats from purchase log (just for orientation)
  const today = todayISO();
  const todayPurchases = state.purchases.filter(p => p.date === today);
  const todayTotal = todayPurchases.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const todayRestoran = todayPurchases.filter(p => p.destination === "restoran" || p.destination === "oboje")
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const todayCatering = todayPurchases.filter(p => p.destination === "catering" || p.destination === "oboje")
    .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);

  // Group purchases by date for display
  const purchasesByDate = {};
  state.purchases.forEach(p => {
    if (!purchasesByDate[p.date]) purchasesByDate[p.date] = [];
    purchasesByDate[p.date].push(p);
  });
  const sortedDates = Object.keys(purchasesByDate).sort((a, b) => b.localeCompare(a));

  return `
    ${renderPurchaseEntryFlow(step, f, isEditing)}

    ${step === 0 ? `
      <div class="hero-card">
        <div class="day-summary-kicker" style="color:rgba(245,236,215,0.7); margin-bottom:0.3rem;">
          Danas · ${todayPurchases.length} ${todayPurchases.length === 1 ? 'nabavka' : 'nabavki'}
        </div>
        <div class="stat-grid cols-3">
          <div>
            <div class="stat-label" style="color:rgba(245,236,215,0.6);">Ukupno</div>
            <div class="stat-value" style="font-size:1.3rem;">${fmtEUR(todayTotal)}</div>
          </div>
          <div>
            <div class="stat-label" style="color:rgba(245,236,215,0.6);">Restoran</div>
            <div class="stat-value" style="font-size:1.1rem;">${fmtEUR(todayRestoran)}</div>
          </div>
          <div>
            <div class="stat-label" style="color:rgba(245,236,215,0.6);">Catering</div>
            <div class="stat-value" style="font-size:1.1rem; color:var(--gold);">${fmtEUR(todayCatering)}</div>
          </div>
        </div>
      </div>

      <button class="btn btn-primary" style="width:100%; padding:0.85rem; font-size:0.9rem; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:1rem;"
        onclick="osmicaActions.startAddPurchase()">+ Nova nabavka</button>

      ${sortedDates.length === 0 ? `
        <div class="card" style="text-align:center; color:#888; font-size:0.82rem; padding:1.5rem 1rem;">
          Nema unesenih nabavki. Tapni "Nova nabavka" da počneš.
        </div>
      ` : sortedDates.map(date => {
        const items = purchasesByDate[date];
        const dayTotal = items.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
        return `
          <div style="margin-bottom:1rem;">
            <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:0.4rem; padding:0 0.2rem;">
              <h3 style="font-family:'Playfair Display',Georgia,serif; font-size:0.78rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--crimson); margin:0; border-left:3px solid var(--crimson); padding-left:0.5rem;">${formatFullDate(date)}</h3>
              <div style="font-size:0.72rem; color:#666; font-weight:700;">${fmtEUR(dayTotal)}</div>
            </div>
            ${items.map(p => renderPurchaseRow(p)).join('')}
          </div>
        `;
      }).join('')}
    ` : ''}

    ${renderLegacyCostsBanner()}
  `;
}

function renderLegacyCostsBanner() {
  // Show a banner if there are any old-format day.costs entries with values
  const hasLegacy = Object.values(state.days).some(d => legacyCostsForDay(d) > 0);
  if (!hasLegacy) return '';
  return `
    <div style="margin-top:1.5rem; background:#FFFBEB; border:1px solid rgba(201,169,97,0.4); border-left:4px solid var(--gold); border-radius:6px; padding:0.7rem 0.9rem;">
      <div style="font-size:0.74rem; color:#92400E; font-weight:700; margin-bottom:0.2rem;">Stari unosi sačuvani</div>
      <div style="font-size:0.7rem; color:#444; line-height:1.5;">
        Imaš ranije unesene troškove iz prethodne verzije aplikacije. Oni su sačuvani i automatski uračunati u mjesečne i sedmične izvještaje na Dashboardu. Novi sistem nabavki počinje da radi od sad — sve nove troškove unosi ovde.
      </div>
    </div>
  `;
}

function renderPurchaseRow(p) {
  const cat = PURCHASE_CAT_BY_KEY[p.category];
  const typeLabels = { dnevna: "D", sedmicna: "S", jednokratna: "J" };
  const typeFullLabels = { dnevna: "Dnevna", sedmicna: "Sedmična", jednokratna: "Jednokratna" };
  const destLabels = { restoran: "Restoran", catering: "Catering", oboje: "Oboje" };
  const destColors = { restoran: "var(--crimson)", catering: "var(--gold)", oboje: "#6B7280" };
  const isBatch = p.type === "jednokratna";
  return `
    <div class="purchase-row ${isBatch ? 'batch' : ''}" onclick="osmicaActions.startEditPurchase('${p.id}')">
      <div class="purchase-row-icon">${cat?.icon || '•'}</div>
      <div class="purchase-row-main">
        <div class="purchase-row-title">
          <span class="purchase-row-cat">${cat?.label || p.category}</span>
          <span class="purchase-row-type-badge" title="${typeFullLabels[p.type]}">${typeLabels[p.type] || ''}</span>
          <span class="purchase-row-dest" style="color:${destColors[p.destination]};">${destLabels[p.destination]}</span>
        </div>
        ${p.notes ? `<div class="purchase-row-notes">${esc(p.notes)}</div>` : ''}
      </div>
      <div class="purchase-row-amount">${fmtEUR(p.amount)}</div>
      <button class="btn-xs delete" onclick="event.stopPropagation(); osmicaActions.deletePurchase('${p.id}')">✕</button>
    </div>
  `;
}

function renderPurchaseEntryFlow(step, f, isEditing) {
  if (step === 0) return '';

  // Step indicator
  const stepLabels = ["", "Iznos", "Kategorija", "Tip", "Destinacija"];
  const totalSteps = 4;
  const currentStep = Math.min(step, totalSteps);

  return `
    <div class="purchase-flow">
      <div class="purchase-flow-header">
        <button class="btn-back" onclick="osmicaActions.cancelPurchase()" style="background:rgba(0,0,0,0.06); border:1px solid #E5D9C0; color:var(--charcoal);">✕ Otkaži</button>
        <div class="purchase-flow-progress">
          ${[1, 2, 3, 4].map(s => `<span class="purchase-step-dot ${s <= currentStep ? 'done' : ''} ${s === currentStep ? 'active' : ''}"></span>`).join('')}
        </div>
        <div style="font-size:0.65rem; letter-spacing:0.12em; color:#888; text-transform:uppercase; font-weight:700;">${currentStep}/${totalSteps}</div>
      </div>

      ${step === 1 ? renderPurchaseStepAmount(f) : ''}
      ${step === 2 ? renderPurchaseStepCategory(f) : ''}
      ${step === 3 ? renderPurchaseStepType(f) : ''}
      ${step === 4 ? renderPurchaseStepDestination(f, isEditing) : ''}
    </div>
  `;
}

function renderPurchaseStepAmount(f) {
  return `
    <div class="purchase-step">
      <h2 class="purchase-step-title">Koliko si platio?</h2>
      <div class="purchase-amount-wrap">
        <input id="purchase-amount-input" type="number" step="0.01" inputmode="decimal" autofocus
          value="${f.amount}" placeholder="0.00"
          class="purchase-amount-input"
          oninput="osmicaActions.setPurchaseAmount(this.value)"
          onkeydown="if(event.key==='Enter') osmicaActions.goPurchaseStep2()" />
        <span class="purchase-amount-currency">€</span>
      </div>
      <button class="btn-confirm" style="width:100%; margin-top:1rem;" onclick="osmicaActions.goPurchaseStep2()">
        Dalje →
      </button>
    </div>
  `;
}

function renderPurchaseStepCategory(f) {
  return `
    <div class="purchase-step">
      <h2 class="purchase-step-title">Šta si kupio?</h2>
      <div class="purchase-step-sub">${fmtEUR(parseFloat(f.amount) || 0)}</div>
      <div class="purchase-cat-grid">
        ${PURCHASE_CATEGORIES.map(c => `
          <button class="purchase-cat-chip ${f.category === c.key ? 'active' : ''}" onclick="osmicaActions.setPurchaseCategory('${c.key}')">
            <span class="purchase-cat-chip-icon">${c.icon}</span>
            <span class="purchase-cat-chip-label">${c.label}</span>
          </button>
        `).join('')}
      </div>
      <button class="btn-cancel" style="width:100%; margin-top:0.75rem;" onclick="osmicaActions.goPurchaseStep(1)">← Nazad</button>
    </div>
  `;
}

function renderPurchaseStepType(f) {
  const cat = PURCHASE_CAT_BY_KEY[f.category];
  return `
    <div class="purchase-step">
      <h2 class="purchase-step-title">Koje vrste je nabavka?</h2>
      <div class="purchase-step-sub">${cat?.icon || ''} ${cat?.label || f.category} · ${fmtEUR(parseFloat(f.amount) || 0)}</div>
      <div class="purchase-type-list">
        ${PURCHASE_TYPES.map(t => `
          <button class="purchase-type-btn ${f.type === t.key ? 'active' : ''}" onclick="osmicaActions.setPurchaseType('${t.key}')">
            <div class="purchase-type-label">${t.label}</div>
            <div class="purchase-type-sub">${t.sub}</div>
          </button>
        `).join('')}
      </div>
      <button class="btn-cancel" style="width:100%; margin-top:0.75rem;" onclick="osmicaActions.goPurchaseStep(2)">← Nazad</button>
    </div>
  `;
}

function renderPurchaseStepDestination(f, isEditing) {
  const cat = PURCHASE_CAT_BY_KEY[f.category];
  return `
    <div class="purchase-step">
      <h2 class="purchase-step-title">${isEditing ? 'Izmijeni nabavku' : 'Za šta je nabavka?'}</h2>
      <div class="purchase-step-sub">${cat?.icon || ''} ${cat?.label || f.category} · ${fmtEUR(parseFloat(f.amount) || 0)}</div>

      <div class="purchase-dest-grid">
        ${PURCHASE_DESTINATIONS.map(d => `
          <button class="purchase-dest-btn ${f.destination === d.key ? 'active' : ''}" 
            style="${f.destination === d.key ? `background:${d.color}; color:white; border-color:${d.color};` : ''}"
            onclick="osmicaActions.setPurchaseDestination('${d.key}')">
            ${d.label}
          </button>
        `).join('')}
      </div>

      <div class="form-field" style="margin-top:0.75rem;">
        <label class="form-label">Datum</label>
        <input type="date" value="${f.date}" oninput="osmicaActions.setPurchaseField('date', this.value)" />
      </div>

      <div class="form-field">
        <label class="form-label">Bilješka (opciono)</label>
        <input type="text" value="${esc(f.notes)}" placeholder="npr. 3 paketa pomfrita, supermarket BP..."
          oninput="osmicaActions.setPurchaseField('notes', this.value)" />
      </div>

      <div style="display:flex; gap:0.4rem;">
        <button class="btn-cancel" style="flex:1;" onclick="osmicaActions.goPurchaseStep(3)">← Nazad</button>
        <button class="btn-confirm" style="flex:2;" onclick="osmicaActions.confirmPurchase()" 
          ${!f.destination ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
          ✓ ${isEditing ? 'Sačuvaj izmjenu' : 'Sačuvaj nabavku'}
        </button>
      </div>
    </div>
  `;
}

// ─── UTILITIES TAB ────────────────────────────────────────────────────────
function renderUtilities() {
  const month = state.monthView;
  const monthBills = state.utilities.filter(b => b.date.startsWith(month));
  const monthTotal = monthBills.reduce((s, b) => s + b.amount, 0);
  const byType = UTILITY_TYPES.map(t => ({
    ...t,
    total: monthBills.filter(b => b.type === t.key).reduce((s, b) => s + b.amount, 0),
  }));

  const f = state.utilityForm;

  return `
    <div class="hero-card">
      <div class="day-summary-kicker" style="color:rgba(245,236,215,0.7); margin-bottom:0.3rem;">Režije ovog mjeseca</div>
      <div class="playfair" style="font-size:1.8rem; font-weight:900; line-height:1; margin-bottom:0.6rem;">${fmtEUR(monthTotal)}</div>
      <div class="stat-grid cols-5" style="padding-top:0.6rem; border-top:1px solid rgba(245,236,215,0.2);">
        ${byType.map(t => `
          <div style="text-align:center;">
            <div style="font-size:0.9rem;">${t.icon}</div>
            <div class="playfair" style="font-size:0.8rem; font-weight:900;">${fmtEUR(t.total)}</div>
            <div style="font-size:0.52rem; opacity:0.6; letter-spacing:0.05em; text-transform:uppercase;">${t.label}</div>
          </div>
        `).join('')}
      </div>
    </div>

    ${!state.addingUtility ? `
      <button class="btn btn-primary" style="width:100%; padding:0.8rem; font-size:0.85rem; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:1rem;"
        onclick="osmicaActions.startAddUtility()">+ Unesi novi račun</button>
    ` : `
      <div style="background:white; border:2px solid var(--crimson); border-radius:8px; padding:1rem; margin-bottom:1rem;">
        <div style="font-size:0.7rem; letter-spacing:0.15em; color:var(--crimson); text-transform:uppercase; font-weight:700; margin-bottom:0.75rem;">Novi račun</div>

        <div class="util-type-grid">
          ${UTILITY_TYPES.map(t => `
            <button class="util-type-btn ${f.type === t.key ? 'active' : ''}" onclick="osmicaActions.setUtilityField('type', '${t.key}')">
              <span class="util-type-icon">${t.icon}</span>
              ${t.label}
            </button>
          `).join('')}
        </div>

        <div class="form-field">
          <label class="form-label">Iznos (€)</label>
          <input type="number" step="0.01" inputmode="decimal" autofocus value="${f.amount}" placeholder="0.00"
            oninput="osmicaActions.setUtilityField('amount', this.value)" />
        </div>

        <div class="form-field">
          <label class="form-label">Datum računa</label>
          <input type="date" value="${f.date}" oninput="osmicaActions.setUtilityField('date', this.value)" />
        </div>

        <div class="form-field">
          <label class="form-label">Bilješka (opciono)</label>
          <input type="text" value="${esc(f.notes)}" placeholder="npr. Račun za januar"
            oninput="osmicaActions.setUtilityField('notes', this.value)" />
        </div>

        <div style="display:flex; gap:0.4rem;">
          <button class="btn-cancel" style="flex:1;" onclick="osmicaActions.cancelAddUtility()">Otkaži</button>
          <button class="btn-confirm" style="flex:2;" onclick="osmicaActions.saveUtility()">✓ Sačuvaj</button>
        </div>
      </div>
    `}

    <div>
      <h3 class="card-title">Unešeni računi (${state.utilities.length})</h3>
      ${state.utilities.length === 0 ? `
        <div class="card" style="text-align:center; color:#888; font-size:0.82rem; padding:1.5rem 1rem;">
          Nema unešenih računa. Unesi prvi kada stigne.
        </div>
      ` : state.utilities.map(b => {
        const typ = UTILITY_TYPES.find(t => t.key === b.type);
        return `
          <div class="util-bill">
            <div class="util-bill-main">
              <span class="util-bill-icon">${typ?.icon || '•'}</span>
              <div style="min-width:0;">
                <div class="util-bill-label">${typ?.label || b.type}</div>
                <div class="util-bill-meta">
                  ${new Date(b.date).toLocaleDateString("sr-Latn", { day: "numeric", month: "short", year: "numeric" })}
                  ${b.notes ? ` · ${esc(b.notes)}` : ''}
                </div>
              </div>
            </div>
            <div class="util-bill-right">
              <div class="util-bill-amount">${fmtEUR(b.amount)}</div>
              <button class="btn-xs delete" onclick="osmicaActions.deleteUtilityBill('${b.id}')">✕</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────
function renderCatering() {
  const c = computeCateringAnalytics(state.catering, state.monthView, state.purchases);
  const editing = state.cateringEditingId;
  const f = state.cateringForm;
  const isNew = editing === "new";

  return `
    <div class="hero-card">
      <div class="day-summary-kicker" style="color:rgba(245,236,215,0.7); margin-bottom:0.5rem;">
        Catering · ${monthLabel(state.monthView)} · ${c.eventCount} ${c.eventCount === 1 ? 'event' : 'eventa'}
      </div>
      <div class="hero-metrics">
        <div>
          <div class="hero-metric-large-label">Prihod</div>
          <div class="hero-metric-large-value">${fmtEUR(c.totalRevenue)}</div>
        </div>
        <div>
          <div class="hero-metric-large-label">Zarada</div>
          <div class="hero-metric-large-value ${c.profit < 0 ? 'negative' : ''}">${fmtEUR(c.profit)}</div>
        </div>
      </div>
      <div class="hero-metrics-row" style="grid-template-columns: repeat(4, 1fr);">
        <div><div class="hero-metric-small-label">Marža</div><div class="hero-metric-small-value">${c.margin.toFixed(0)}%</div></div>
        <div><div class="hero-metric-small-label">Namirnice</div><div class="hero-metric-small-value">${fmtEUR(c.totalGroceries)}</div></div>
        <div><div class="hero-metric-small-label">Dnevnice</div><div class="hero-metric-small-value">${fmtEUR(c.totalDnevnice)}</div></div>
        <div><div class="hero-metric-small-label">Prosjek</div><div class="hero-metric-small-value">${fmtEUR(c.avgEventRevenue)}</div></div>
      </div>
    </div>

    ${editing ? `
      <div style="background:white; border:2px solid var(--crimson); border-radius:8px; padding:1rem; margin-bottom:1rem;">
        <div style="font-size:0.7rem; letter-spacing:0.15em; color:var(--crimson); text-transform:uppercase; font-weight:700; margin-bottom:0.75rem;">
          ${isNew ? 'Novi catering' : 'Izmijeni catering'}
        </div>

        <div class="form-field">
          <label class="form-label">Naziv događaja (opciono)</label>
          <input type="text" value="${esc(f.eventName)}" placeholder="npr. Rođendan Marko, Firma X..."
            oninput="osmicaActions.setCateringField('eventName', this.value)" />
        </div>

        <div class="form-field">
          <label class="form-label">Datum</label>
          <input type="date" value="${f.date}" oninput="osmicaActions.setCateringField('date', this.value)" />
        </div>

        <div class="form-field">
          <label class="form-label">Prihod (€) — opciono ako ti event još nije plaćen</label>
          <input type="number" step="0.01" inputmode="decimal" value="${f.revenue}" placeholder="0.00"
            oninput="osmicaActions.setCateringField('revenue', this.value)" />
        </div>

        <div class="form-field">
          <label class="form-label">Dnevnice (€) — naknada za pomoć</label>
          <input type="number" step="0.01" inputmode="decimal" value="${f.dnevnice}" placeholder="0.00"
            oninput="osmicaActions.setCateringField('dnevnice', this.value)" />
        </div>

        <div style="font-size:0.7rem; color:#888; padding:0.5rem 0.6rem; background:var(--light-cream); border-radius:4px; margin-bottom:0.6rem; line-height:1.5;">
          💡 Trošak namirnica za catering unosi se u <strong>Troškovi</strong> tab kao nova nabavka označena <strong>Catering</strong> ili <strong>Oboje</strong>.
        </div>

        <div class="form-field">
          <label class="form-label">Bilješke (opciono)</label>
          <input type="text" value="${esc(f.notes)}" placeholder="Detalji o eventu..."
            oninput="osmicaActions.setCateringField('notes', this.value)" />
        </div>

        <div style="display:flex; gap:0.4rem;">
          <button class="btn-cancel" style="flex:1;" onclick="osmicaActions.cancelCateringForm()">Otkaži</button>
          <button class="btn-confirm" style="flex:2;" onclick="osmicaActions.saveCateringEvent()">✓ Sačuvaj</button>
        </div>
      </div>
    ` : `
      <button class="btn btn-primary" style="width:100%; padding:0.8rem; font-size:0.85rem; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:1rem;"
        onclick="osmicaActions.startAddCatering()">+ Novi catering event</button>
    `}

    <div>
      <h3 class="card-title">Eventi ovog mjeseca (${c.eventCount})</h3>
      ${c.eventCount === 0 ? `
        <div class="card" style="text-align:center; color:#888; font-size:0.82rem; padding:1.5rem 1rem;">
          Nema cateringa za ovaj mjesec.
        </div>
      ` : c.monthEvents.map(e => {
        const cost = (parseFloat(e.groceries) || 0) + (parseFloat(e.dnevnice) || 0);
        const profit = (parseFloat(e.revenue) || 0) - cost;
        const margin = e.revenue > 0 ? (profit / e.revenue) * 100 : 0;
        return `
          <div class="catering-event">
            <div class="catering-event-header">
              <div style="min-width:0; flex:1;">
                <div class="catering-event-name">${esc(e.eventName || "Bez naziva")}</div>
                <div class="catering-event-meta">
                  ${new Date(e.date).toLocaleDateString("sr-Latn", { day: "numeric", month: "short", year: "numeric" })}
                  ${e.notes ? ` · ${esc(e.notes)}` : ''}
                </div>
              </div>
              <div class="catering-event-actions">
                <button class="btn-xs" onclick="osmicaActions.startEditCatering('${e.id}')">Izmijeni</button>
                <button class="btn-xs delete" onclick="osmicaActions.deleteCateringEvent('${e.id}')">✕</button>
              </div>
            </div>
            <div class="catering-event-stats">
              <div><span style="color:#888;">Prihod: </span><strong>${fmtEUR(e.revenue || 0)}</strong></div>
              <div><span style="color:#888;">Namirnice: </span><strong>${fmtEUR(e.groceries || 0)}</strong></div>
              <div><span style="color:#888;">Dnevnice: </span><strong>${fmtEUR(e.dnevnice || 0)}</strong></div>
              <div><strong style="color:${profit >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtEUR(profit)}</strong> <span style="color:#888;">(${margin.toFixed(0)}%)</span></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    ${state.catering.filter(e => !e.date.startsWith(state.monthView)).length > 0 ? `
      <h3 class="card-title" style="margin-top:1.5rem;">Svi prošli eventi (${state.catering.filter(e => !e.date.startsWith(state.monthView)).length})</h3>
      ${state.catering.filter(e => !e.date.startsWith(state.monthView)).map(e => {
        const cost = (parseFloat(e.groceries) || 0) + (parseFloat(e.dnevnice) || 0);
        const profit = (parseFloat(e.revenue) || 0) - cost;
        return `
          <div class="catering-event past">
            <div class="catering-event-header">
              <div style="min-width:0; flex:1;">
                <div class="catering-event-name">${esc(e.eventName || "Bez naziva")}</div>
                <div class="catering-event-meta">
                  ${new Date(e.date).toLocaleDateString("sr-Latn", { day: "numeric", month: "short", year: "numeric" })}
                </div>
              </div>
              <div class="catering-event-actions">
                <button class="btn-xs" onclick="osmicaActions.startEditCatering('${e.id}')">Izmijeni</button>
                <button class="btn-xs delete" onclick="osmicaActions.deleteCateringEvent('${e.id}')">✕</button>
              </div>
            </div>
            <div class="catering-event-stats">
              <div><span style="color:#888;">Prihod: </span><strong>${fmtEUR(e.revenue || 0)}</strong></div>
              <div><span style="color:#888;">Trošak: </span><strong>${fmtEUR(cost)}</strong></div>
              <div></div>
              <div><strong style="color:${profit >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtEUR(profit)}</strong></div>
            </div>
          </div>
        `;
      }).join('')}
    ` : ''}
  `;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────
function renderDashboard() {
  const a = computeAnalytics(state.days, state.utilities, state.monthView, state.purchases);
  const cat = computeCateringAnalytics(state.catering, state.monthView, state.purchases);
  const pa = computePurchaseAnalytics(state.purchases, state.days, state.monthView, state.weekView);

  return `
    <div class="hero-card">
      <div class="day-summary-kicker" style="color:rgba(245,236,215,0.7); margin-bottom:0.5rem;">
        ${monthLabel(state.monthView)} · ${a.daysLogged} ${a.daysLogged === 1 ? 'dan' : 'dana'}
      </div>
      <div class="hero-metrics">
        <div>
          <div class="hero-metric-large-label">Ukupan promet</div>
          <div class="hero-metric-large-value">${fmtEUR(a.totalRevenue)}</div>
        </div>
        <div>
          <div class="hero-metric-large-label">Neto zarada</div>
          <div class="hero-metric-large-value ${a.netProfit < 0 ? 'negative' : ''}">${fmtEUR(a.netProfit)}</div>
        </div>
      </div>
      <div class="hero-metrics-row" style="grid-template-columns: repeat(4, 1fr);">
        <div><div class="hero-metric-small-label">Marža</div><div class="hero-metric-small-value">${a.netMargin.toFixed(0)}%</div></div>
        <div><div class="hero-metric-small-label">Prosjek/dan</div><div class="hero-metric-small-value">${fmtEUR(a.avgDailyRevenue)}</div></div>
        <div><div class="hero-metric-small-label">Napojnice</div><div class="hero-metric-small-value">${fmtEUR(a.totalTips)}</div></div>
        <div><div class="hero-metric-small-label">Narudžbi</div><div class="hero-metric-small-value">${a.totalOrders}</div></div>
      </div>
    </div>

    ${renderWeeklyCard(pa)}
    ${renderDailyEstimateCard(pa)}
    ${renderBreakEven(a)}
    ${renderCombinedTotal(a, cat)}
    ${renderCateringSummary(cat)}
    ${renderChartCard("Raspodjela troškova", renderCostBreakdownNew(pa, cat))}
    ${renderChartCard("Za stolom vs. Ponesi", renderInHouseVsTakeaway(a))}
    ${renderChartCard("Dnevni promet — trend", renderRevenueChart(a.monthDays))}
    ${renderChartCard("Dnevna zarada (profit)", renderProfitChart(a.monthDays))}
    ${renderChartCard("Top 10 — najzarađenija jela", renderTopItems(a))}
    ${renderChartCard("Sezonska prognoza (Jun–Avgust)", renderForecast(a))}
  `;
}

function renderWeeklyCard(pa) {
  const dayNames = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub"];
  const maxRev = Math.max(...pa.weekDayBreakdown.map(d => Math.max(d.revenue, d.cost)), 1);
  return `
    <div class="card" style="border:2px solid var(--crimson); background:linear-gradient(135deg, white 0%, #FFFAF0 100%);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.7rem;">
        <h3 class="card-title" style="margin:0; padding-left:0.55rem; border-left:3px solid var(--crimson);">Sedmica</h3>
        <div style="display:flex; align-items:center; gap:0.3rem;">
          <button class="btn-xs" onclick="osmicaActions.weekShift(-1)">←</button>
          <span style="font-size:0.7rem; color:#666; font-weight:600; min-width:140px; text-align:center;">${fmtWeekLabel(pa.weekStart)}</span>
          <button class="btn-xs" onclick="osmicaActions.weekShift(1)">→</button>
        </div>
      </div>

      <div class="stat-grid cols-3" style="margin-bottom:0.8rem;">
        <div>
          <div class="stat-label">Promet</div>
          <div class="stat-value" style="color:var(--charcoal); font-size:1.3rem;">${fmtEUR(pa.weekRevenue)}</div>
        </div>
        <div>
          <div class="stat-label">Troškovi</div>
          <div class="stat-value" style="color:var(--red); font-size:1.3rem;">${fmtEUR(pa.weekTotalRestoCosts)}</div>
        </div>
        <div>
          <div class="stat-label">Zarada</div>
          <div class="stat-value" style="color:${pa.weekProfit >= 0 ? 'var(--green)' : 'var(--red)'}; font-size:1.3rem;">${fmtEUR(pa.weekProfit)}</div>
          <div class="stat-sub">${pa.weekMargin.toFixed(0)}%</div>
        </div>
      </div>

      <div style="font-size:0.6rem; letter-spacing:0.1em; color:#888; text-transform:uppercase; margin-bottom:0.4rem;">Dan po dan</div>
      <div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:0.3rem;">
        ${pa.weekDayBreakdown.map((d, i) => {
          const revH = Math.max(2, (d.revenue / maxRev) * 50);
          const costH = Math.max(2, (d.cost / maxRev) * 50);
          return `
            <div style="display:flex; flex-direction:column; align-items:center; gap:0.25rem; position:relative;">
              <div style="display:flex; align-items:flex-end; gap:2px; height:55px;">
                <div style="width:9px; height:${revH}px; background:var(--green); border-radius:1px;" title="Promet: ${fmtEUR(d.revenue)}"></div>
                <div style="width:9px; height:${costH}px; background:var(--red); border-radius:1px;" title="Trošak: ${fmtEUR(d.cost)}"></div>
              </div>
              <div style="font-size:0.6rem; color:${d.profit >= 0 ? 'var(--green)' : 'var(--red)'}; font-weight:700;">${dayNames[i]}</div>
              ${d.hasBatch ? `<div style="position:absolute; top:-2px; right:0; font-size:0.6rem;" title="Velika nabavka tog dana">⚡</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
      <div style="display:flex; gap:1rem; font-size:0.62rem; color:#888; margin-top:0.5rem; justify-content:center;">
        <span><span style="display:inline-block; width:8px; height:8px; background:var(--green); margin-right:0.2rem; vertical-align:middle;"></span>Promet</span>
        <span><span style="display:inline-block; width:8px; height:8px; background:var(--red); margin-right:0.2rem; vertical-align:middle;"></span>Trošak</span>
        <span>⚡ Velika nabavka</span>
      </div>
    </div>
  `;
}

function renderDailyEstimateCard(pa) {
  return `
    <div class="card" style="border-color:#E5D9C0;">
      <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:0.5rem;">
        <h3 class="card-title" style="margin:0; padding-left:0.55rem; border-left:3px solid #888;">Današnja procjena</h3>
        <div style="font-size:0.62rem; color:#888; font-style:italic;">samo dnevne nabavke</div>
      </div>
      <div class="stat-grid cols-3">
        <div><div class="stat-label">Promet</div><div class="stat-value">${fmtEUR(pa.todayRevenue)}</div></div>
        <div><div class="stat-label">Dnevni troškovi</div><div class="stat-value" style="color:var(--red);">${fmtEUR(pa.todayDailyCost + pa.todayLegacy)}</div></div>
        <div><div class="stat-label">Procjena zarade</div><div class="stat-value" style="color:${pa.todayEstProfit >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtEUR(pa.todayEstProfit)}</div><div class="stat-sub">${pa.todayEstMargin.toFixed(0)}%</div></div>
      </div>
      <div style="font-size:0.65rem; color:#999; margin-top:0.5rem; padding-top:0.4rem; border-top:1px solid #F0F0F0; line-height:1.5;">
        Sedmične i jednokratne nabavke nisu uključene u dnevnu procjenu. Pravi pokazatelj zdravlja biznisa je sedmična zarada iznad.
      </div>
    </div>
  `;
}

function renderCostBreakdownNew(pa, cat) {
  // Top-level: restaurant total vs catering total (with drilldown)
  const restoTotal = pa.monthRestoranTotal + pa.legacyMonthCosts;
  const cateringTotal = pa.monthCateringTotal + (cat.eventGroceries || 0);
  const total = restoTotal + cateringTotal;
  if (total === 0) return '<div class="empty">Nema unesenih troškova ovog mjeseca</div>';

  const expanded = state.dashboardCostExpanded;
  const restoPct = (restoTotal / total) * 100;
  const cateringPct = (cateringTotal / total) * 100;

  return `
    <div style="font-size:0.65rem; color:#888; margin-bottom:0.5rem; font-style:italic;">Tapni traku za detalje po kategoriji</div>
    <div style="display:flex; flex-direction:column; gap:0.5rem;">
      <div class="cost-bucket ${expanded === 'restoran' ? 'expanded' : ''}" onclick="osmicaActions.toggleCostDrilldown('restoran')">
        <div class="cost-bucket-header">
          <div>
            <div class="cost-bucket-label" style="color:var(--crimson);">Restoran</div>
            <div class="cost-bucket-sub">${restoPct.toFixed(0)}% troškova</div>
          </div>
          <div class="cost-bucket-amount" style="color:var(--crimson);">${fmtEUR(restoTotal)}</div>
        </div>
        <div class="cost-bucket-bar">
          <div class="cost-bucket-fill" style="width:${restoPct}%; background:var(--crimson);"></div>
        </div>
        ${expanded === 'restoran' ? renderCategoryBreakdown(pa.restoranByCategory, pa.legacyMonthCosts, 'restoran') : ''}
      </div>

      <div class="cost-bucket ${expanded === 'catering' ? 'expanded' : ''}" onclick="osmicaActions.toggleCostDrilldown('catering')">
        <div class="cost-bucket-header">
          <div>
            <div class="cost-bucket-label" style="color:#92400E;">Catering</div>
            <div class="cost-bucket-sub">${cateringPct.toFixed(0)}% troškova</div>
          </div>
          <div class="cost-bucket-amount" style="color:#92400E;">${fmtEUR(cateringTotal)}</div>
        </div>
        <div class="cost-bucket-bar">
          <div class="cost-bucket-fill" style="width:${cateringPct}%; background:var(--gold);"></div>
        </div>
        ${expanded === 'catering' ? renderCategoryBreakdown(pa.cateringByCategory, cat.eventGroceries || 0, 'catering') : ''}
      </div>
    </div>
    ${pa.monthOboje > 0 ? `<div style="font-size:0.65rem; color:#888; margin-top:0.5rem; padding-top:0.4rem; border-top:1px dotted #DDD;">Nabavke označene kao "Oboje" (${fmtEUR(pa.monthOboje)}) uračunate su u oba kanala.</div>` : ''}
  `;
}

function renderCategoryBreakdown(byCategoryMap, legacyAmount, scope) {
  const entries = Object.entries(byCategoryMap)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  if (legacyAmount > 0 && scope === 'restoran') {
    entries.push(['_legacy', legacyAmount]);
  }
  if (entries.length === 0) return `<div style="padding:0.5rem 0; font-size:0.7rem; color:#888; font-style:italic;">Nema podataka</div>`;
  const max = entries[0][1];
  return `
    <div class="cost-cat-list" onclick="event.stopPropagation()">
      ${entries.map(([key, val]) => {
        const cat = key === '_legacy'
          ? { label: "Stari unosi (kompatibilnost)", icon: "📋" }
          : PURCHASE_CAT_BY_KEY[key] || { label: key, icon: "•" };
        return `
          <div class="cost-cat-row">
            <div class="cost-cat-label"><span style="margin-right:0.3rem;">${cat.icon}</span>${cat.label}</div>
            <div class="cost-cat-bar"><div class="cost-cat-fill" style="width:${(val/max)*100}%;"></div></div>
            <div class="cost-cat-amount">${fmtEUR(val)}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderCombinedTotal(a, cat) {
  // Combined view: restaurant + catering
  const totalRevenue = a.totalRevenue + cat.totalRevenue;
  const totalCosts = a.totalVarCost + a.fixedAllocated + cat.totalCost;
  const totalProfit = a.netProfit + cat.profit;
  const totalMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;
  if (cat.totalRevenue === 0 && cat.totalCost === 0) return ''; // hide if no catering data
  return `
    <div class="card" style="border-color: var(--gold); border-width:2px;">
      <h3 class="card-title" style="color:#92400E; border-left-color:var(--gold);">Ukupno (restoran + catering)</h3>
      <div class="stat-grid cols-3" style="margin-bottom:0.6rem;">
        <div>
          <div class="stat-label">Ukupan prihod</div>
          <div class="stat-value" style="color:var(--charcoal); font-size:1.3rem;">${fmtEUR(totalRevenue)}</div>
        </div>
        <div>
          <div class="stat-label">Ukupni troškovi</div>
          <div class="stat-value" style="color:var(--red); font-size:1.3rem;">${fmtEUR(totalCosts)}</div>
        </div>
        <div>
          <div class="stat-label">Neto zarada</div>
          <div class="stat-value" style="color:${totalProfit >= 0 ? 'var(--green)' : 'var(--red)'}; font-size:1.3rem;">${fmtEUR(totalProfit)}</div>
          <div class="stat-sub">${totalMargin.toFixed(0)}% marža</div>
        </div>
      </div>
      <div style="font-size:0.68rem; color:#888; padding-top:0.5rem; border-top:1px solid #F0F0F0; line-height:1.5;">
        Restoran: ${fmtEUR(a.totalRevenue)} prihod · ${fmtEUR(a.netProfit)} zarada<br/>
        Catering: ${fmtEUR(cat.totalRevenue)} prihod · ${fmtEUR(cat.profit)} zarada (${cat.eventCount} ${cat.eventCount === 1 ? 'event' : 'eventa'})
      </div>
    </div>
  `;
}

function renderCateringSummary(cat) {
  if (cat.eventCount === 0) return '';
  const costRatio = cat.totalRevenue > 0 ? (cat.totalCost / cat.totalRevenue) * 100 : 0;
  return `
    <div class="card">
      <h3 class="card-title">Catering ovog mjeseca</h3>
      <div class="stat-grid cols-4" style="margin-bottom:0.5rem;">
        <div><div class="stat-label">Eventi</div><div class="stat-value">${cat.eventCount}</div></div>
        <div><div class="stat-label">Prihod</div><div class="stat-value" style="color:var(--charcoal);">${fmtEUR(cat.totalRevenue)}</div></div>
        <div><div class="stat-label">Trošak</div><div class="stat-value" style="color:var(--red);">${fmtEUR(cat.totalCost)}</div></div>
        <div><div class="stat-label">Zarada</div><div class="stat-value" style="color:${cat.profit >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtEUR(cat.profit)}</div><div class="stat-sub">${cat.margin.toFixed(0)}%</div></div>
      </div>
      <div style="font-size:0.68rem; color:#888; padding-top:0.5rem; border-top:1px solid #F0F0F0;">
        Namirnice: ${fmtEUR(cat.totalGroceries)} · Dnevnice: ${fmtEUR(cat.totalDnevnice)} · Trošak/Prihod: ${costRatio.toFixed(0)}%
      </div>
    </div>
  `;
}

function renderChartCard(title, content) {
  return `<div class="card"><h3 class="card-title">${title}</h3>${content}</div>`;
}

function renderBreakEven(a) {
  const varRatio = a.totalRevenue > 0 ? a.totalVarCost / a.totalRevenue : 0.4;
  const cmRatio = 1 - varRatio;
  const fixedThisMonth = FIXED_RENT + a.utilitiesThisMonth;
  const monthlyBE = cmRatio > 0 ? fixedThisMonth / cmRatio : 0;
  const dailyBE = monthlyBE / OPERATING_DAYS;
  const progressPct = monthlyBE > 0 ? Math.min(100, (a.totalRevenue / monthlyBE) * 100) : 0;
  const hit = a.totalRevenue >= monthlyBE && monthlyBE > 0;

  return `
    <div class="breakeven-card ${hit ? 'hit' : ''}">
      <div class="breakeven-header">
        <div class="breakeven-title">Tačka pokrića</div>
        <div style="font-size:0.7rem; color:#888;">${progressPct.toFixed(0)}%</div>
      </div>
      <div class="breakeven-stats">
        <div>
          <div class="breakeven-stat-label">Potrebno mjesečno</div>
          <div class="breakeven-stat-value">${fmtEUR(monthlyBE)}</div>
        </div>
        <div>
          <div class="breakeven-stat-label">Dnevno (${OPERATING_DAYS} dana)</div>
          <div class="breakeven-stat-value">${fmtEUR(dailyBE)}</div>
        </div>
      </div>
      <div class="progress-bar">
        <div class="progress-fill ${hit ? 'hit' : ''}" style="width:${progressPct}%;"></div>
      </div>
      <div class="breakeven-msg">
        ${hit ? `✓ Pokriven! Svaki € iznad je čista zarada.` : `Treba još ${fmtEUR(monthlyBE - a.totalRevenue)} za pokrivanje fiksnih troškova.`}
      </div>
      <div class="breakeven-footer">
        Kirija: €${FIXED_RENT} · Režije ovog mjeseca: ${fmtEUR(a.utilitiesThisMonth)} · Var. trošak: ${(varRatio * 100).toFixed(0)}% prometa
      </div>
    </div>
  `;
}

function renderInHouseVsTakeaway(a) {
  const total = a.inHouseRevenue + a.takeawayRevenue;
  if (total === 0) return '<div class="empty">Nema zatvorenih narudžbi ovog mjeseca</div>';
  const inPct = (a.inHouseRevenue / total) * 100;
  return `
    <div class="split-bar">
      <div class="split-inhouse" style="width:${inPct}%;">${inPct >= 15 ? inPct.toFixed(0) + '%' : ''}</div>
      <div class="split-takeaway" style="width:${100 - inPct}%;">${100 - inPct >= 15 ? (100 - inPct).toFixed(0) + '%' : ''}</div>
    </div>
    <div class="split-stats">
      <div class="split-stat inhouse">
        <div class="split-stat-label">Za stolom</div>
        <div class="split-stat-value">${fmtEUR(a.inHouseRevenue)}</div>
        <div class="split-stat-sub">${a.inHouseOrders} narudžbi</div>
      </div>
      <div class="split-stat takeaway">
        <div class="split-stat-label">Ponesi</div>
        <div class="split-stat-value">${fmtEUR(a.takeawayRevenue)}</div>
        <div class="split-stat-sub">${a.takeawayOrders} narudžbi</div>
      </div>
    </div>
  `;
}

function renderRevenueChart(days) {
  if (days.length === 0) return '<div class="empty">Nema podataka za ovaj mjesec</div>';
  const maxR = Math.max(...days.map(d => d.revenue), 1);
  const W = 320, H = 140, P = 20;
  const pts = days.map((d, i) => ({
    x: P + (i / Math.max(days.length - 1, 1)) * (W - 2 * P),
    y: H - P - (d.revenue / maxR) * (H - 2 * P),
  }));
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${path} L ${pts[pts.length - 1].x} ${H - P} L ${pts[0].x} ${H - P} Z`;
  const avgs = pts.map((p, i) => {
    const slice = days.slice(Math.max(0, i - 6), i + 1);
    const avg = slice.reduce((s, d) => s + d.revenue, 0) / slice.length;
    return { x: p.x, y: H - P - (avg / maxR) * (H - 2 * P) };
  });
  const avgPath = avgs.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return `
    <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
      ${[0.25, 0.5, 0.75].map(t => `<line x1="${P}" x2="${W - P}" y1="${P + t * (H - 2 * P)}" y2="${P + t * (H - 2 * P)}" stroke="#F0E8D4" stroke-width="1" stroke-dasharray="2 3" />`).join('')}
      <path d="${area}" fill="#8B1A1A" opacity="0.12" />
      <path d="${path}" fill="none" stroke="#8B1A1A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${avgPath}" fill="none" stroke="#C9A961" stroke-width="1.5" stroke-dasharray="3 3" />
      ${pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="#8B1A1A" />`).join('')}
      <text x="4" y="${P + 3}" font-size="8" fill="#888">${fmtEUR(maxR)}</text>
      <text x="4" y="${H - P + 3}" font-size="8" fill="#888">€0</text>
    </svg>
    <div class="chart-legend">
      <span class="legend-item"><span class="legend-dot" style="background:#8B1A1A;"></span>Dnevni promet</span>
      <span class="legend-item"><span class="legend-dot dashed" style="color:#C9A961;"></span>7-dnevni prosjek</span>
    </div>
  `;
}

function renderProfitChart(days) {
  if (days.length === 0) return '<div class="empty">Nema podataka</div>';
  const maxAbs = Math.max(...days.map(d => Math.abs(d.profit)), 1);
  const W = 320, H = 120, P = 20;
  const barW = (W - 2 * P) / days.length * 0.7;
  const gap = (W - 2 * P) / days.length;
  const zeroY = H / 2;
  return `
    <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
      <line x1="${P}" x2="${W - P}" y1="${zeroY}" y2="${zeroY}" stroke="#DDD" stroke-width="1" />
      ${days.map((d, i) => {
        const x = P + i * gap + gap / 2 - barW / 2;
        const h = (Math.abs(d.profit) / maxAbs) * (H / 2 - P);
        const y = d.profit >= 0 ? zeroY - h : zeroY;
        const color = d.profit >= 0 ? '#2D5F3F' : '#A83232';
        return `<rect x="${x}" y="${y}" width="${barW}" height="${h}" fill="${color}" rx="1" />`;
      }).join('')}
      <text x="4" y="${P + 3}" font-size="8" fill="#888">+${fmtEUR(maxAbs)}</text>
      <text x="4" y="${H - P + 3}" font-size="8" fill="#888">-${fmtEUR(maxAbs)}</text>
    </svg>
    <div class="chart-legend">
      <span class="legend-item"><span class="legend-dot" style="background:#2D5F3F;"></span>Zarada</span>
      <span class="legend-item"><span class="legend-dot" style="background:#A83232;"></span>Gubitak</span>
    </div>
  `;
}

function renderTopItems(a) {
  const top = a.itemRevenue.slice(0, 10);
  if (top.length === 0) return '<div class="empty">Nema prodaja</div>';
  const max = top[0].revenue;
  return top.map((item, i) => `
    <div class="top-item">
      <div class="top-item-header">
        <span><span class="top-item-rank">${i + 1}.</span>${esc(item.name)}</span>
        <span style="color:#666; font-weight:700;">${fmtEUR(item.revenue)} · ${item.qty}×</span>
      </div>
      <div class="top-item-bar">
        <div class="top-item-fill" style="width:${(item.revenue / max) * 100}%;"></div>
      </div>
    </div>
  `).join('');
}

function renderCostBreakdown(a) {
  const c = a.costBreakdown;
  const total = c.meat + c.produce + c.bakery + c.drinks + c.supplies + c.other;
  if (total === 0) return '<div class="empty">Nema unesenih troškova</div>';
  const items = [
    { key: "meat", label: "Meso", val: c.meat, color: "#8B1A1A" },
    { key: "produce", label: "Povrće/ostalo", val: c.produce, color: "#2D5F3F" },
    { key: "bakery", label: "Hljeb", val: c.bakery, color: "#D97706" },
    { key: "drinks", label: "Napici", val: c.drinks, color: "#3B82F6" },
    { key: "supplies", label: "Potrošni", val: c.supplies, color: "#C9A961" },
    { key: "other", label: "Ostalo", val: c.other, color: "#6B7280" },
  ].filter(i => i.val > 0).sort((a, b) => b.val - a.val);
  return `
    <div class="stacked-bar">
      ${items.map(i => `<div style="width:${(i.val / total) * 100}%; background:${i.color};" title="${i.label}: ${fmtEUR(i.val)}"></div>`).join('')}
    </div>
    ${items.map(i => `
      <div class="cost-legend-row">
        <span><span class="cost-legend-swatch" style="background:${i.color};"></span>${i.label}</span>
        <span style="color:#666; font-weight:600;">${fmtEUR(i.val)} · ${((i.val / total) * 100).toFixed(0)}%</span>
      </div>
    `).join('')}
  `;
}

function renderForecast(a) {
  const currentAvg = a.avgDailyRevenue || 150;
  const summerDaily = currentAvg * 2;
  const summerMonthly = summerDaily * OPERATING_DAYS;
  const varRatio = a.totalRevenue > 0 ? a.totalVarCost / a.totalRevenue : 0.4;
  const avgUtilities = a.utilitiesThisMonth || 250;
  const summerProfit = summerMonthly - FIXED_RENT - avgUtilities - (summerMonthly * varRatio);
  return `
    <div class="forecast-grid">
      <div class="forecast-box current">
        <div class="forecast-label">Trenutno</div>
        <div class="forecast-value">${fmtEUR(currentAvg)}</div>
        <div class="forecast-sub">prosjek/dan</div>
      </div>
      <div class="forecast-box summer">
        <div class="forecast-label">Jun–Avg</div>
        <div class="forecast-value">${fmtEUR(summerDaily)}</div>
        <div class="forecast-sub">prognoza/dan</div>
      </div>
    </div>
    <div class="forecast-note">
      <strong>Projekcija ljetnjeg mjeseca:</strong><br/>
      Promet ~<strong>${fmtEUR(summerMonthly)}</strong> · Zarada ~<strong style="color:var(--green);">${fmtEUR(summerProfit)}</strong>
      <div class="forecast-note-sub">
        Baza: 2× ljetnji multiplikator, trenutna stopa var. troškova (${(varRatio * 100).toFixed(0)}%), ovomjesečne režije.
      </div>
    </div>
  `;
}

// ─── INSIGHTS ─────────────────────────────────────────────────────────────
function renderInsightsTab() {
  const a = computeAnalytics(state.days, state.utilities, state.monthView, state.purchases);
  if (a.daysLogged < INSIGHT_MIN_DAYS) {
    return `<div class="card" style="text-align:center; padding:2rem 1rem;">
      <div style="font-size:2rem; margin-bottom:0.5rem;">📊</div>
      <div style="font-size:0.85rem; color:#666; font-weight:600;">
        Unesi ${INSIGHT_MIN_DAYS - a.daysLogged} ${INSIGHT_MIN_DAYS - a.daysLogged === 1 ? 'dan još' : 'dana još'} za preporuke
      </div>
      <div style="font-size:0.7rem; color:#999; margin-top:0.3rem;">
        Trenutno: ${a.daysLogged}/${INSIGHT_MIN_DAYS} dana
      </div>
    </div>`;
  }
  const insights = generateInsights(a, state.days, state.monthView, computeCateringAnalytics(state.catering, state.monthView, state.purchases));
  if (insights.length === 0) {
    return `<div class="card" style="background:var(--light-cream); text-align:center; color:var(--green);">
      <div style="font-size:0.9rem; font-weight:700;">✓ Svi parametri u redu</div>
      <div style="font-size:0.72rem; color:#666; margin-top:0.25rem;">Nema hitnih preporuka za ovaj period.</div>
    </div>`;
  }
  const tagLabels = { critical: "Hitno", warning: "Upozorenje", opportunity: "Prilika", info: "Info" };
  return insights.map(ins => `
    <div class="insight ${ins.level}">
      <div class="insight-header">
        <div class="insight-title">${esc(ins.title)}</div>
        <span class="insight-tag">${tagLabels[ins.level]}</span>
      </div>
      <div class="insight-body">${esc(ins.body)}</div>
      ${ins.action ? `<div class="insight-action">→ ${esc(ins.action)}</div>` : ''}
    </div>
  `).join('');
}

// ─── HISTORY ──────────────────────────────────────────────────────────────
function renderHistory() {
  const dayList = Object.values(state.days).sort((a, b) => b.date.localeCompare(a.date));
  if (dayList.length === 0) {
    return `<div class="card" style="text-align:center; padding:2rem 1rem;">
      <div style="font-size:2rem; margin-bottom:0.5rem;">📅</div>
      <div style="font-size:0.85rem; color:#666; font-weight:600;">Još nema sačuvanih dana</div>
    </div>`;
  }
  return `
    <button class="btn btn-secondary" style="width:100%; padding:0.65rem; font-size:0.78rem; margin-bottom:0.8rem; border-color:var(--crimson); color:var(--crimson);"
      onclick="osmicaActions.exportCSV()">↓ Preuzmi sve podatke (CSV)</button>
    ${dayList.map(d => {
      const rev = dayRevenue(d);
      const tips = dayTips(d);
      const tc = dayCostSum(d.costs);
      const profit = rev - tc;
      return `
        <div class="history-day">
          <div class="history-day-header">
            <div class="history-day-date">${formatFullDate(d.date)}</div>
            <div class="history-day-actions">
              <button class="btn-xs" onclick="osmicaActions.openDay('${d.date}')">Otvori</button>
              <button class="btn-xs delete" onclick="osmicaActions.deleteDayConfirm('${d.date}')">✕</button>
            </div>
          </div>
          <div class="history-day-stats">
            <div><span style="color:#888;">Promet: </span><strong>${fmtEUR(rev)}</strong></div>
            <div><span style="color:#888;">Tips: </span><strong style="color:var(--gold);">${fmtEUR(tips)}</strong></div>
            <div><span style="color:#888;">Troškovi: </span><strong>${fmtEUR(tc)}</strong></div>
            <div><strong style="color:${profit >= 0 ? 'var(--green)' : 'var(--red)'};">${fmtEUR(profit)}</strong></div>
          </div>
        </div>
      `;
    }).join('')}
  `;
}

// ─── BACKUP ───────────────────────────────────────────────────────────────
function renderBackup() {
  const dayCount = Object.keys(state.days).length;
  const utilCount = state.utilities.length;
  const catCount = state.catering.length;
  const purCount = state.purchases.length;
  return `
    <div class="backup-section">
      <h3 class="backup-title">↓ Preuzmi Backup</h3>
      <p class="backup-desc">
        Skini sve podatke kao JSON fajl. Čuvaj na Google Drive, pošalji sebi mejlom, ili drži na USB.
        Fajl sadrži sve dane, narudžbe, troškove, račune, catering evente i nabavke.
      </p>
      <button class="btn btn-primary" style="width:100%; padding:0.7rem;" onclick="osmicaActions.exportBackup()">
        Preuzmi backup fajl
      </button>
      <div class="backup-meta">
        Trenutno u bazi: ${dayCount} ${dayCount === 1 ? 'dan' : 'dana'}, ${utilCount} ${utilCount === 1 ? 'račun' : 'računa'}, ${catCount} catering ${catCount === 1 ? 'event' : 'eventa'}, ${purCount} ${purCount === 1 ? 'nabavka' : 'nabavki'}
      </div>
    </div>

    <div class="backup-section">
      <h3 class="backup-title">↑ Uvezi Backup</h3>
      <p class="backup-desc">
        Vrati podatke iz prethodnog backupa. Postojeći podaci se spajaju — isti dan/račun će biti ažuriran.
      </p>
      <div class="file-input-wrap">
        <button class="btn btn-secondary" style="width:100%; padding:0.7rem;">Izaberi backup fajl</button>
        <input type="file" accept=".json,application/json" onchange="osmicaActions.importBackup(this)" />
      </div>
    </div>

    <div class="backup-section">
      <h3 class="backup-title" style="color:var(--red);">⚠ Obriši sve podatke</h3>
      <p class="backup-desc">
        Trajno briše sve sa ovog telefona. Prethodno preuzmi backup ako želiš da sačuvaš podatke.
      </p>
      <button class="btn btn-secondary" style="width:100%; padding:0.7rem; color:var(--red); border-color:var(--red);"
        onclick="osmicaActions.clearAllData()">Obriši sve</button>
    </div>

    <div class="backup-section" style="background:var(--light-cream);">
      <h3 class="backup-title" style="color:#666; font-size:0.78rem;">Kako cloud backup radi</h3>
      <p class="backup-desc" style="font-size:0.72rem;">
        Aplikacija radi potpuno offline na tvom telefonu. Za sigurnost, preporuka je preuzimati backup jednom sedmično i poslati sebi mejlom ili na Google Drive/WhatsApp Saved Messages.
        <br/><br/>
        Ako promijeniš telefon, prebaciš aplikaciju, ili slučajno obrišeš — uvezi posljednji backup i sve se vraća.
      </p>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN RENDER
// ═══════════════════════════════════════════════════════════════════════════
function renderContent() {
  switch (state.tab) {
    case 0: return renderPOS();
    case 1: return renderCosts();
    case 2: return renderUtilities();
    case 3: return renderCatering();
    case 4: return renderDashboard();
    case 5: return renderInsightsTab();
    case 6: return renderHistory();
    case 7: return renderBackup();
    default: return '';
  }
}

function render() {
  const root = document.getElementById("root");
  // Preserve scroll position
  const scrollY = window.scrollY;
  const activeElId = document.activeElement?.id;
  const activeElValue = document.activeElement?.value;
  const activeElSelStart = document.activeElement?.selectionStart;

  root.innerHTML = `
    ${renderHeader()}
    ${renderTabs()}
    <div class="container">${renderContent()}</div>
  `;

  // Restore scroll & focus
  window.scrollTo(0, scrollY);
  if (activeElId) {
    const el = document.getElementById(activeElId);
    if (el) {
      el.focus();
      if (activeElValue !== undefined && el.value !== activeElValue) el.value = activeElValue;
      if (activeElSelStart !== undefined && el.setSelectionRange) {
        try { el.setSelectionRange(activeElSelStart, activeElSelStart); } catch (e) {}
      }
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// BOOT
// ═══════════════════════════════════════════════════════════════════════════
async function boot() {
  try {
    const [d, u, c, p] = await Promise.all([loadAllDays(), loadAllUtilities(), loadAllCatering(), loadAllPurchases()]);
    state.days = d;
    state.utilities = u;
    state.catering = c;
    state.purchases = p;
  } catch (e) {
    console.error("Boot load error:", e);
  }
  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

})();
