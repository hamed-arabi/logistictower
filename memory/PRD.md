# Logistics Control Tower — PRD

## Original Problem Statement
Modern web-based Logistics Control Tower Dashboard for a large steel company. Single-page operational control tower (SAP/Palantir/Microsoft Supply Chain Center style). White background, blue/gray palette, glass cards with subtle shadows, professional industrial enterprise look. Iran-wide steel logistics — moving trucks, trains, shipments, factories, mines, warehouses, transport routes (road + rail), critical events, KPIs, timeline, layer toggles.

## User Choices (Feb 2026)
- Frontend-only mock data (no backend)
- Map: Leaflet + OpenStreetMap (CartoDB Positron light tiles)
- Language: English
- Real-time simulated movement of trucks/trains
- No login screen — dashboard loads directly

## Tech Stack
- React 19 (CRA + craco) with path alias `@/` → `src/`
- Tailwind 3 + Shadcn/UI
- Fonts: IBM Plex Sans (body/headings), IBM Plex Mono (KPI values)
- Map: react-leaflet 5 + leaflet 1.9 + CartoDB Positron tiles
- Icons: @phosphor-icons/react (duotone/regular)
- Toasts: sonner

## Architecture
- `src/App.js` — routing wrapper (BrowserRouter)
- `src/pages/Dashboard.jsx` — main control tower page; orchestrates state, simulation tick, search filtering, layer toggles, selected shipment popup
- `src/components/Header.jsx` — title, search, live clock, notifications, profile
- `src/components/Sidebar.jsx` — 8-item nav (Dashboard, Shipments, Road, Rail, Events, Contractors, Inventory, Analytics)
- `src/components/MapView.jsx` — Leaflet container with custom DivIcons (trucks/wagons/factories/mines/warehouses) + polyline routes; pulsing markers for in-transit shipments
- `src/components/MapLayersControl.jsx` — 9-layer toggle panel (Trucks, Rail, Factories, Mines, Warehouses, Shipments, Routes, Events, Traffic)
- `src/components/StatusLegend.jsx` — color legend (Green/Yellow/Red/Blue)
- `src/components/ShipmentPopup.jsx` — floating side popup with full shipment details + mini timeline + Track Live / Full Details actions
- `src/components/RightPanel.jsx` — 8 critical events with severity, owner, ETA impact, "Take Action" button
- `src/components/KPIBar.jsx` — 9 KPI cards with icon, value, trend indicator
- `src/components/Timeline.jsx` — horizontal stepper Loading→Departure→In Transit→Arrival→Unloading→Completed with stage counts
- `src/data/iranLocations.js` — real Iran cities + 12 factories, 8 mines, 6 warehouses (Mobarakeh, Khouzestan, Esfahan, Hormozgan, Gol-e-Gohar, Chadormalu, Sangan, Bafq, etc.)
- `src/data/mockData.js` — deterministic seeded generator for 150 shipments + 8 events + KPIs; curved bezier routes between origin/destination

## What's Implemented (2026-02 — initial release)
- Full single-page command center UI (header + sidebar + map + right panel + KPIs + timeline)
- Iran map with CartoDB Positron grayscale base + 12 factories, 8 mines, 6 warehouses
- 150 simulated shipments (mix road/rail), curved routes, color-coded by status (on-time/warning/delayed/in-transit)
- Real-time simulation: shipment positions advance every 2.2s; stages auto-update based on progress
- Click any vehicle marker → flies to it + opens detail popup with material, route, mode, driver, ETA, progress bar, mini timeline, Track Live action
- Critical events panel with severity badges, owner, ETA impact, take-action toast
- 9 live KPI cards with trend arrows
- Today's logistics timeline with stage counts
- 9 map layer toggles (trucks, rail, factories, mines, warehouses, shipments, routes, events, traffic)
- Global search filters visible shipments by ID/material/city/contractor/vehicle
- Status legend overlay
- Sidebar navigation routes (all routes render the dashboard with different active states)

## Iteration 2 — P3 features (2026-02)
- **Bilingual EN ⇄ Persian (Farsi)** text-only translation, LTR layout preserved. All UI strings translated (header, sidebar, layers, legend, KPIs, timeline, events, popup). Persists in `localStorage.lct_lang`.
- **CSV Export** menu in header — Excel-compatible (UTF-8 BOM): `shipments_*.csv` (150 rows, 16 cols), `critical_events_*.csv` (8 rows), `kpis_*.csv` (9 rows).
- **Role-based access (demo)** — header switcher with 3 personas:
  - `Ops Lead` (default) — full nav, all event actions, all exports.
  - `Fleet Manager` — hides Inventory + Analytics nav; cannot act on Inventory Risk; cannot export KPIs.
  - `Procurement` — hides Road/Rail/Contractors nav; only acts on Inventory Risk + Delayed Shipment; cannot export Events. Locked actions show a lock icon + restricted toast.
  - Preference persists in `localStorage.lct_role`.

## Iteration 3 — P2 features (2026-02)
- **Optional Full RTL flip** — when Persian is selected, an extra `RTL/LTR` toggle appears in the header. Toggling RTL sets `<html dir="rtl">` and flips physical positions (sidebar→right, right-panel→left, popup/legend/layers panel swap sides, KPI/timeline rows reverse). Switching back to English auto-resets RTL. Persists in `localStorage.lct_rtl`.
- **XLSX Multi-sheet Workbook export** — new "Full Workbook (XLSX)" item in the export menu. Generates a single `logistics_control_tower_<ts>.xlsx` (~46 KB) via SheetJS with three sheets: **Shipments** (150 rows), **Critical Events** (8 rows), **KPIs** (9 rows). Auto-sized columns. Available to all roles.

## User Personas
- **Control Tower Lead** — operational visibility across the entire Iran network, identify exceptions fast
- **Fleet/Rail Ops Manager** — track active trucks/wagons, dispatch action on delays
- **Procurement/Inventory** — monitor buffer stock risks

## Prioritized Backlog
- **P1** — Sub-page routes (Shipments table, Road Transport, Rail Transport, Contractors list, Inventory, Analytics)
- **P1** — Persist user layer-toggle preferences in localStorage
- **P2** — Heatmap overlay for traffic layer
- **P2** — Backend (FastAPI + MongoDB) for real shipment ingestion + WebSocket live updates
- **P3** — Real OAuth/JWT-backed roles (replacing the demo switcher)
- **P3** — Add Arabic & Turkish locales for MENA expansion (i18n infra already in place)
- **P3** — Notification center drawer with full event history
