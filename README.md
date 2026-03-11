# Day 70: Garden Planning Tool (Environment)

An interactive tool that helps urban gardeners optimize their space. Set your garden dimensions, add crops from a library, and see instantly how much space you'll use – with real‑time warnings and crop suggestions.

## Overview

**Day 70** of the 90 Days Challenge addresses a common problem in urban gardening: **poorly planned spaces**. Many new gardeners plant too densely, or leave too much empty space, or choose crops that don't fit their available area. This leads to stunted growth, wasted potential, and disappointing harvests.

This project provides an **interactive garden planning tool** that helps you:
- Define your garden bed dimensions (width and length in feet)
- Browse a library of common crops with their space requirements (sq ft per plant)
- Add crops to your plan with custom quantities
- See real‑time updates of used space, remaining area, and total plant count
- Receive warnings if you exceed your space, and suggestions for what to plant in leftover area

All data is handled locally – no accounts, no internet required after the first load.

## Features

### Core Functionality
- **Garden Dimensions** – Set width and length (in feet). Total area updates instantly.
- **Crop Library** – Pre‑loaded with 13 common crops, each showing space needed per plant.
- **Add to Plan** – Enter quantity and click "add" to include crops in your garden plan.
- **Real‑time Summary** – Used area, remaining space, and total plant count update instantly.
- **Smart Warnings** – Alerts if you exceed your garden area.
- **Space Suggestions** – When space remains, suggests 3 crops that could still fit.
- **Remove Crops** – Delete individual crops from your plan or clear the entire plan.

### User Experience
- **Clean, Green UI** – Soothing earth tones and rounded cards.
- **Mobile‑Responsive** – Two‑column layout stacks on smaller screens.
- **Instant Feedback** – Every action updates the summary and warnings immediately.
- **No Accounts or Tracking** – Complete privacy; all data stays in your browser.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantics |
| **CSS3** | Styling, responsive grid, cards, layout |
| **Vanilla JavaScript** | All logic: adding/removing crops, area calculations, warnings, suggestions |

The entire application is a single HTML file – no frameworks, no dependencies, no build steps.
