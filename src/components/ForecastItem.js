function ForecastItem({ day, unit }) {
  const tempSymbol = unit === "metric" ? "°C" : "°F";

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

  const weatherDescription = day.weather[0].description;
  const weatherIcon = getWeatherIcon(weatherDescription);

  return (
    <div className="forecast-card">
      <p className="forecast-day">{day.weekday}</p>
      <div className="forecast-emoji">{weatherIcon}</div>
      <p className="forecast-temp">{Math.round(day.main.temp)}{tempSymbol}</p>
      <p className="forecast-description">{weatherDescription}</p>
    </div>
  );
}

export default ForecastItem;