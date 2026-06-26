import { MusicPlayer } from '../components/MusicPlayer';
import { motion } from 'motion/react';
import { Navigation2, BatteryCharging, CloudRain } from 'lucide-react';
import { useNavigate } from 'react-router';

export function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="size-full flex gap-6">
      {/* Main Map Area */}
      <motion.div
        whileTap={{ scale: 0.99 }}
        onClick={() => navigate('/app/map')}
        className="flex-[2] rounded-3xl overflow-hidden relative cursor-pointer border-gray-200 dark:border-white/10 border group"
      >
        <img
          src="https://images.unsplash.com/photo-1639060015191-9d83063eab2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXZpZ2F0aW9uJTIwbWFwJTIwZGFyayUyMG1vZGV8ZW58MXx8fHwxNzc4MTc0MTA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Map"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-white/10 dark:bg-black/20" />

        {/* Navigation Widget overlay */}
        <div className="absolute top-6 left-6 bg-white/90 dark:bg-black/60 backdrop-blur-md p-6 rounded-2xl border-gray-200 dark:border-white/10 border shadow-2xl flex items-center gap-6">
          <div className="bg-green-500/20 p-4 rounded-full border border-green-500/30">
            <Navigation2 className="w-8 h-8 text-green-500" />
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2.4 mi</div>
            <div className="text-gray-600 dark:text-white/70 text-lg">Continue on I-280 N</div>
          </div>
        </div>
      </motion.div>

      {/* Right side widgets */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Top Widget - Quick Status */}
        <div className="flex gap-6 h-48">
          <div
            onClick={() => navigate('/app/charging')}
            className="flex-1 dark:bg-gradient-to-br dark:from-slate-800 bg-gradient-to-br dark:to-slate-900 from-green-50 to-emerald-100 rounded-3xl p-6 border-gray-200 dark:border-white/10 border flex flex-col justify-between cursor-pointer dark:hover:border-green-500/30 hover:border-green-500 transition-colors"
          >
            <div className="flex justify-between items-start">
              <BatteryCharging className="w-8 h-8 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-400 font-medium">Charging</span>
            </div>
            <div>
              <div className="text-4xl font-light text-gray-900 dark:text-white mb-1">85%</div>
              <div className="text-gray-600 dark:text-white/50 text-sm">240 mi range</div>
            </div>
          </div>

          <div
            onClick={() => navigate('/app/climate')}
            className="flex-1 dark:bg-gradient-to-br dark:from-slate-800 bg-gradient-to-br dark:to-slate-900 from-blue-50 to-sky-100 rounded-3xl p-6 border-gray-200 dark:border-white/10 border flex flex-col justify-between cursor-pointer dark:hover:border-blue-500/30 hover:border-blue-500 transition-colors"
          >
            <div className="flex justify-between items-start">
              <CloudRain className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <span className="text-gray-600 dark:text-white/70 text-sm">Outside</span>
            </div>
            <div>
              <div className="text-4xl font-light text-gray-900 dark:text-white mb-1">68°</div>
              <div className="text-gray-600 dark:text-white/50 text-sm">San Francisco</div>
            </div>
          </div>
        </div>

        {/* Music Player Widget */}
        <div
          onClick={() => navigate('/app/music')}
          className="flex-1 rounded-3xl overflow-hidden relative border-gray-200 dark:border-white/10 border cursor-pointer group"
        >
          <img
            src="https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzc4MDY0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Album Cover"
            className="w-full h-full object-cover opacity-40 dark:opacity-60 transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-black/90 dark:via-black/40 bg-gradient-to-t dark:to-transparent from-white/95 via-white/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 z-10">
            <MusicPlayer isWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
