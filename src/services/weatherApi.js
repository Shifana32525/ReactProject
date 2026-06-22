export const getWeatherCondition = (weatherCode) => {
  const codes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Drizzle: Light",
    53: "Drizzle: Moderate",
    55: "Drizzle: Dense intensity",
    56: "Freezing Drizzle: Light",
    57: "Freezing Drizzle: Dense",
    61: "Rain: Slight",
    63: "Rain: Moderate",
    65: "Rain: Heavy",
    66: "Freezing Rain: Light",
    67: "Freezing Rain: Heavy",
    71: "Snow fall: Slight",
    73: "Snow fall: Moderate",
    75: "Snow fall: Heavy",
    77: "Snow grains",
    80: "Rain showers: Slight",
    81: "Rain showers: Moderate",
    82: "Rain showers: Violent",
    85: "Snow showers: Slight",
    86: "Snow showers: Heavy",
    95: "Thunderstorm: Slight or moderate",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail",
  };
  return codes[weatherCode] || "Unknown condition";
};

export const fetchWeather = async (cityName) => {
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      cityName
    )}&count=1`
  );
  if (!geoResponse.ok) {
    throw new Error("Network error during geocoding");
  }
  const geoData = await geoResponse.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found");
  }
  const latitude = geoData.results[0].latitude;
  const longitude = geoData.results[0].longitude;
  const cityNameResolved = geoData.results[0].name;

  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`
  );
  if (!weatherResponse.ok) {
    throw new Error("Network error during weather fetch");
  }
  const weatherData = await weatherResponse.json();

  return {
    cityName: cityNameResolved,
    temperature: weatherData.current.temperature_2m,
    temperatureUnit: weatherData.current_units.temperature_2m,
    windSpeed: weatherData.current.wind_speed_10m,
    windSpeedUnit: weatherData.current_units.wind_speed_10m,
    weatherCondition: getWeatherCondition(weatherData.current.weather_code),
    weatherCode: weatherData.current.weather_code,
    timeOfObservation: weatherData.current.time,
  };
};
