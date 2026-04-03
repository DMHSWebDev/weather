import { useEffect, useState } from 'react'

// API endpoint for the hourly forecast demo.
const HOURLY_API_URL =
    'https://dev1.codes/api/scraper/worcester-weather?category=hourly-15day&limit=24'

// Converts API time like "2026-03-30T14:00:00-0400" into "2:00 PM".
function formatHour(timeLocal) {
    const hourText = timeLocal?.slice(11, 13)
    const hour24 = Number(hourText)

    if (Number.isNaN(hour24)) return 'Time'

    const hour12 = hour24 % 12 || 12
    const period = hour24 >= 12 ? 'PM' : 'AM'
    return `${hour12}:00 ${period}`
}

function HourlyWeatherCard() {
    // `useState` stores values that can change over time and trigger a re-render.
    // `hours`: the hourly forecast rows from the API.
    const [hours, setHours] = useState([])
    // `loading`: true while the fetch request is in progress.
    const [loading, setLoading] = useState(true)
    // `error`: message shown if the request fails.
    const [error, setError] = useState('')

    // `useEffect` runs side effects (like API calls) after the component renders.
    // The empty dependency array `[]` means: run once on initial load.
    useEffect(() => {
        const loadHourlyWeather = async () => {
            try {
                setLoading(true)
                setError('')

                // Make the HTTP request to your weather API.
                const response = await fetch(HOURLY_API_URL)
                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`)
                }

                // Convert response body from JSON text into a JavaScript object.
                const data = await response.json()

                if (!data.success) {
                    throw new Error('API returned success: false')
                }

                // Save the API's hourly list (`leaders`) into state.
                setHours(data.data ?? [])
            } catch (err) {
                // If anything fails, show a friendly message in the UI.
                setError(err.message || 'Could not load hourly weather data.')
            } finally {
                // Runs whether success or failure; stops loading state.
                setLoading(false)
            }
        }

        // Call the async loader function.
        loadHourlyWeather()
    }, [])

    return (
        <section id="hourly-card" className="weather-card" aria-live="polite">
            <h2>24-Hour Forecast (Worcester, MA)</h2>

            {loading && <p>Loading hourly forecast...</p>}
            {error && <p className="weather-error">Error: {error}</p>}

            {!loading && !error && (
                <ul className="weather-list">
                    {/* Render one list item per hourly forecast entry. */}
                    {hours.map((hour) => (
                        <li key={hour.timeUtc} className="weather-list-item">
                            <div className="weather-row">
                                <strong>{formatHour(hour.timeLocal)}</strong>
                                <span>{hour.phraseLong}</span>
                            </div>
                            <p>
                                Temp: {hour.temperature}°F | Feels Like: {hour.feelsLike}°F
                            </p>
                            <p className="weather-meta">
                                Rain: {hour.precipChance}% | Humidity: {hour.humidity}% | Wind:{' '}
                                {hour.windSpeedMph} mph {hour.windDirection}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default HourlyWeatherCard
