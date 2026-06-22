import { useState } from "react";
import Search from "./components/Search";
import ForecastCard from "./components/ForecastCard";
import { fetchWeather } from "./services/weatherApi";
import "./index.css";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSearch = async (cityName) => {
    setIsLoading(true);
    setErrorMessage("");
    setWeatherData(null);

    try {
      const data = await fetchWeather(cityName);
      setWeatherData(data);
    } catch (error) {
      setErrorMessage(error.message || "Failed to fetch weather data.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="weather-widget">
        <h1 className="app-title">Weather Search</h1>
        <Search onSearch={handleSearch} />

        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        )}

        {errorMessage && (
          <div className="error-state">
            <p>{errorMessage}</p>
          </div>
        )}

        {weatherData && !isLoading && !errorMessage && (
          <ForecastCard weatherData={weatherData} />
        )}
      </div>
    </div>
  );
};

export default App;
