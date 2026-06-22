const getWeatherIcon = (code) => {
  if (code === 0 || code === 1) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    );
  }
  if (code === 2 || code === 3) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-cloud">
        <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.42-1.04-1.21-1.83-2.25-2.25C12.5 6.21 10.21 5 7.5 5 4.46 5 2 7.46 2 10.5a5.5 5.5 0 0 0 5.5 5.5h10" />
      </svg>
    );
  }
  if (code === 45 || code === 48) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-fog">
        <path d="M5 21h14M3 17h18M5 13h14M3 9h18M8 5h8" />
      </svg>
    );
  }
  if (
    (code >= 51 && code <= 57) ||
    (code >= 61 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-rain">
        <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
        <path d="M8 19v2M12 21v2M16 19v2M8 13v2M12 15v2M16 13v2" />
      </svg>
    );
  }
  if (
    (code >= 71 && code <= 77) ||
    (code >= 85 && code <= 86)
  ) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-snow">
        <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" />
        <path d="M8 16h.01M8 20h.01M12 18h.01M12 22h.01M16 16h.01M16 20h.01" />
      </svg>
    );
  }
  if (code === 95 || code === 96 || code === 99) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-lightning">
        <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58" />
        <path d="M13 11l-4 6h6l-4 6" />
      </svg>
    );
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-cloud">
      <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.42-1.04-1.21-1.83-2.25-2.25C12.5 6.21 10.21 5 7.5 5 4.46 5 2 7.46 2 10.5a5.5 5.5 0 0 0 5.5 5.5h10" />
    </svg>
  );
};

const ForecastCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const date = new Date(weatherData.timeOfObservation + "Z");
  const formattedTime =
    date.toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    }) + " (IST)";

  return (
    <div className="forecast-card">
      <h2 className="city-name">{weatherData.cityName}</h2>

      <div className="tiles-grid">
        {/* Temperature Tile */}
        <div className="tile">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-temp">
            <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
          </svg>
          <span className="tile-label">Temperature</span>
          <span className="tile-value">
            {weatherData.temperature} {weatherData.temperatureUnit}
          </span>
        </div>

        {/* Wind Speed Tile */}
        <div className="tile">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-wind">
            <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
          </svg>
          <span className="tile-label">Wind Speed</span>
          <span className="tile-value">
            {weatherData.windSpeed} {weatherData.windSpeedUnit}
          </span>
        </div>

        {/* Weather Condition Tile (Full Width) */}
        <div className="tile tile-horizontal">
          <div className="tile-icon-wrapper">
            {getWeatherIcon(weatherData.weatherCode)}
          </div>
          <div className="tile-info">
            <span className="tile-label">Condition</span>
            <span className="tile-value">{weatherData.weatherCondition}</span>
          </div>
        </div>

        {/* Observation Time Tile (Full Width) */}
        <div className="tile tile-horizontal">
          <div className="tile-icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tile-icon icon-time">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className="tile-info">
            <span className="tile-label">Observation Time</span>
            <span className="tile-value">{formattedTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard;
