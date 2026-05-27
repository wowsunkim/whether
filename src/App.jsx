import { useState } from 'react'
import { useWeather } from './hooks/useWeather'
import { getConditionKey } from './utils/weatherUtils'
import CityTabs from './components/CityTabs'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import WeeklyForecast from './components/WeeklyForecast'

export default function App() {
  const [activeCity, setActiveCity] = useState('Seoul')
  const { weather, forecast, loading, error } = useWeather(activeCity)

  const condition = weather ? getConditionKey(weather.condition) : 'clear'

  return (
    <div className="app-wrapper" data-condition={condition}>
      <header className="app-header">
        <CityTabs activeCity={activeCity} onSelect={setActiveCity} />
        <SearchBar onSearch={setActiveCity} />
      </header>

      <main className="app-main">
        {loading && (
          <div className="loading-spinner">
            <div className="spinner" />
          </div>
        )}

        {!loading && error && (
          <div className="error-banner" role="alert">
            {error === 'city not found'
              ? 'City not found. Please check the name and try again.'
              : `Error: ${error}`}
          </div>
        )}

        {!loading && !error && weather && (
          <WeatherCard data={weather} />
        )}

        {!loading && !error && forecast && (
          <WeeklyForecast days={forecast} />
        )}
      </main>
    </div>
  )
}
