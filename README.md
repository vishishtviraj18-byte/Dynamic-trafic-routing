# 🚦 Dynamic Traffic Routing

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript)
![Leaflet.js](https://img.shields.io/badge/Leaflet.js-Map-199900?style=for-the-badge&logo=leaflet)
![OSRM](https://img.shields.io/badge/OSRM-Routing-7B68EE?style=for-the-badge)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-Geocoding-7EBC6F?style=for-the-badge&logo=openstreetmap)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**A real-time dynamic traffic routing web app with interactive map, turn-by-turn directions, traffic level estimation, and draggable markers — powered entirely by free open-source APIs.**

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🗺️ **Interactive Map** | Leaflet.js map powered by OpenStreetMap tiles |
| 📍 **Click-to-Set Points** | Click map to set start 🟢 and end 🔴 locations |
| 🔍 **Place Name Search** | Type any city/address to geocode via Nominatim API |
| 🔄 **Swap Locations** | One-click swap of start and end points |
| 🧭 **Turn-by-Turn Directions** | Human-friendly instructions (turn left/right, merge, roundabout) |
| 📏 **Distance & Time** | Real route distance in km and estimated travel time |
| 🚦 **Traffic Level** | Estimated traffic: **Low / Medium / High** based on avg speed |
| 🖱️ **Draggable Markers** | Drag start/end pins to update route in real time |
| 🔄 **Live Route Recalculation** | Route updates instantly when markers are dragged |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Map Engine** | [Leaflet.js](https://leafletjs.com/) |
| **Map Tiles** | [OpenStreetMap](https://www.openstreetmap.org/) |
| **Routing Engine** | [OSRM (Open Source Routing Machine)](https://project-osrm.org/) |
| **Geocoding** | [Nominatim API](https://nominatim.openstreetmap.org/) |
| **Reverse Geocoding** | Nominatim (click-to-name) |
| **Frontend** | Vanilla HTML · CSS · JavaScript (ES6) |

> **Zero backend required** — all APIs are free and public!

---

## 🚀 Getting Started

No installation needed — just open `index.html` in your browser:

```bash
# Option 1: Double-click index.html directly
# Option 2: VS Code Live Server extension (right-click → Open with Live Server)
# Option 3: Python simple server
python -m http.server 8000
# Then open: http://localhost:8000
```

---

## 🗺️ How It Works

```
User enters From/To  ──OR──  Clicks on map
         ↓
  Nominatim Geocoding API
  (place name → lat/lng coordinates)
         ↓
  OSRM Routing API
  (calculates fastest driving route)
         ↓
  Route drawn on Leaflet map as polyline
         ↓
  Distance + Time + Traffic estimated
         ↓
  Turn-by-turn directions rendered
```

---

## 🚦 Traffic Level Logic

Traffic is estimated based on the **average speed** of the calculated route:

| Average Speed | Traffic Level |
|--------------|---------------|
| ≥ 50 km/h   | 🟢 **Low**    |
| 30–49 km/h  | 🟡 **Medium** |
| < 30 km/h   | 🔴 **High**   |

---

## 🧭 Turn-by-Turn Instructions

Human-readable directions are parsed from OSRM step data:

| Maneuver | Example Instruction |
|----------|-------------------|
| `depart` | *"Start your journey for 2.5 km"* |
| `turn right` | *"Turn right after 1.2 km via MG Road"* |
| `turn left` | *"Turn left after 0.8 km"* |
| `roundabout` | *"Enter the roundabout and take the 2nd exit"* |
| `merge` | *"Merge after 0.5 km"* |
| `arrive` | *"You have arrived at your destination"* |

---

## 🖱️ Usage

### Method 1 — Type Location Names
1. Enter a **From** location (e.g., `New Delhi`)
2. Enter a **To** location (e.g., `Mumbai`)
3. Click **Get Route**

### Method 2 — Click on Map
1. **First click** → Sets the start point 🟢
2. **Second click** → Sets the end point 🔴 and auto-calculates route
3. **Third click** → Resets to a new start point

### Drag Markers
- Drag either marker to any location
- Route, distance, and directions update **automatically**

### Swap Button 🔄
- Instantly reverses start and end locations

---

## 📁 Project Structure

```
Dynamic-traffic-routing/
├── index.html      ← App layout, panels, map container
├── style.css       ← Pro Blue dark theme styling
└── client.js       ← All map, routing & geocoding logic
```

---

## 📡 APIs Used

| API | Purpose | Cost |
|-----|---------|------|
| [OSRM Demo Server](https://router.project-osrm.org) | Route calculation with steps | Free |
| [Nominatim Search](https://nominatim.openstreetmap.org/search) | Forward geocoding | Free |
| [Nominatim Reverse](https://nominatim.openstreetmap.org/reverse) | Reverse geocoding (click→name) | Free |
| [OpenStreetMap Tiles](https://tile.openstreetmap.org) | Map background tiles | Free |

> ⚠️ For production, self-host OSRM and use a commercial geocoding API to avoid rate limits.

---

## 📝 Resume Description

**Dynamic Traffic Routing — Real-Time Route Planner**
*JavaScript · Leaflet.js · OSRM · OpenStreetMap · Nominatim API*

Built a fully client-side dynamic traffic routing web application requiring zero backend infrastructure. Integrated Leaflet.js for interactive map rendering with OpenStreetMap tiles and OSRM (Open Source Routing Machine) for real-time driving route calculation via REST API. Implemented forward and reverse geocoding via the Nominatim API, supporting both text-based location search and click-to-pin interaction. Engineered a traffic estimation algorithm that classifies congestion level (Low/Medium/High) based on computed average route speed. Developed a human-readable turn-by-turn direction parser covering 15+ OSRM maneuver types including turns, merges, forks, and roundabouts with ordinal exit numbering. Added draggable start/end markers with live route recalculation on position change.

---

## 👤 Author

**Vishisht Viraj**
- GitHub: [@vishishtviraj18-byte](https://github.com/vishishtviraj18-byte)
- Project: [Dynamic-trafic-routing](https://github.com/vishishtviraj18-byte/Dynamic-trafic-routing)

---

## 📄 License

MIT License — free to use for learning and projects!
