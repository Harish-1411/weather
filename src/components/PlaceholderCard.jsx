export default function PlaceholderCard() {
  return (
    <div className="w-full max-w-md mx-auto rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-10 text-center">
       <div className="text-6xl mb-5 animate-bounce">🌍</div> 
       <h3 className="text-white font-semibold text-xl mb-2">Search a City</h3> 
       <p className="text-white/50 text-sm font-light"> Type any city name to get live weather data </p> 
       <div className="flex justify-center gap-2 mt-6 flex-wrap"> {["London", "Tokyo", "New York", "Dubai", "Sydney"].map((city) => ( <span key={city} className="px-3 py-1 rounded-full bg-white/10 text-white/60 text-xs border border-white/10"> {city} </span> ))} </div>
     </div>
  );
}