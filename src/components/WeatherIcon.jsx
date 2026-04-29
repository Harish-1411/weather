export default function WeatherIcon({ condition, size = 80 }) {
   const c = condition?.toLowerCase() || "";
  const s = size;

  if (c.includes("clear"))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="18" fill="#FCD34D" />
        {[0,45,90,135,180,225,270,315].map((deg, i) => (
          <line key={i}
            x1="40" y1="40"
            x2={40 + 30 * Math.sin((deg * Math.PI) / 180)}
            y2={40 - 30 * Math.cos((deg * Math.PI) / 180)}
            stroke="#FCD34D" strokeWidth="3" strokeLinecap="round"
            strokeDasharray="6 6"
          />
        ))}
      </svg>
    );

  if (c.includes("cloud"))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="50" rx="28" ry="16" fill="#94A3B8" />
        <ellipse cx="32" cy="42" rx="16" ry="16" fill="#CBD5E1" />
        <ellipse cx="48" cy="40" rx="18" ry="18" fill="#CBD5E1" />
        <ellipse cx="40" cy="44" rx="22" ry="14" fill="#CBD5E1" />
      </svg>
    );

  if (c.includes("rain") || c.includes("drizzle"))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="36" rx="24" ry="14" fill="#64748B" />
        <ellipse cx="30" cy="30" rx="14" ry="14" fill="#94A3B8" />
        <ellipse cx="46" cy="28" rx="16" ry="16" fill="#94A3B8" />
        {[[28,54,32,66],[40,56,36,68],[52,54,48,66]].map(([x1,y1,x2,y2],i)=>(
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60A5FA" strokeWidth="3" strokeLinecap="round"/>
        ))}
      </svg>
    );

  if (c.includes("thunder"))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="34" rx="24" ry="14" fill="#475569" />
        <ellipse cx="30" cy="28" rx="14" ry="14" fill="#64748B" />
        <ellipse cx="46" cy="26" rx="16" ry="16" fill="#64748B" />
        <polyline points="44,46 36,58 42,58 34,72" stroke="#FBBF24" strokeWidth="3" strokeLinejoin="round" fill="none"/>
      </svg>
    );

  if (c.includes("snow"))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="34" rx="24" ry="14" fill="#BAE6FD" />
        <ellipse cx="30" cy="28" rx="14" ry="14" fill="#E0F2FE" />
        <ellipse cx="46" cy="26" rx="16" ry="16" fill="#E0F2FE" />
        {[[40,52],[30,60],[50,60],[34,56],[46,56]].map(([cx,cy],i)=>(
          <circle key={i} cx={cx} cy={cy} r="3" fill="#BAE6FD"/>
        ))}
      </svg>
    );

  if (c.includes("mist") || c.includes("fog") || c.includes("haze"))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        {[30,40,50,60].map((y, i) => (
          <line key={i} x1={18 + i * 2} y1={y} x2={62 - i * 2} y2={y}
            stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" opacity={0.7 - i * 0.1}/>
        ))}
      </svg>
    );

  // Default sun
  return (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="16" fill="#FDE68A" />
      {[0,60,120,180,240,300].map((deg, i) => (
        <line key={i}
          x1={40 + 22 * Math.sin((deg * Math.PI) / 180)}
          y1={40 - 22 * Math.cos((deg * Math.PI) / 180)}
          x2={40 + 30 * Math.sin((deg * Math.PI) / 180)}
          y2={40 - 30 * Math.cos((deg * Math.PI) / 180)}
          stroke="#FDE68A" strokeWidth="3" strokeLinecap="round"
        />
      ))}
    </svg>
  );
}