export default function WeeklyForecast({ days }) {
  return (
    <section className="weekly-forecast" aria-label="5-day forecast">
      {days.map(day => (
        <div key={day.date} className="forecast-day">
          <p className="forecast-day__label">{day.label}</p>
          <img
            src={`https://openweathermap.org/img/wn/${day.iconCode}@2x.png`}
            alt={day.condition}
            width="48"
            height="48"
          />
          <p className="forecast-day__high">{day.high}°</p>
          <p className="forecast-day__low">{day.low}°</p>
        </div>
      ))}
    </section>
  )
}
