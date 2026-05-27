export function aggregateForecast(list) {
  const byDay = {}
  list.forEach(entry => {
    const date = entry.dt_txt.split(' ')[0]
    if (!byDay[date]) byDay[date] = []
    byDay[date].push(entry)
  })

  return Object.entries(byDay)
    .slice(0, 5)
    .map(([date, entries]) => {
      const temps = entries.map(e => e.main.temp)
      const noon =
        entries.find(e => e.dt_txt.includes('12:00:00')) ||
        entries[Math.floor(entries.length / 2)]
      return {
        date,
        high: Math.round(Math.max(...temps)),
        low: Math.round(Math.min(...temps)),
        iconCode: noon.weather[0].icon,
        condition: noon.weather[0].main,
        label: formatDayLabel(date),
      }
    })
}

export function formatDayLabel(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const today = new Date()
  if (d.toDateString() === today.toDateString()) return 'Today'
  return d.toLocaleDateString('en-US', { weekday: 'short' })
}

export function getConditionKey(conditionMain) {
  const map = {
    Clear: 'clear',
    Clouds: 'clouds',
    Rain: 'rain',
    Drizzle: 'rain',
    Thunderstorm: 'rain',
    Snow: 'snow',
    Mist: 'clouds',
    Fog: 'clouds',
    Haze: 'clouds',
  }
  return map[conditionMain] ?? 'clear'
}
