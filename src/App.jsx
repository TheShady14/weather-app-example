import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (location) => {
    const apiKey = "ab056b9b90d64af3ab2123112240910"; // Weather API key
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

    try {
      const response = await axios.get(url);
      setWeather(response.data);
      setError(""); // Clear any previous errors
    } catch (err) {
      setError("City not found. Please try again.");
      setWeather(null); // Clear the weather data if an error occurs
    }
  };

  // Fetch weather for the entered city
  const fetchCityWeather = () => {
    if (!city) return;
    fetchWeather(city);
  };

  // Fetch weather for the user's current geolocation
  const getGeolocationWeather = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeather(`${latitude},${longitude}`);
      },
      () => {
        setError("Unable to retrieve your location.");
      }
    );
  };

  // Fetch user's location weather when the app loads
  useEffect(() => {
    getGeolocationWeather();
  }, []);

  const handleInputChange = (e) => {
    setCity(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchCityWeather();
    }
  };

  return (
    <div className="weather-app">
      <h1>Weather App</h1>
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        <button onClick={fetchCityWeather}>Get Weather</button>
      </div>
      {error && <p className="error">{error}</p>}
      {weather && (
        <div className="weather-info">
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>
          <p>Temperature: {weather.current.temp_c}°C</p>
          <p>Condition: {weather.current.condition.text}</p>
          <img
            src={weather.current.condition.icon}
            alt={weather.current.condition.text}
          />
        </div>
      )}
    </div>
  );
};

export default App;
