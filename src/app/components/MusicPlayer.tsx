import { Play, Pause, SkipBack, SkipForward, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function MusicPlayer({ isWidget = false }: { isWidget?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const containerClass = isWidget
    ? "flex flex-col gap-4"
    : "absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-black/60 backdrop-blur-xl border-t border-gray-200 dark:border-white/10 p-6";

  return (
    <div className={containerClass}>
      <div className="flex items-center gap-6">
        {!isWidget && <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex-shrink-0" />}

        <div className="flex-1 min-w-0">
          <div className="text-gray-900 dark:text-white text-xl font-semibold truncate">Midnight Drive</div>
          <div className="text-gray-600 dark:text-white/60 text-base truncate">The Weekend</div>
        </div>

        {!isWidget && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className="text-gray-600 dark:text-white/80 hover:text-pink-500 dark:hover:text-white transition-colors ml-auto"
          >
            <Heart className="w-6 h-6" fill={isLiked ? 'currentColor' : 'none'} />
          </motion.button>
        )}
      </div>

      <div className={`flex items-center gap-6 ${isWidget ? 'justify-between' : 'justify-center'}`}>
        {isWidget && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className="text-gray-600 dark:text-white/80 hover:text-pink-500 dark:hover:text-white transition-colors"
          >
            <Heart className="w-6 h-6" fill={isLiked ? 'currentColor' : 'none'} />
          </motion.button>
        )}

        <div className="flex items-center gap-6 mx-auto">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="text-gray-600 dark:text-white/80 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <SkipBack className="w-7 h-7" fill="currentColor" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
            className="w-14 h-14 bg-indigo-600 dark:bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 text-white dark:text-black" fill="currentColor" />
            ) : (
              <Play className="w-7 h-7 text-white dark:text-black ml-1" fill="currentColor" />
            )}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="text-gray-600 dark:text-white/80 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <SkipForward className="w-7 h-7" fill="currentColor" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
