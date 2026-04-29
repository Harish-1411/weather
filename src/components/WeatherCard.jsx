import WeatherIcon from "./WeatherIcon";
import StatPill from "./StatPill";

export default function WeatherCard({ data, theme }) {
  const { name, sys, main, weather, wind, visibility } = data;
  const condition = weather[0].main;
  const description = weather[0].description;
  const tempC = Math.round(main.temp - 273.15);
  const feelsLike = Math.round(main.feels_like - 273.15);
  const windKmh = Math.round(wind.speed * 3.6);
  const visKm = visibility ? (visibility / 1000).toFixed(1) : "N/A";

  // Format local time using timezone offset from API
  const localTime = new Date(Date.now() + data.timezone * 1000);
  const dateStr = localTime.toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
    timeZone: "UTC",
  });
  const timeStr = localTime.toLocaleTimeString("en-US", {
    hour: "2-digit", minute: "2-digit",
    timeZone: "UTC",
  });

  return (
    <div className={`w-full max-w-md mx-auto rounded-3xl ${theme.card} backdrop-blur-xl
      border border-white/20 shadow-2xl p-8 transition-all duration-500`}>

      {/* Location + Date */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-white/60" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <h1 className="text-white font-semibold text-xl tracking-tight">
            {name}, <span className="font-light opacity-80">{sys.country}</span>
          </h1>
        </div>
        <p className={`text-sm ${theme.accent} font-light`}>{dateStr} · {timeStr}</p>
      </div>

      {/* Icon + Temperature */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-start gap-1">
            <span className="text-white text-8xl font-thin leading-none">{tempC}</span>
            <span className="text-white/70 text-3xl mt-4 font-light">°C</span>
          </div>
          <p className="text-white/70 text-sm mt-2 capitalize font-light tracking-wide">{description}</p>
          <p className={`text-xs mt-1 ${theme.accent}`}>Feels like {feelsLike}°C</p>
        </div>
        <div className="drop-shadow-2xl opacity-90">
          <WeatherIcon condition={condition} size={90} />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mb-6" />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatPill icon="💧" label="Humidity" value={`${main.humidity}%`} badge={theme.badge} />
        <StatPill icon="🌬️" label="Wind" value={`${windKmh} km/h`} badge={theme.badge} />
        <StatPill icon="🌡️" label="Pressure" value={`${main.pressure} hPa`} badge={theme.badge} />
        <StatPill icon="👁️" label="Visibility" value={`${visKm} km`} badge={theme.badge} />
      </div>

      {/* Sunrise / Sunset */}
      <div className="flex justify-around mt-5 pt-5 border-t border-white/10">
        {[
          { icon: "🌅", label: "Sunrise", ts: sys.sunrise },
          { icon: "🌇", label: "Sunset",  ts: sys.sunset  },
        ].map(({ icon, label, ts }) => {
          const t = new Date((ts + data.timezone) * 1000).toLocaleTimeString("en-US", {
            hour: "2-digit", minute: "2-digit", timeZone: "UTC",
          });
          return (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-xl">{icon}</span>
              <span className="text-white/50 text-xs tracking-widest uppercase">{label}</span>
              <span className="text-white text-sm font-medium">{t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
