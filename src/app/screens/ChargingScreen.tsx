import { motion } from 'motion/react';
import { Zap, BatteryCharging, Clock, CreditCard } from 'lucide-react';
import { MusicPlayer } from '../components/MusicPlayer';

export function ChargingScreen() {
  return (
    <div className="size-full flex gap-6">
      {/* Charging Status Area */}
      <div className="flex-[2] dark:bg-gradient-to-br dark:from-slate-900 bg-gradient-to-br dark:to-black from-green-50 to-emerald-100 border-gray-200 dark:border-white/10 border rounded-3xl p-8 relative overflow-hidden flex flex-col">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 opacity-20">
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '0% 100%']
            }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="w-full h-[200%] bg-[linear-gradient(to_bottom,transparent_0%,#22c55e_50%,transparent_100%)] bg-[length:100%_50%]"
          />
        </div>

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-3 text-green-600 dark:text-green-400 mb-8">
            <Zap className="w-8 h-8 fill-green-600 dark:fill-green-400" />
            <h2 className="text-2xl font-medium">Supercharging</h2>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center -mt-10">
            <div className="relative">
              <svg className="w-64 h-64 -rotate-90 transform" viewBox="0 0 100 100">
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8"
                />
                <motion.circle 
                  cx="50" cy="50" r="45" 
                  fill="none" stroke="#22c55e" strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - 0.85)}`}
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 45 * 0.15 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-6xl font-light text-gray-900 dark:text-white">85<span className="text-3xl">%</span></span>
                <span className="text-gray-600 dark:text-white/50 mt-1">240 mi</span>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/60 dark:bg-white/5 border-gray-200 dark:border-white/10 border rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-gray-600 dark:text-white/50 mb-2">
                <BatteryCharging className="w-4 h-4" />
                <span className="text-sm">Power</span>
              </div>
              <div className="text-2xl text-gray-900 dark:text-white font-medium">125 kW</div>
            </div>

            <div className="bg-white/60 dark:bg-white/5 border-gray-200 dark:border-white/10 border rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-gray-600 dark:text-white/50 mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Time left</span>
              </div>
              <div className="text-2xl text-gray-900 dark:text-white font-medium">15 min</div>
            </div>

            <div className="bg-white/60 dark:bg-white/5 border-gray-200 dark:border-white/10 border rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-gray-600 dark:text-white/50 mb-2">
                <CreditCard className="w-4 h-4" />
                <span className="text-sm">Est. Cost</span>
              </div>
              <div className="text-2xl text-gray-900 dark:text-white font-medium">$12.50</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Music / Entertainment */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex-1 rounded-3xl border-gray-200 dark:border-white/10 border overflow-hidden relative">
          <img
            src="https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzc4MDY0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Entertainment"
            className="w-full h-full object-cover opacity-40 dark:opacity-50"
          />
          <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-black/90 dark:via-black/40 bg-gradient-to-t dark:to-transparent from-white/95 via-white/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 z-10">
            <h3 className="text-gray-900 dark:text-white font-medium mb-4">Entertainment while charging</h3>
            <MusicPlayer isWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
