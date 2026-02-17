## Weather Report Dashboard (React + Weatherstack)

This project is a production-ready weather dashboard built with **React (Vite)** that integrates the **Weatherstack API** to show:

- Current weather
- Historical weather by date
- Additional metadata (where available)
- A generated **Weather Report** that you can view, copy, and download as PDF

The app emphasizes a clean architecture with a service layer, hooks, and utility-based report generation.

---

## Getting started

### 1. Install dependencies

From the project root (`weather-app`):

```bash
npm install
```

### 2. Configure Weatherstack API key

1. Create a Weatherstack account and obtain an API key.
2. Create a `.env` file at the project root (next to `package.json`) based on `.env.example`:

```bash
cp .env.example .env
```

3. Set your key:

```bash
VITE_WEATHERSTACK_API_KEY=your_actual_key_here
```

> **Note:** The free Weatherstack plan may:
> - Only allow HTTP (not HTTPS) requests.
> - Restrict access to some endpoints (e.g. `historical`, `forecast`).
> The UI will show clear plan-limitation messages where relevant.

### 3. Run the development server

```bash
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:5173`).

### 4. Create a production build

```bash
npm run build
```

You can preview the production build locally:

```bash
npm run preview
```

This app is ready to be deployed to platforms like Vercel or Netlify.

---

## Features

- **Location search** by city or `city, country` (e.g. `Lahore` or `Lahore, PK`).
- **Current weather**:
  - Temperature, feels like
  - Humidity
  - Wind speed and direction
  - Pressure
  - UV index
  - Description and icon
- **Historical weather**:
  - Date picker
  - Fetch and display metrics similar to current weather (if your plan allows)
- **Additional data**:
  - Any extra fields returned by the Weatherstack API are exposed in a JSON view.
- **Weather report generation**:
  - Structured JSON report and formatted text
  - Comparison of current vs historical temperature
  - Additional insights (humidity, wind, UV index)
  - View in-app, copy to clipboard, and download as PDF
- **Unit toggle** between Celsius and Fahrenheit for display

---

## Project structure

Key files and directories:

- `src/pages/Dashboard.jsx` – main page wiring all sections.
- `src/components/` – UI components:
  - `SearchBar.jsx`
  - `WeatherCard.jsx`
  - `HistoricalWeather.jsx`
  - `ReportView.jsx`
  - `LoadingSpinner.jsx`
- `src/services/weatherService.js` – Weatherstack API integration:
  - `getCurrentWeather(location)`
  - `getHistoricalWeather(location, date)`
  - `getForecastWeather(location)` (with plan-aware handling)
  - `getAdditionalFeatures(location)`
- `src/hooks/useWeather.js` – state management for:
  - Location, date, and temperature units
  - Current/historical/additional data
  - Loading and error states
  - Report generation trigger
- `src/utils/reportGenerator.js` – pure logic to:
  - Normalize data
  - Build JSON report
  - Build human-readable text report
- `src/styles/app.css` – modern, responsive styling and layout.

---

## Usage notes

- If historical or forecast endpoints are not available on your plan, the app will show a clear **plan limitation** message instead of failing.
- API keys are never hardcoded; they are read from `import.meta.env.VITE_WEATHERSTACK_API_KEY`.
- The report can be regenerated at any time after fetching data; generation is client-side only.

---

## Environment and security

- `.env` is **ignored** via `.gitignore`; do not commit your real API keys.
- For production deployment over HTTPS, ensure your Weatherstack plan supports HTTPS or route the request through a backend proxy that can communicate with the Weatherstack API appropriately.

