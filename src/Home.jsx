import axios from 'axios';
import { useEffect, useState } from 'react';
import './Home.css';

function Home() {
  const [city, setCity] = useState('Kathmandu');
  const [temperature, setTemperature] = useState(null);
  const [unit, setUnit] = useState(() => {
    const savedUnit = localStorage.getItem('unit');
    return ['C', 'F', 'K'].includes(savedUnit) ? savedUnit : 'C';
  });
  const [humidity, setHumidity] = useState(null);
  const [condition, setCondition] = useState('');
  const [error, setError] = useState('');
  const [loadedCity, setLoadedCity] = useState(null);

  const cities = ['Kathmandu', 'London', 'Tokyo', 'New York', 'Sydney'];

  useEffect(() => {
    let active = true;
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY?.trim();

    const fetchWeatherData = async () => {
      if (!apiKey) {
        setError('Weather API key is missing.');
        setLoadedCity(city);
        return;
      }

      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(apiKey)}`
        );

        if (!active) return;

        setTemperature(response.data.main.temp - 273.15);
        setHumidity(response.data.main.humidity);
        setCondition(response.data.weather[0].description);
        setError('');
        setLoadedCity(city);
      } catch {
        if (!active) return;

        setError('Unable to fetch weather data. Please check your API key and try again.');
        setLoadedCity(city);
      }
    };

    void fetchWeatherData();

    return () => {
      active = false;
    };
  }, [city]);

  useEffect(() => {
    localStorage.setItem('unit', unit);
  }, [unit]);

  const convertedTemperature =
    temperature !== null
      ? unit === 'F'
        ? (temperature * 9 / 5) + 32
        : unit === 'K'
          ? temperature + 273.15
          : temperature
      : null;
  const isLoading = loadedCity !== city;

  return (
    <main className="weather-page">
      <h1>Weather App</h1>

      <div className="weather-controls">
        <div className="weather-field">
          <label htmlFor="city-select">Select city</label>
          <select
            id="city-select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div className="weather-field">
          <label htmlFor="temperature-unit">Temperature unit</label>
          <select
            id="temperature-unit"
            value={unit}
            onChange={(event) => setUnit(event.target.value)}
          >
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
            <option value="K">Kelvin (K)</option>
          </select>
        </div>
      </div>

      <section className="weather-results" aria-live="polite">
        <h2>{city}</h2>
        {isLoading ? (
          <p>Loading weather...</p>
        ) : error ? (
          <p className="weather-error" role="alert">{error}</p>
        ) : (
          <div className="weather-metrics">
            <article className="weather-metric">
              <h3>Temperature</h3>
              <p>
                {convertedTemperature !== null
                  ? `${convertedTemperature.toFixed(2)} ${unit === 'K' ? 'K' : `°${unit}`}`
                  : 'Loading...'}
              </p>
            </article>
            <article className="weather-metric">
              <h3>Humidity</h3>
              <p>{humidity !== null ? `${humidity}%` : 'Loading...'}</p>
            </article>
            <article className="weather-metric">
              <h3>Conditions</h3>
              <p>{condition || 'Loading...'}</p>
            </article>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
