# Osmica Finance PWA — v5 Update

## What's new

### POS additions
- **Kafa** — €1.00 (Napici)
- **Čaj** — €1.00 (Napici)

### Troškovi tab — completely rebuilt

The old daily field-based cost entry (Meso €, Povrće €, Hljeb €, etc.) is replaced with a unified purchase log. Every supply purchase is now a single entry with full context.

**Step-by-step entry flow** (4 fast steps on phone):
1. **Iznos** — large number pad
2. **Kategorija** — tap one of 11 chips: Meso · Hljeb · Lepinje/Zemičke · Pomfrit · Pek. krompir · Povrće · Kajmak/Sir · Napici · Ulje/Začini · Potrošni · Ostalo
3. **Tip** — Dnevna · Sedmična · Jednokratna
4. **Destinacija + datum + bilješka** — Restoran · Catering · Oboje

The last category you used is remembered for the next entry. Total time per entry: 5–10 seconds.

### Catering tab change
The "Namirnice" field is **removed** from the per-event form. Catering grocery costs now flow through the unified Troškovi log tagged as Catering or Oboje. Per-event form keeps: name, date, prihod, dnevnice, notes.

A small note in the form points to the new flow. Existing v4 events with a `groceries` value continue to be counted correctly in catering analytics.

### Režije tab — unchanged
Stays exactly as it is. Utility bills are entered the same way they were before. Their amounts feed into the Dashboard's fixed cost calculation for break-even, just like in v4.

### Dashboard — three time horizons

**Sedmica (Weekly card, new and prominent)**
- Mon–Sat revenue minus all restaurant-tagged purchases that week
- This is the real number that tells you how the business is doing
- Day-by-day Mon–Sat breakdown with revenue and cost bars
- Days with Jednokratna (big batch) purchases flagged with ⚡ icon so you see why a day looks expensive
- Week navigation arrows (← →) to look at past/future weeks

**Današnja procjena (Daily estimate)**
- Today's revenue minus only Dnevna-type purchases tagged today
- Labeled clearly as estimate
- Sedmična and Jednokratna purchases are not included — they distort daily numbers, so the weekly view is the truth

**Mjesec (Monthly hero card)**
- Existing monthly view, now correctly summing both legacy v4 costs and new v5 purchase data

**Tačka pokrića (Break-even)**
- Includes rent + Režije utilities (from the unchanged Režije tab) + variable costs from purchases
- Calculation logic intact

### Cost breakdown — new drilldown

The cost breakdown chart now works as a drilldown:
- Top level: two bars showing Restoran total vs Catering total
- Tap either bar to expand and see breakdown by category (Meso, Hljeb, Pomfrit, etc.)
- Tap again to collapse
- Note shown when "Oboje" purchases exist explaining they're included in both buckets

### Insights additions
- Meat as % of restaurant purchases (flag if > 65%)
- Big batch purchases in low-revenue weeks (cash flow note)
- High proportion of "Oboje" tagged purchases (suggests cleaner tagging)

### CSV export
Now includes a `=== NABAVKE ===` section listing every purchase with date, category, amount, type, destination, and notes.

### Backup
Purchases are automatically included. Backup tab now shows count of days, utility bills, catering events, and purchases.

## Data preservation

**Nothing from v4 is touched.** Specifically:
- Old daily cost fields on day records (`day.costs.meat`, `produce`, `bakery`, etc.) remain in storage
- They are still counted toward monthly and weekly totals via a compatibility layer
- A small banner appears on Troškovi for users with old data, explaining that old entries are preserved
- v4 catering events with `groceries` values still work correctly
- Utilities (Režije) are completely untouched

## Migration is silent and automatic

No action needed. Open the app after deploying v5 and everything carries forward. New purchases go into the new system. Old data shows up correctly in all aggregations.

## Deploy steps

1. Replace files in your GitHub repo (delete repo, recreate empty, upload contents of `osmica-pwa/` folder)
2. Verify: open `https://YOUR-SITE/service-worker.js` line 5 must show `"osmica-v5"`
3. On phone: long-press Osmica icon → Uninstall → open the URL in Chrome → Install app → close fully → reopen twice

## Cache version: v5
