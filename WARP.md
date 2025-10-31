# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common Commands

### Development
- `npm run dev` - Start Vite dev server on port 3000 (opens browser automatically)
- `npm run build` - Build production bundle to `dist/` directory with sourcemaps
- `npm run preview` - Preview production build locally

### Installation
- `npm install` - Install all dependencies (React 18, Vite 5, and plugins)

## Architecture Overview

### Application Structure
This is a **React + Vite** single-page healthcare monitoring application with a component-based architecture:

- **State Management**: Simple React useState at App.jsx level - no external state library
- **Data Flow**: Unidirectional - mock data flows from `mockData.js` → `App.jsx` → child components
- **Routing**: No router used - view switching handled by conditional rendering in App.jsx based on `selectedPatient` state

### Key Components

**App.jsx** - Root component managing view state
- Toggles between Dashboard/PatientList view and PatientDetail view
- Holds `selectedPatient` state that drives navigation
- Single source of truth for patient data imported from mockData.js

**Dashboard.jsx** - Statistics overview
- Computes aggregate metrics (total, critical, stable patients, active alerts)
- Pure presentational component receiving patients array

**PatientList.jsx** - Patient grid view
- Renders patient cards with vitals summary
- Handles click events to trigger detail view via `onSelectPatient` callback
- Condition badges styled by class: `.stable`, `.critical`, `.moderate`

**PatientDetail.jsx** - Individual patient view
- Displays comprehensive vitals with normal ranges
- Shows active alerts section (conditional rendering)
- Back navigation via `onBack` callback

### Data Model

**mockData.js** contains two exports:
1. `patients` - Array of patient objects with structure:
   - Demographics: id, name, age, gender, roomNumber
   - Status: condition (Stable/Critical/Moderate), lastUpdated
   - vitals: heartRate, bloodPressure, temperature, oxygenLevel, respiratoryRate
   - alerts: array of alert strings

2. `vitalRanges` - Normal ranges for vital signs validation

### Styling
- **No CSS framework** - custom CSS using BEM-like naming conventions
- CSS variables defined in `index.css` for theming:
  - `--primary-color`, `--secondary-color`, `--danger-color`, `--warning-color`
- Each component has co-located CSS file (e.g., `Dashboard.jsx` + `Dashboard.css`)

## Development Guidelines

### Adding New Patients
Edit `src/data/mockData.js` and add patient objects following the existing schema. Ensure all required fields are present.

### Modifying Vitals
When adding new vital signs:
1. Update patient objects in `mockData.js` with new vital property
2. Add normal range to `vitalRanges` export if applicable
3. Update relevant components (PatientList for summary, PatientDetail for full view)

### Theming
Modify CSS variables in `src/index.css` `:root` selector to change color scheme globally.

## Deployment

### AWS Amplify Configuration
Build settings for Amplify deployment:
- **Base directory**: root
- **Build output directory**: `dist`
- **Build command**: `npm run build`
- **Install command**: `npm install`

Auto-deploy is triggered on pushes to `main` branch when connected to GitHub.

## Technology Stack
- **React**: 18.2.0 - UI library
- **Vite**: 5.0.0 - Build tool and dev server
- **Node.js**: Requires v18 or higher
- **Font**: Inter from Google Fonts (loaded in index.html)
