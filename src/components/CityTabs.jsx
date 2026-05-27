const CITIES = ['Seoul', 'New York', 'London', 'Tokyo', 'Paris', 'Sydney', 'Dubai']

export default function CityTabs({ activeCity, onSelect }) {
  return (
    <nav className="city-tabs" role="tablist">
      {CITIES.map(city => (
        <button
          key={city}
          role="tab"
          aria-selected={city === activeCity}
          className={`city-tab${city === activeCity ? ' city-tab--active' : ''}`}
          onClick={() => onSelect(city)}
        >
          {city}
        </button>
      ))}
    </nav>
  )
}
