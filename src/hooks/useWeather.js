import { useState, useEffect } from 'react'
import { aggregateForecast } from '../utils/weatherUtils'

const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY
const BASE = 'https://api.openweathermap.org/data/2.5'

function currentUrl(city) {
  return `${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
}

function forecastUrl(city) {
  return `${BASE}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
}

function normalizeWeather(data) {
  return {
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    condition: data.weather[0].main,
    description: data.weather[0].description,
    iconCode: data.weather[0].icon,
    cityName: data.name,
    country: data.sys.country,
  }
}

export function useWeather(city) {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!city) return
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    Promise.all([
      fetch(currentUrl(city), { signal: controller.signal }),
      fetch(forecastUrl(city), { signal: controller.signal }),
    ])
      .then(([r1, r2]) => Promise.all([r1.json(), r2.json()]))
      .then(([currentData, forecastData]) => {
        if (currentData.cod !== 200) throw new Error(currentData.message)
        setWeather(normalizeWeather(currentData))
        setForecast(aggregateForecast(forecastData.list))
      })
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [city])

  return { weather, forecast, loading, error }
}
