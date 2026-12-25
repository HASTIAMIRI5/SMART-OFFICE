# SMART-OFFICE

A lightweight, browser-based smart office dashboard demo.

## Features

- Switch between Live, Comfort, and Energy modes
- View occupancy, room, energy, and air-quality metrics
- See animated metric updates and bar-chart changes
- Display the current local time

## Getting Started

Open `index.html` in a modern browser. The dashboard requires the HTML page to include `script.js` and the expected dashboard elements and mode controls.

You can also serve the project locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Files

- `script.js` — dashboard data, mode switching, metric animations, chart updates, and clock
