import { safeNumber } from './formatters.js'

function buildComparison(currentTemp, historicalTemp) {
  const current = safeNumber(currentTemp)
  const historical = safeNumber(historicalTemp)

  if (current == null || historical == null) {
    return {
      summary: 'Not enough data to compare current and historical temperature.',
      delta: null,
      trend: 'none',
    }
  }

  const delta = current - historical
  let trend = 'same'
  if (delta > 0.5) trend = 'warmer'
  else if (delta < -0.5) trend = 'cooler'

  return {
    summary: `Current temperature is ${delta > 0 ? 'higher' : delta < 0 ? 'lower' : 'about the same'} than the selected historical day by ${Math.abs(delta).toFixed(1)}°C.`,
    delta,
    trend,
  }
}

function buildAdditionalInsights({ humidity, windSpeed, uvIndex }) {
  const insights = []

  const h = safeNumber(humidity)
  if (h != null) {
    if (h >= 80) insights.push('Very humid conditions may feel uncomfortable.')
    else if (h >= 60) insights.push('Moderately humid; it can feel a bit sticky.')
  }

  const w = safeNumber(windSpeed)
  if (w != null) {
    if (w >= 40) insights.push('Strong winds present; secure loose objects and take care outdoors.')
    else if (w >= 20) insights.push('Breezy conditions with noticeable wind.')
  }

  const uv = safeNumber(uvIndex)
  if (uv != null) {
    if (uv >= 8) insights.push('Very high UV index; strong sun protection recommended.')
    else if (uv >= 6) insights.push('High UV index; sunscreen and shade are advisable.')
  }

  if (insights.length === 0) {
    insights.push('No significant warnings detected from humidity, wind, or UV index.')
  }

  return insights
}

export function generateWeatherReport({
  location,
  current,
  historical,
  additional,
}) {
  if (!location || !current) {
    return null
  }

  const locationName = [
    location.name,
    location.region,
    location.country,
  ]
    .filter(Boolean)
    .join(', ')

  const currentDate = new Date().toISOString().split('T')[0]

  const comparison = buildComparison(
    current.temperature,
    historical?.temperature,
  )

  const insights = buildAdditionalInsights({
    humidity: current.humidity,
    windSpeed: current.wind_speed,
    uvIndex: current.uv_index,
  })

  const json = {
    title: 'Weather Report',
    location: {
      name: location.name,
      region: location.region,
      country: location.country,
      timezone: location.timezone_id,
      lat: location.lat,
      lon: location.lon,
    },
    date: currentDate,
    current: {
      temperature: current.temperature,
      feelslike: current.feelslike,
      humidity: current.humidity,
      wind_speed: current.wind_speed,
      wind_dir: current.wind_dir,
      pressure: current.pressure,
      uv_index: current.uv_index,
      description: current.weather_descriptions?.[0] ?? null,
    },
    historical: historical
      ? {
          temperature: historical.temperature,
          feelslike: historical.feelslike,
          humidity: historical.humidity,
          wind_speed: historical.wind_speed,
          wind_dir: historical.wind_dir,
          pressure: historical.pressure,
          uv_index: historical.uv_index,
          description: historical.weather_descriptions?.[0] ?? null,
          date: historical.date ?? null,
        }
      : null,
    comparison,
    additional: additional ?? null,
    insights,
  }

  const lines = []
  lines.push('Weather Report')
  lines.push(`Location: ${locationName || 'Unknown'}`)
  lines.push(`Date: ${json.date}`)
  lines.push('')
  lines.push(`Current Temperature: ${current.temperature} °C`)
  if (historical) {
    lines.push(
      `Historical Temperature (${json.historical?.date || 'selected date'}): ${
        historical.temperature
      } °C`,
    )
  } else {
    lines.push('Historical Temperature: Not available')
  }
  lines.push(`Humidity: ${current.humidity != null ? `${current.humidity}%` : 'N/A'}`)
  lines.push(
    `Wind: ${current.wind_speed != null ? `${current.wind_speed} km/h` : 'N/A'} ${current.wind_dir ?? ''}`.trim(),
  )
  lines.push(
    `Summary: ${current.weather_descriptions?.[0] ?? 'No description provided.'}`,
  )
  lines.push('')
  lines.push('Comparison (Current vs Historical):')
  lines.push(`- ${comparison.summary}`)
  lines.push('')
  lines.push('Additional Insights:')
  insights.forEach((insight) => {
    lines.push(`- ${insight}`)
  })

  const text = lines.join('\n')

  return { json, text }
}

