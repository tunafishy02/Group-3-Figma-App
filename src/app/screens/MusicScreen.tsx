import { MusicPlayer } from '../components/MusicPlayer';
import { motion } from 'motion/react';
import { ListMusic, Radio, Mic2 } from 'lucide-react';

export function MusicScreen() {
  return (
    <div className="size-full flex gap-6">
      {/* Left side: Playlist/Menu */}
      <div className="flex-1 bg-white/90 dark:bg-black/40 backdrop-blur-xl border-gray-200 dark:border-white/10 border rounded-3xl p-6 flex flex-col">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Library</h2>
        <div className="space-y-2">
          {[
            { icon: ListMusic, label: 'Playlists' },
            { icon: Radio, label: 'Radio Stations' },
            { icon: Mic2, label: 'Podcasts' },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center gap-4 p-4 rounded-xl dark:hover:bg-white/10 hover:bg-gray-100 text-gray-600 dark:text-white/70 dark:hover:text-white hover:text-gray-900 transition-colors">
              <item.icon className="w-6 h-6" />
              <span className="text-lg">{item.label}</span>
            </button>
          ))}
        </div>

        <h3 className="text-gray-500 dark:text-white/50 text-sm uppercase tracking-wider mt-8 mb-4 px-4">Recently Played</h3>
        <div className="space-y-4 px-4 flex-1 overflow-auto">
          {[
            { title: 'Late Night Drive', artist: 'Various Artists' },
            { title: 'Synthwave Mix', artist: 'Lazerhawk' },
            { title: 'Chill Vibes', artist: 'Lo-Fi Beats' },
          ].map((song, i) => (
            <div key={i} className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 bg-gray-100 dark:bg-white/10 rounded-lg dark:group-hover:bg-white/20 group-hover:bg-gray-200 transition-colors" />
              <div>
                <div className="text-gray-900 dark:text-white font-medium dark:group-hover:text-blue-400 group-hover:text-indigo-600 transition-colors">{song.title}</div>
                <div className="text-gray-600 dark:text-white/50 text-sm">{song.artist}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right side: Now Playing Full */}
      <div className="flex-[2] rounded-3xl overflow-hidden relative border-gray-200 dark:border-white/10 border group">
        <img
          src="https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzc4MDY0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Album Art Full"
          className="w-full h-full object-cover opacity-30 dark:opacity-40 transition-transform duration-[20s] group-hover:scale-110"
        />
        <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-black dark:via-black/40 bg-gradient-to-t dark:to-transparent from-white via-white/60 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-12">
          {/* Cover Art Thumbnail */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-64 h-64 rounded-2xl shadow-2xl mb-12 overflow-hidden border-gray-300 dark:border-white/20 border"
          >
             <img
              src="https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzc4MDY0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Album Art"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="mb-8">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-2">Midnight Drive</h1>
            <p className="text-2xl text-gray-600 dark:text-white/60">The Weekend • Synthwave Essentials</p>
          </div>

          <div className="w-full h-1 bg-gray-300 dark:bg-white/20 rounded-full mb-8">
            <div className="w-1/3 h-full bg-indigo-600 dark:bg-white rounded-full relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-indigo-600 dark:bg-white rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
            </div>
            <div className="flex justify-between text-gray-600 dark:text-white/50 text-sm mt-2">
              <span>1:24</span>
              <span>3:45</span>
            </div>
          </div>

          <div className="-mx-6">
            <MusicPlayer />
          </div>
        </div>
      </div>
    </div>
  );
}
