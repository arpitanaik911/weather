import { useCallback, useState } from 'react'
import {
  getAdditionalFeatures,
  getCurrentWeather,
  getHistoricalWeather,
} from '../services/weatherService.js'
import { generateWeatherReport } from '../utils/reportGenerator.js'

export function useWeather() {
  const [location, setLocation] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [unit, setUnit] = useState('metric')

  const [currentWeather, setCurrentWeather] = useState(null)
  const [historicalWeather, setHistoricalWeather] = useState(null)
  const [additionalData, setAdditionalData] = useState(null)

  const [loadingCurrent, setLoadingCurrent] = useState(false)
  const [loadingHistorical, setLoadingHistorical] = useState(false)
  const [reportGenerating, setReportGenerating] = useState(false)

  const [errorCurrent, setErrorCurrent] = useState('')
  const [errorHistorical, setErrorHistorical] = useState('')

  const [report, setReport] = useState(null)

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'))
  }

  const search = useCallback(
    async (query) => {
      const trimmed = query.trim()
      if (!trimmed) {
        setErrorCurrent('Please enter a city or city, country.')
        return
      }

      setLoadingCurrent(true)
      setErrorCurrent('')

      try {
        const result = await getCurrentWeather(trimmed)
        setCurrentWeather(result.current)
        setAdditionalData(await getAdditionalFeatures(trimmed))
        setReport(null)
      } catch (error) {
        if (error.message === 'Location is required') {
          setErrorCurrent('Please enter a valid location.')
        } else {
          setErrorCurrent(
            error.message ||
              'Unable to fetch current weather. Please try again later.',
          )
        }
        setCurrentWeather(null)
      } finally {
        setLoadingCurrent(false)
      }
    },
    [setCurrentWeather],
  )

  const loadHistorical = useCallback(
    async (date) => {
      if (!location.trim()) {
        setErrorHistorical('Enter a location first.')
        return
      }
      if (!date) {
        setErrorHistorical('Please select a date.')
        return
      }

      setLoadingHistorical(true)
      setErrorHistorical('')

      try {
        const result = await getHistoricalWeather(location.trim(), date)
        setHistoricalWeather(result.historical)
        setReport(null)
      } catch (error) {
        if (error.type === 'plan') {
          setErrorHistorical(
            'Historical data is not available on your Weatherstack plan.',
          )
        } else {
          setErrorHistorical(
            error.message ||
              'Unable to fetch historical weather. Please try again.',
          )
        }
        setHistoricalWeather(null)
      } finally {
        setLoadingHistorical(false)
      }
    },
    [location],
  )

  const generateReportHandler = useCallback(() => {
    if (!currentWeather) return

    setReportGenerating(true)
    try {
      const locationMeta =
        additionalData?.location ||
        additionalData?.raw?.location || {
          name: location || 'Unknown location',
        }

      const generated = generateWeatherReport({
        location: locationMeta,
        current: currentWeather,
        historical: historicalWeather,
        additional: additionalData,
      })

      setReport(generated)
    } finally {
      setReportGenerating(false)
    }
  }, [additionalData, currentWeather, historicalWeather, location])

  return {
    location,
    setLocation,
    selectedDate,
    setSelectedDate,
    unit,
    toggleUnit,
    currentWeather,
    historicalWeather,
    additionalData,
    loadingCurrent,
    loadingHistorical,
    errorCurrent,
    errorHistorical,
    report,
    reportGenerating,
    search,
    loadHistorical,
    generateReport: generateReportHandler,
  }
}

