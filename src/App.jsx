import { useState, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorCard from "./components/ErrorCard";
import PlaceholderCard from "./components/PlaceholderCard";
import AmbientOrbs from "./components/AmbientOrbs";

import { API_KEY, API_BASE } from "./config/api";
import { THEMES, getTheme } from "./utils/theme";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(THEMES.default);

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${API_BASE}?q=${city}&appid=${API_KEY}`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
      setTheme(getTheme(data.weather[0].main));
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setTheme(THEMES.default);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className={`min-h-screen bg-linear-to-br ${theme.bg}`}>
      <AmbientOrbs theme={theme} />

      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <SearchBar onSearch={fetchWeather} loading={loading} />

        {loading && <p className="text-white">Loading...</p>}
        {error && <ErrorCard message={error} />}
        {weather && <WeatherCard data={weather} theme={theme} />}
        {!weather && !loading && !error && <PlaceholderCard />}
      </div>
    </div>
  );
}