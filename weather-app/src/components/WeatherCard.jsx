import { formatTemperature, formatWind } from '../utils/formatters.js'

function WeatherCard({ title, data, unit = 'metric', highlight = false }) {
  if (!data) return null

  const {
    temperature,
    feelslike,
    humidity,
    wind_speed,
    wind_dir,
    pressure,
    uv_index,
    weather_descriptions,
    weather_icons,
    observation_time,
  } = data

  const description =
    Array.isArray(weather_descriptions) && weather_descriptions.length > 0
      ? weather_descriptions[0]
      : ''

  const icon =
    Array.isArray(weather_icons) && weather_icons.length > 0
      ? weather_icons[0]
      : null

  return (
    <div className={`card weather-card ${highlight ? 'card-highlight' : ''}`}>
      <div className="card-header">
        <h3>{title}</h3>
        {observation_time && (
          <span className="meta">Observed at {observation_time}</span>
        )}
      </div>
      <div className="weather-main">
        <div className="weather-temp">
          <p className="temperature">
            {formatTemperature(temperature, unit)}
          </p>
          <p className="feels-like">
            Feels like {formatTemperature(feelslike, unit)}
          </p>
          <p className="description">{description}</p>
        </div>
        {icon && (
          <div className="weather-icon">
            <img src={icon} alt={description || 'Weather icon'} />
          </div>
        )}
      </div>
      <div className="weather-details">
        <div className="detail">
          <span className="label">Humidity</span>
          <span className="value">{humidity != null ? `${humidity}%` : '–'}</span>
        </div>
        <div className="detail">
          <span className="label">Wind</span>
          <span className="value">
            {formatWind(wind_speed, wind_dir, unit)}
          </span>
        </div>
        <div className="detail">
          <span className="label">Pressure</span>
          <span className="value">
            {pressure != null ? `${pressure} hPa` : '–'}
          </span>
        </div>
        <div className="detail">
          <span className="label">UV Index</span>
          <span className="value">{uv_index ?? '–'}</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard

