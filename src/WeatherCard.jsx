import { useEffect, useState } from 'react'

const WEATHER_API_URL =
    'https://dev1.codes/api/scraper/worcester-weather?category=daily-10day&limit=24'

function WeatherCard() {
    const [forecastDays, setForecastDays] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const loadWeather = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await fetch(WEATHER_API_URL)
                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`)
                }

                const data = await response.json()

                if (!data.success) {
                    throw new Error('API returned success: false')
                }

                setForecastDays(data.data ?? [])
            } catch (err) {
                setError(err.message || 'Could not load weather data.')
            } finally {
                setLoading(false)
            }
        }

        loadWeather()
    }, [])

    return (
        <section id="ten-day-card" className="weather-card" aria-live="polite">
            <h2>10-Day Forecast (Worcester, MA)</h2>

            {loading && <p>Loading forecast...</p>}
            {error && <p className="weather-error">Error: {error}</p>}

            {!loading && !error && (
                <ul className="weather-list">
                    {forecastDays.map((day) => (
                        <li
                            key={`${day.validTimeUtc}-${day.dayOfWeek}`}
                            className="weather-list-item"
                        >
                            <div>
                                <strong>{day.dayOfWeek}</strong>
                                <p>{day.narrative}</p>
                            </div>
                            <p>
                                High: {day.highTemp}°F | Low: {day.lowTemp}°F
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default WeatherCard
