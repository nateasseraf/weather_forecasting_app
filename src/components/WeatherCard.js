function WeatherCard({ weather, unit }) {
  const tempSymbol = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";

  function getWeatherIcon(description) {
    const lowerDescription = description.toLowerCase();

    if (lowerDescription.includes("clear")) return "☀️";
    if (lowerDescription.includes("few clouds")) return "🌤️";
    if (lowerDescription.includes("scattered clouds")) return "⛅";
    if (lowerDescription.includes("broken clouds")) return "☁️";
    if (lowerDescription.includes("overcast")) return "☁️";
    if (lowerDescription.includes("thunderstorm")) return "⛈️";
    if (lowerDescription.includes("drizzle")) return "🌦️";
    if (lowerDescription.includes("rain")) return "🌧️";
    if (lowerDescription.includes("snow")) return "❄️";
    if (lowerDescription.includes("mist")) return "🌫️";
    if (lowerDescription.includes("fog")) return "🌫️";

    return "🌤️";
  }

  const weatherDescription = weather.weather[0].description;
  const weatherIcon = getWeatherIcon(weatherDescription);

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div>
          <h2 className="city-name">
            {weather.name}, {weather.sys.country}
          </h2>
        </div>

        <div className="weather-emoji">{weatherIcon}</div>
      </div>

      <div className="main-temp">
        {Math.round(weather.main.temp)}{tempSymbol}
      </div>

      <div className="weather-details-grid">
        <div className="detail-box">
          <p className="detail-label">Feels like</p>
          <p className="detail-value">
            {Math.round(weather.main.feels_like)}{tempSymbol}
          </p>
        </div>

        <div className="detail-box">
          <p className="detail-label">Humidity</p>
          <p className="detail-value">{weather.main.humidity}%</p>
        </div>

        <div className="detail-box">
          <p className="detail-label">Wind speed</p>
          <p className="detail-value">
            {weather.wind.speed} {windUnit}
          </p>
        </div>

        <div className="detail-box">
          <p className="detail-label">Weather</p>
          <p className="detail-value" style={{ textTransform: "capitalize" }}>
            {weatherDescription}
          </p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;