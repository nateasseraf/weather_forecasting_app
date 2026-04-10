import ForecastItem from "./ForecastItem";

function ForecastList({ forecast, unit }) {
  return (
    <div className="forecast-section">
      <h2 className="forecast-title">4-Day Forecast</h2>

      <div className="forecast-grid">
        {forecast.map((day) => (
          <ForecastItem key={day.dt} day={day} unit={unit} />
        ))}
      </div>
    </div>
  );
}

export default ForecastList;