export default function WeatherCard({ data }) {
  const { temp, feelsLike, humidity, windSpeed, condition, description, iconCode, cityName, country } = data

  return (
    <article className="weather-card">
      <div className="weather-card__location">
        <h1>{cityName}</h1>
        <span className="weather-card__country">{country}</span>
      </div>
      <div className="weather-card__main">
        <img
          src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
          alt={condition}
          width="80"
          height="80"
        />
        <p className="weather-card__temp">{Math.round(temp)}°C</p>
        <p className="weather-card__condition">{description}</p>
      </div>
      <div className="weather-card__details">
        <div className="detail-item">
          <span className="detail-label">Feels like</span>
          <span className="detail-value">{Math.round(feelsLike)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{windSpeed} m/s</span>
        </div>
      </div>
    </article>
  )
}
