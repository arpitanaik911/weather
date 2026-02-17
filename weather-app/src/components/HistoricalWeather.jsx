import WeatherCard from './WeatherCard.jsx'
import LoadingSpinner from './LoadingSpinner.jsx'

function HistoricalWeather({
  date,
  setDate,
  onFetch,
  loading,
  error,
  data,
  unit = 'metric',
}) {
  return (
    <div className="historical-section">
      <div className="historical-controls">
        <input
          type="date"
          className="input"
          value={date || ''}
          onChange={(e) => setDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
        />
        <button
          type="button"
          className="secondary-button"
          onClick={onFetch}
          disabled={loading || !date}
        >
          {loading ? 'Fetching…' : 'Fetch Historical'}
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
      {loading && <LoadingSpinner label="Loading historical data" />}
      {!loading && data && (
        <WeatherCard title="On selected date" data={data} unit={unit} />
      )}
    </div>
  )
}

export default HistoricalWeather

