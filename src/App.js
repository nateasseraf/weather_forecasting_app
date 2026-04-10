import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(false);

const API_KEY = "964c0874f620c0a11240fe1616cb4203";

  async function handleSearch(cityName) {
    if (!cityName) {
      setWeather(null);
      setForecast([]);
      setError("Please enter a city name.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Current weather request
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=${unit}`
      );

      if (!weatherResponse.ok) {
        throw new Error("City not found");
      }

      const weatherData = await weatherResponse.json();
      setWeather(weatherData);

      // 4-day forecast request
      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=${unit}`
      );

      if (!forecastResponse.ok) {
        throw new Error("Forecast could not be loaded");
      }

      const forecastData = await forecastResponse.json();

      // Pick one forecast item per day around 12:00 when possible
      const dailyForecast = getDailyForecast(forecastData.list);
      setForecast(dailyForecast);
    } catch (err) {
      setWeather(null);
      setForecast([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function getDailyForecast(forecastList) {
    const filteredDays = [];

    forecastList.forEach((item) => {
      if (item.dt_txt.includes("12:00:00")) {
        const date = new Date(item.dt_txt);

        filteredDays.push({
          ...item,
          weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
        });
      }
    });

    return filteredDays.slice(0, 4);
  }

  function handleToggleUnit() {
    if (unit === "metric") {
      setUnit("imperial");
    } else {
      setUnit("metric");
    }

    setWeather(null);
    setForecast([]);
  }

  return (
    <div className="app">
      <h1 className="app-title">Weather Forecast</h1>
      <p className="app-text">
        Get real-time weather conditions and insights for any city.
      </p>

      <button className="toggle-button" onClick={handleToggleUnit}>
        View in {unit === "metric" ? "°F" : "°C"}
      </button>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="loading-text">Loading weather data...</p>}

      {error && <p className="error-text">{error}</p>}

      {weather && !loading && <WeatherCard weather={weather} unit={unit} />}

      {forecast.length > 0 && !loading && (
        <ForecastList forecast={forecast} unit={unit} />
      )}
    </div>
  );
}

export default App;