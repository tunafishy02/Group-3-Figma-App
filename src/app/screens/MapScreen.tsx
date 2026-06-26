import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Navigation2, Zap, AlertTriangle, X, MapPin } from 'lucide-react';

export function MapScreen() {
  const [isBatteryLow, setIsBatteryLow] = useState(false);
  const [showChargers, setShowChargers] = useState(false);
  const [activeDestination, setActiveDestination] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const chargingStations = [
    { name: 'Gentari Suria KLCC', query: 'Suria KLCC, Kuala Lumpur, Malaysia', distance: '0.5 km', time: '2 min', available: 4, speed: '120kW', instruction: 'Turn left onto Jalan P Ramlee' },
    { name: 'ChargEV Pavilion KL', query: 'Pavilion Kuala Lumpur, Malaysia', distance: '1.8 km', time: '6 min', available: 2, speed: '50kW', instruction: 'Head south on Jalan Pinang' },
    { name: 'Tesla Supercharger Sunway Putra', query: 'Sunway Putra Mall, Kuala Lumpur, Malaysia', distance: '3.5 km', time: '12 min', available: 6, speed: '250kW', instruction: 'Take Jalan Sultan Ismail' },
  ];

  // Using a fixed origin for the simulation to show actual routing lines
  const origin = "Petronas Twin Towers, Kuala Lumpur, Malaysia";
  
  // Updating mapSrc to force directions mode (f=d) and providing a unique key to force the iframe to reload
  const mapSrc = activeDestination 
    ? `https://maps.google.com/maps?f=d&source=s_d&saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(activeDestination.query)}&hl=en&t=m&z=14&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(origin)}&hl=en&t=m&z=14&output=embed`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveDestination({
        name: searchQuery,
        query: searchQuery + ', Malaysia',
        distance: 'Calculating...',
        time: '-- min',
        instruction: 'Proceed to highlighted route'
      });
    }
  };

  return (
    <div className="size-full relative rounded-3xl overflow-hidden border-gray-200 dark:border-white/10 border bg-gray-100 dark:bg-black">
      {/* Real Map (Google Maps Embed with dark mode filter) */}
      <div className="absolute inset-0 dark:bg-[#242f3e] bg-gray-50 z-0">
        <iframe
          key={mapSrc} // Critical: forces iframe to rebuild when the URL changes so the route renders
          title="Navigation Map"
          width="100%"
          height="100%"
          className="dark:invert-[90%] dark:hue-rotate-180 dark:brightness-[85%] dark:contrast-[85%] dark:grayscale-[20%]"
          frameBorder="0"
          src={mapSrc}
        ></iframe>
      </div>

      {/* Subtle overlay to blend the map slightly with the dark theme */}
      <div className="absolute inset-0 bg-white/5 dark:bg-black/20 z-0 pointer-events-none" />

      {/* Search Bar - Hidden when navigating to make it feel like a real nav mode */}
      <AnimatePresence>
        {!activeDestination && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="absolute top-6 left-6 right-96 flex gap-4 z-10 pointer-events-none"
          >
            <form onSubmit={handleSearch} className="flex-1 bg-white/90 dark:bg-black/70 backdrop-blur-xl border-gray-200 dark:border-white/10 border rounded-2xl p-4 flex items-center gap-4 text-gray-600 dark:text-white/70 shadow-2xl pointer-events-auto">
              <Search className="w-6 h-6" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations in Malaysia..."
                className="bg-transparent border-none outline-none text-gray-900 dark:text-white w-full dark:placeholder:text-white/40 placeholder:text-gray-400 text-lg"
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Widget - Shown when actively routing */}
      <AnimatePresence>
        {activeDestination && (
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            className="absolute top-6 left-6 bg-white/90 dark:bg-black/80 backdrop-blur-xl border-gray-200 dark:border-white/10 border p-6 rounded-3xl shadow-2xl w-80 z-10 pointer-events-auto"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="bg-green-500/20 p-3 rounded-full border border-green-500/30 text-green-600 dark:text-green-400">
                <Navigation2 className="w-8 h-8" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{activeDestination.time}</div>
                <div className="text-gray-600 dark:text-white/70 font-medium">{activeDestination.distance}</div>
              </div>
            </div>
            <div className="text-lg text-gray-500 dark:text-white/50 mb-1 truncate">Navigating to {activeDestination.name}</div>
            <div className="text-2xl text-gray-900 dark:text-white font-medium">{activeDestination.instruction}</div>

            <button
              onClick={() => setActiveDestination(null)}
              className="mt-6 w-full py-3 bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/30 rounded-xl font-medium transition-colors border border-red-500/30"
            >
              End Route
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button - Centered at the bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        {!showChargers && !isBatteryLow && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowChargers(true)}
            className="bg-white/95 dark:bg-black/90 backdrop-blur-xl border-indigo-500/50 dark:border-blue-500/50 border px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 text-indigo-600 dark:text-blue-400 dark:hover:bg-black hover:bg-white transition-colors pointer-events-auto cursor-pointer"
          >
            <Zap className="w-6 h-6 fill-indigo-500/20 dark:fill-blue-500/20" />
            <span className="font-medium text-lg whitespace-nowrap">Show Nearby Charging Station</span>
          </motion.button>
        )}
      </div>

      {/* Debug Battery Toggle for testing (subtle) */}
      <div className="absolute bottom-6 right-6 z-10 pointer-events-auto flex flex-col gap-2">
         <button
           onClick={() => {
             setIsBatteryLow(!isBatteryLow);
             if (!isBatteryLow) setShowChargers(true);
           }}
           className="bg-white/80 dark:bg-black/60 p-2 rounded-xl backdrop-blur-xl border-gray-200 dark:border-white/10 border text-gray-400 dark:text-white/30 dark:hover:text-white/70 hover:text-gray-600 text-xs transition-colors"
         >
           Test: Toggle Low Battery
         </button>
      </div>

      {/* Alerts / Side Panel */}
      <AnimatePresence>
        {(showChargers || isBatteryLow) && (
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className="absolute top-6 right-6 bottom-16 w-96 flex flex-col gap-6 z-20 pointer-events-auto"
          >
            {/* Low Battery Alert */}
            {isBatteryLow && (
              <div className="bg-yellow-500/20 backdrop-blur-xl border border-yellow-500/50 rounded-3xl p-6 relative">
                <div className="flex items-center gap-3 text-yellow-500 mb-2">
                  <AlertTriangle className="w-6 h-6" />
                  <h3 className="font-semibold text-lg">Low Battery Warning</h3>
                </div>
                <p className="text-yellow-100/80">Battery below 20%. Please navigate to the nearest charging station.</p>
              </div>
            )}

            {/* Nearby Stations List */}
            <div className="flex-1 bg-white/90 dark:bg-black/80 backdrop-blur-xl border-gray-200 dark:border-white/10 border rounded-3xl p-6 flex flex-col overflow-hidden shadow-2xl relative">
              {!isBatteryLow && (
                 <button onClick={() => setShowChargers(false)} className="absolute top-6 right-6 text-gray-400 dark:text-white/50 dark:hover:text-white hover:text-gray-600 transition-colors z-30">
                   <X className="w-6 h-6" />
                 </button>
              )}
              <h3 className="text-gray-900 dark:text-white font-medium mb-6 flex items-center gap-2 text-xl">
                <Zap className="w-6 h-6 text-indigo-600 dark:text-blue-400" />
                Nearby Chargers
              </h3>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {chargingStations.map((station, i) => {
                  const isActive = activeDestination?.name === station.name;
                  return (
                    <div
                      key={i}
                      onClick={() => setActiveDestination(station)}
                      className={`border rounded-2xl p-4 cursor-pointer transition-all group ${
                        isActive
                          ? 'dark:bg-blue-500/20 bg-indigo-50 dark:border-blue-500/50 border-indigo-500/50'
                          : 'dark:bg-white/5 bg-gray-50 dark:border-white/5 border-gray-200 dark:hover:bg-white/10 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <h4 className={`font-medium text-lg ${isActive ? 'text-indigo-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
                          {station.name}
                        </h4>
                        <button className={`${isActive ? 'text-indigo-600 dark:text-blue-400' : 'text-gray-400 dark:text-white/30'} transition-colors`} title="Navigate">
                           <MapPin className="w-5 h-5"/>
                        </button>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-white/50 mb-3">
                        <span>{station.distance} ({station.time})</span>
                        <span>{station.speed}</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 dark:bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                        {station.available} stalls available
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
