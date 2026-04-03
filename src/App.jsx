import { useState } from 'react'
import './App.css'
import WeatherCard from './WeatherCard'
import HourlyWeatherCard from './HourlyWeatherCard'

function App() {
  const [activeCard, setActiveCard] = useState(null)

  return (
    <main id="center">
      <h1>Worcester Weather API Demo</h1>
      <p>Select a card. Only one forecast view is shown at a time.</p>

      <section className="jump-cards" aria-label="Forecast links">
        <button
          type="button"
          className={`jump-card ${activeCard === 'ten-day' ? 'active' : ''}`}
          onClick={() => setActiveCard('ten-day')}
        >
          <span className="jump-icon" aria-hidden="true">
            📅
          </span>
          <span>
            <strong>Ten Day</strong>
            <small>Daily highs, lows, and summary</small>
          </span>
        </button>

        <button
          type="button"
          className={`jump-card ${activeCard === 'hourly' ? 'active' : ''}`}
          onClick={() => setActiveCard('hourly')}
        >
          <span className="jump-icon" aria-hidden="true">
            ⏰
          </span>
          <span>
            <strong>Hourly</strong>
            <small>Next 24 hours from your API</small>
          </span>
        </button>
      </section>

      {!activeCard && (
        <p className="selection-hint">Choose Ten Day or Hourly to load that forecast.</p>
      )}

      {activeCard === 'ten-day' && <WeatherCard />}
      {activeCard === 'hourly' && <HourlyWeatherCard />}
    </main>
  )
}

export default App
