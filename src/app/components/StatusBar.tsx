import { Wifi, Signal, Sun, Bluetooth } from 'lucide-react';
import { useState, useEffect } from 'react';

export function StatusBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const dateString = time.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="flex items-center justify-between px-8 py-3 bg-white/90 dark:bg-black/60 backdrop-blur-md border-b border-gray-200 dark:border-white/10 z-50">
      <div className="flex items-center gap-4 text-gray-900 dark:text-white/90 text-sm font-medium">
        <span>{timeString}</span>
        <div className="w-px h-4 bg-gray-300 dark:bg-white/20" />
        <span className="text-gray-600 dark:text-white/70">{dateString}</span>
      </div>

      <div className="flex items-center gap-5 text-gray-900 dark:text-white/90">
        <div className="flex items-center gap-3">
          <Signal className="w-4 h-4" />
          <Wifi className="w-4 h-4" />
          <Bluetooth className="w-4 h-4" />
        </div>
        <div className="w-px h-4 bg-gray-300 dark:bg-white/20" />
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4" />
          <span className="text-sm">Sunny</span>
        </div>
      </div>
    </div>
  );
}
