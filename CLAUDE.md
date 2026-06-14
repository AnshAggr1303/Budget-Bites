# BudgetBites — Claude Code Project Guide

## Project Overview

**BudgetBites** is a food intelligence dashboard that surfaces restaurant recommendations from merged Swiggy + Zomato datasets across Indian metro cities. The ML backend (already built in `ml-lab.ipynb`) does data cleaning, KMeans clustering (Budget / Mid-Range / Premium segments), value scoring (`rating / price`), and a recommendation engine.

The frontend goal: present this as a **premium editorial food-tech dashboard** — think Financial Times meets a luxury food magazine, not a delivery app clone.

---

## Tech Stack

- **Frontend:** React + Vite (or Next.js if SSR needed)
- **Styling:** Tailwind CSS (core utilities only, no JIT compiler-dependent classes) + CSS custom properties
- **Charts:** Recharts
- **Backend/API:** FastAPI (Python) — serves pre-processed data from CSVs
- **Data:** `data/swiggy.csv` + `data/zomato_dataset.csv`

---

## Design System (from DESIGN.md — follow strictly)

### Colors
```css
--surface:                 #131312;   /* base canvas */
--surface-container-low:   #1c1c1a;   /* sidebar/secondary */
--surface-container-high:  #2a2a29;   /* cards */
--surface-container-highest: #333331; /* elevated cards */
--primary:                 #ffb689;   /* Swiggy orange tint */
--primary-container:       #fc8019;   /* Swiggy Orange CTA */
--secondary:               #ffb3af;   /* Zomato red tint */
--secondary-container:     #b1021e;   /* Zomato Red */
--tertiary:                #4ae183;   /* Budget green */
--on-primary-fixed:        #311300;
--outline-variant:         rgba(166, 139, 124, 0.2);
```

### Typography
- **Display / Headlines:** `Manrope` (Google Fonts) — tight letter spacing (`-0.02em`) at large sizes
- **Body / Data / Labels:** `Inter` — high x-height, great for dense data
- Labels for metadata: `label-sm` = `0.6875rem`, ALL CAPS, `+0.05em` tracking

### Key Rules
- **NO 1px solid dividers** — use spacing gaps (8px or 16px) or background shifts
- **NO pure black** — always use `#131312`
- **NO gradients** — flat matte surfaces only
- **NO drop shadows on cards** — use tonal shifts + 0.5px hairlines
- **0.5px ghost borders:** `border: 0.5px solid rgba(166, 139, 124, 0.2);`
- **Cards:** `border-radius: 12px`, `background: var(--surface-container-high)`
- **Floating elements:** `backdrop-filter: blur(16px)`, `background: rgba(19,19,18,0.8)`
- **Buttons CTA:** `background: #fc8019`, `color: #311300`, pill-shaped (`border-radius: 9999px`)

---

## Data Model

After ML processing, the unified dataframe has these columns:

```
restaurant_name  | string  — Restaurant name
price            | float   — Price in ₹ (per item for Zomato, per person for Swiggy)
rating           | float   — Delivery rating (2.5–4.6 range)
cuisine          | string  — Comma-separated cuisine tags
city             | string  — Bangalore, Mumbai, Delhi, Hyderabad, Pune, Chennai, Kolkata, Jaipur, Lucknow
platform         | string  — "Swiggy" or "Zomato"
value_score      | float   — rating / price (higher = better value)
price_tier       | string  — "Budget (≤₹100)", "Mid (₹101–250)", "Premium (₹251–500)", "Luxury (₹500+)"
segment          | string  — KMeans cluster: "Budget", "Mid-Range", "Premium"
```

**Dataset stats:**
- Total records: ~131,048
- Zomato: 122,373 | Swiggy: 8,675
- Price tier split: Mid 47%, Premium 32%, Budget 15%, Luxury 6%
- KMeans clusters: Budget ~40k, Mid-Range ~84k, Premium ~7.4k

---

## Application Structure

