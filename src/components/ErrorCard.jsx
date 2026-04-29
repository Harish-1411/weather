export default function ErrorCard({ message }) {
  return (
    <div className="w-full max-w-md mx-auto rounded-3xl bg-red-500/20 backdrop-blur-xl border border-red-400/30 p-8 text-center"> 
        <div className="text-5xl mb-4">🌧️</div>
        <h3 className="text-white font-semibold text-lg mb-2">City not found</h3> 
        <p className="text-white/60 text-sm">{message || "Try searching for another city."}</p> 
    </div>
  );
}