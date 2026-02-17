const BASE_URL = 'http://api.weatherstack.com'

function getApiKey() {
  const key = import.meta.env.VITE_WEATHERSTACK_API_KEY
  if (!key) {
    console.warn(
      'Weatherstack API key is not set. Define VITE_WEATHERSTACK_API_KEY in your .env file.',
    )
  }
  return key
}

async function request(path, params) {
  const apiKey = getApiKey()
  const searchParams = new URLSearchParams({
    access_key: apiKey || '',
    ...params,
  })

  const url = `${BASE_URL}/${path}?${searchParams.toString()}`

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(`Network error: ${response.status}`)
    }

    if (data && data.success === false && data.error) {
      const error = new Error(data.error.info || 'Weatherstack API error')
      error.code = data.error.code
      error.type = 'api'
      throw error
    }

    return data
  } catch (error) {
    if (error.name === 'AbortError') {
      const timeoutError = new Error('Request timed out. Please try again.')
      timeoutError.type = 'timeout'
      throw timeoutError
    }

    if (!error.type) {
      error.type = 'network'
    }

    throw error
  } finally {
    clearTimeout(timeout)
  }
}

export async function getCurrentWeather(query) {
  if (!query) {
    throw new Error('Location is required')
  }

  const data = await request('current', {
    query,
  })

  return {
    location: data.location,
    current: data.current,
    raw: data,
  }
}

export async function getHistoricalWeather(query, date) {
  if (!query || !date) {
    throw new Error('Location and date are required')
  }

  try {
    const data = await request('historical', {
      query,
      historical_date: date,
    })

    const historicalForDate = data.historical?.[date]?.[0] || data.historical?.[date]

    return {
      location: data.location,
      historical: {
        date,
        ...(historicalForDate || {}),
      },
      raw: data,
    }
  } catch (error) {
    if (error.type === 'api') {
      const planLimited =
        error.code === 603 || error.code === 605 || error.code === 104
      if (planLimited) {
        const wrapper = new Error(
          'Historical data is not available on your current Weatherstack plan.',
        )
        wrapper.type = 'plan'
        throw wrapper
      }
    }
    throw error
  }
}

export async function getForecastWeather(query) {
  if (!query) {
    throw new Error('Location is required')
  }

  try {
    const data = await request('forecast', {
      query,
      forecast_days: 3,
    })

    return {
      location: data.location,
      forecast: data.forecast,
      raw: data,
    }
  } catch (error) {
    if (error.type === 'api') {
      const planLimited =
        error.code === 603 || error.code === 605 || error.code === 104
      if (planLimited) {
        const wrapper = new Error(
          'Forecast is not available on your current Weatherstack plan.',
        )
        wrapper.type = 'plan'
        throw wrapper
      }
    }
    throw error
  }
}

export async function getAdditionalFeatures(query) {
  if (!query) {
    throw new Error('Location is required')
  }

  const currentData = await getCurrentWeather(query)

  const extras = {
    request: currentData.raw?.request ?? null,
    location: currentData.location ?? null,
    current: currentData.current ?? null,
  }

  return extras
}

