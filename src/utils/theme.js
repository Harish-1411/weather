export const THEMES = {
  clear: {
    bg: "from-amber-400 via-orange-400 to-rose-500", card: "bg-white/15", accent: "text-amber-200", badge: "bg-amber-400/30 text-amber-100", orb1: "bg-amber-300/40", orb2: "bg-orange-400/30", label: "Sunny",
  },
  clouds: {
    bg: "from-slate-500 via-slate-600 to-slate-800", card: "bg-white/10", accent: "text-slate-300", badge: "bg-slate-400/30 text-slate-200", orb1: "bg-slate-400/30", orb2: "bg-slate-500/30", label: "Cloudy",
  },
  rain: {
    bg: "from-blue-700 via-blue-800 to-indigo-900", card: "bg-white/10", accent: "text-blue-200", badge: "bg-blue-400/30 text-blue-100", orb1: "bg-blue-400/30", orb2: "bg-indigo-500/30", label: "Rainy",
  },
  drizzle: {
    bg: "from-cyan-600 via-blue-700 to-slate-800", card: "bg-white/10", accent: "text-cyan-200", badge: "bg-cyan-400/30 text-cyan-100", orb1: "bg-cyan-400/30", orb2: "bg-blue-500/30", label: "Drizzle",
  },
  thunderstorm: {
    bg: "from-gray-800 via-purple-900 to-gray-900", card: "bg-white/10", accent: "text-purple-300", badge: "bg-purple-500/30 text-purple-200", orb1: "bg-purple-500/30", orb2: "bg-gray-600/30", label: "Thunderstorm",
  },
  snow: {
    bg: "from-blue-100 via-indigo-200 to-blue-300", card: "bg-white/25", accent: "text-indigo-600", badge: "bg-white/40 text-indigo-700", orb1: "bg-white/50", orb2: "bg-blue-200/50", label: "Snowy",
  },
  mist: {
    bg: "from-teal-600 via-teal-700 to-slate-700", card: "bg-white/10", accent: "text-teal-200", badge: "bg-teal-400/30 text-teal-100", orb1: "bg-teal-400/30", orb2: "bg-slate-500/30", label: "Misty",
  },
  default: {
    bg: "from-violet-700 via-purple-800 to-indigo-900", card: "bg-white/10", accent: "text-violet-200", badge: "bg-violet-400/30 text-violet-100", orb1: "bg-violet-400/30", orb2: "bg-indigo-500/30", label: "Weather",
  }
};

export function getTheme(condition = "") {
  const c = condition.toLowerCase();

  if (c.includes("clear")) return THEMES.clear;
  if (c.includes("cloud")) return THEMES.clouds;
  if (c.includes("rain")) return THEMES.rain;
  if (c.includes("drizzle")) return THEMES.drizzle;
  if (c.includes("thunder")) return THEMES.thunderstorm;
  if (c.includes("snow")) return THEMES.snow;
  if (c.includes("mist") || c.includes("fog") || c.includes("haze"))
    return THEMES.mist;

  return THEMES.default;
}