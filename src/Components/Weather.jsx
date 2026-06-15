import { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "d1614b6cdd9b59ea91ccdad59df8e988";

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
    } catch (error) {
      alert("City Not Found");
    }
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>
      </div>

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>

          <h1>{Math.round(weather.main.temp)}°C</h1>

          <p>{weather.weather[0].main}</p>

          <div className="details">
            <div>
              <h3>Humidity</h3>
              <p>{weather.main.humidity}%</p>
            </div>

            <div>
              <h3>Wind</h3>
              <p>{weather.wind.speed} km/h</p>
            </div>

            <div>
              <h3>Feels Like</h3>
              <p>{weather.main.feels_like}°C</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;