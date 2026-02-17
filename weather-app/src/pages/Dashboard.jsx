import SearchBar from '../components/SearchBar.jsx'
import WeatherCard from '../components/WeatherCard.jsx'
import HistoricalWeather from '../components/HistoricalWeather.jsx'
import ReportView from '../components/ReportView.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { useWeather } from '../hooks/useWeather.js'

function Dashboard() {
  const {
    location,
    setLocation,
    selectedDate,
    setSelectedDate,
    unit,
    toggleUnit,
    loadingCurrent,
    loadingHistorical,
    errorCurrent,
    errorHistorical,
    currentWeather,
    historicalWeather,
    additionalData,
    report,
    reportGenerating,
    search,
    loadHistorical,
    generateReport,
  } = useWeather()

  const handleSearch = () => {
    if (!location.trim()) return
    search(location)
  }

  const handleHistoricalFetch = () => {
    if (!location.trim() || !selectedDate) return
    loadHistorical(selectedDate)
  }

  const hasAdditional = Boolean(additionalData)

  return (
    <div className="app-root">
      <header className="app-header">
        <h1 className="app-title">Weather Report Dashboard</h1>
        <p className="app-subtitle">
          Powered by Weatherstack – current, historical and insights.
        </p>
      </header>

      <main className="app-main">
        <section className="app-section">
          <div className="section-header">
            <h2>Search Location</h2>
            <button
              type="button"
              className="toggle-button"
              onClick={toggleUnit}
            >
              Units: {unit === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
            </button>
          </div>
          <SearchBar
            value={location}
            onChange={setLocation}
            onSearch={handleSearch}
            loading={loadingCurrent}
          />
          {errorCurrent && <p className="error-text">{errorCurrent}</p>}
        </section>

        <section className="app-section grid-two">
          <div>
            <h2>Current Weather</h2>
            {loadingCurrent && <LoadingSpinner label="Loading current data" />}
            {!loadingCurrent && currentWeather && (
              <WeatherCard
                title="Now"
                data={currentWeather}
                unit={unit}
                highlight
              />
            )}
          </div>

          <div>
            <h2>Historical Weather</h2>
            <HistoricalWeather
              date={selectedDate}
              setDate={setSelectedDate}
              onFetch={handleHistoricalFetch}
              loading={loadingHistorical}
              error={errorHistorical}
              data={historicalWeather}
              unit={unit}
            />
          </div>
        </section>

        {hasAdditional && (
          <section className="app-section">
            <h2>Additional Details</h2>
            <div className="card">
              <pre className="preformatted">
                {JSON.stringify(additionalData, null, 2)}
              </pre>
            </div>
          </section>
        )}

        <section className="app-section">
          <div className="section-header">
            <h2>Weather Report</h2>
            <button
              type="button"
              className="primary-button"
              onClick={generateReport}
              disabled={reportGenerating || !currentWeather}
            >
              {reportGenerating ? 'Generating…' : 'Generate Report'}
            </button>
          </div>
          <ReportView report={report} />
        </section>
      </main>
    </div>
  )
}

export default Dashboard

