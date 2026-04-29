export default function StatPill({ icon, label, value, badge }) {
  return (
 <div className={`flex flex-col items-center gap-1 px-5 py-4 rounded-2xl ${badge} backdrop-blur-sm border border-white/10`}>
      <span className="text-2xl">{icon}</span>
      <span className="text-white/60 text-xs tracking-widest uppercase">{label}</span>
      <span className="text-white font-semibold text-sm">{value}</span>
    </div>
  );
}