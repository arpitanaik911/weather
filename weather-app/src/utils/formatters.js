export function formatTemperature(value, unit = 'metric') {
  if (value == null || Number.isNaN(Number(value))) return '–'
  const numeric = Number(value)

  if (unit === 'imperial') {
    const fahrenheit = numeric * (9 / 5) + 32
    return `${fahrenheit.toFixed(1)} °F`
  }

  return `${numeric.toFixed(1)} °C`
}

export function formatWind(speed, direction, unit = 'metric') {
  if (speed == null && !direction) return '–'

  let label = ''
  let numeric = null

  if (speed != null && !Number.isNaN(Number(speed))) {
    numeric = Number(speed)
    if (unit === 'imperial') {
      const mph = numeric * 0.621371
      label = `${mph.toFixed(1)} mph`
    } else {
      label = `${numeric.toFixed(1)} km/h`
    }
  }

  if (direction) {
    return label ? `${label} ${direction}` : direction
  }

  return label || '–'
}

export function safeNumber(value) {
  if (value == null || Number.isNaN(Number(value))) return null
  return Number(value)
}