```
budgetbites/
├── data/
│   ├── swiggy.csv
│   └── zomato_dataset.csv
├── api/
│   ├── main.py          # FastAPI app
│   ├── process.py       # Data loading + ML pipeline (ported from notebook)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Header.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── StatCards.jsx       # KPI metrics strip
│   │   │   │   ├── ClusterScatter.jsx  # Price vs Rating scatter (Recharts)
│   │   │   │   ├── CuisineBar.jsx      # Top cuisines by count (Recharts)
│   │   │   │   ├── CityHeatmap.jsx     # Avg price per city (Recharts)
│   │   │   │   └── PlatformDonut.jsx   # Swiggy vs Zomato split
│   │   │   ├── Recommender/
│   │   │   │   ├── SearchForm.jsx      # Budget slider + cuisine + rating filters
│   │   │   │   └── ResultsTable.jsx    # Ranked results with segment chips
│   │   │   └── ui/
│   │   │       ├── SegmentChip.jsx     # Budget/Mid-Range/Premium colored chips
│   │   │       ├── PlatformBadge.jsx   # Swiggy/Zomato branded badge
│   │   │       └── ValueBar.jsx        # Value score visual bar
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Recommender.jsx
│   │   ├── hooks/
│   │   │   └── useRestaurantData.js
│   │   ├── styles/
│   │   │   └── globals.css            # CSS custom properties + fonts
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── CLAUDE.md
```

---

## API Endpoints (FastAPI)

```
GET  /api/stats              → { total, zomato_count, swiggy_count, avg_price, avg_rating, price_tier_dist, segment_dist }
GET  /api/clusters           → array of { price, rating, segment, platform } (sampled ~5000 for scatter)
GET  /api/cuisines           → top 15 cuisines by count
GET  /api/cities             → avg price + avg rating per city
GET  /api/recommend          → query params: budget, cuisine?, min_rating?, top_n=10
     → array of restaurant objects sorted by price ASC
```

---

## Pages & Features

### 1. Dashboard Page (`/`)
Four KPI stat cards at top:
- Total Restaurants, Avg Price (₹), Avg Rating, Best Value Score

Charts section (2-column grid):
- **Scatter Plot:** Price (x) vs Rating (y), colored by segment (green=Budget, blue=Mid-Range, red=Premium)
- **Horizontal Bar:** Top 10 cuisines by restaurant count
- **City Comparison:** Grouped bars — avg price per city, split by platform
- **Donut:** Swiggy vs Zomato share

### 2. Recommender Page (`/recommend`)
Left panel — filter form:
- Budget slider (₹50 – ₹1000, step ₹10) with live ₹ display
- Cuisine text search / dropdown (populated from `/api/cuisines`)
- Min rating slider (0 – 5, step 0.1)
- Platform toggle (All / Swiggy / Zomato)
- "Find Restaurants" CTA button

Right panel — results table:
- Ranked list with: Rank #, Restaurant Name, Cuisine tags, Price chip, Rating stars, Value Score bar, Platform badge, City, Segment chip
- Empty state with editorial copy when no results

---

## Implementation Notes

### API (process.py)
Port the notebook's ML pipeline:
```python
# Key logic to replicate:
# 1. Load both CSVs, standardize columns
# 2. value_score = rating / price
# 3. price_tier = pd.cut(price, bins=[0,100,250,500,inf])
# 4. KMeans(n_clusters=3) on [price, rating] after StandardScaler
# 5. Auto-label clusters by avg price: cheapest=Budget, mid=Mid-Range, highest=Premium
```

Data paths: `../data/swiggy.csv` and `../data/zomato_dataset.csv`

### Frontend Styling
Import fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

Set CSS variables in `:root` using the color palette above.

Chart colors for segments:
- Budget: `#4ae183`
- Mid-Range: `#3b82f6`
- Premium: `#ffb3af`
- Swiggy: `#fc8019`
- Zomato: `#b1021e`

### Recharts Theming
All charts must use dark theme — set `background="transparent"`, style axis labels with `fill="#a68b7c"`, gridlines `stroke="rgba(166,139,124,0.1)"`.

---

## Segment Chip Colors
| Segment | Background | Text |
|---------|-----------|------|
| Budget | `#4ae183` at 15% opacity | `#4ae183` |
| Mid-Range | `#3b82f6` at 15% opacity | `#93c5fd` |
| Premium | `#ffb3af` at 15% opacity | `#ffb3af` |
| Luxury | `#b1021e` at 15% opacity | `#ffb3af` |

---

## Caveats & Known Data Issues
- Some Zomato prices are very low (₹0.95) — these are item prices, not per-person
- Swiggy prices are per-person averages — keep this difference in mind in UI copy
- The `item` filter in the notebook's `recommend()` function searched item names (Zomato only); the frontend cuisine filter searches the `cuisine` field across both platforms
- Rating range: 2.5–4.6 (never 5.0), so display accordingly