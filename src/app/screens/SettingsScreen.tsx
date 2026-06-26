import { useState, useEffect } from 'react';
import {
  Monitor,
  Sun,
  Car,
  Mic,
  Volume2,
  Download,
  ChevronRight,
  Wifi,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

export function SettingsScreen() {
  const [activeTab, setActiveTab] = useState('display');
  const [brightness, setBrightness] = useState(100);
  const { theme, setTheme } = useTheme();

  // Apply global brightness effect across the whole app
  useEffect(() => {
    document.documentElement.style.filter = `brightness(${brightness}%)`;
    // Cleanup is optional, but good practice if we unmount the whole app.
    // Here we'll leave it to persist as a "global setting" simulation.
  }, [brightness]);

  const tabs = [
    { id: 'display', label: 'Display', icon: Monitor },
    { id: 'light', label: 'Lighting', icon: Sun },
    { id: 'driving', label: 'Driving Mode', icon: Car },
    { id: 'voice', label: 'Voice Assistant', icon: Mic },
    { id: 'sound', label: 'Sound Settings', icon: Volume2 },
    { id: 'update', label: 'Software Update', icon: Download },
  ];

  return (
    <div className="size-full flex gap-6">
      {/* Settings Menu */}
      <div className="w-80 bg-white/80 dark:bg-black/40 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl p-6 flex flex-col">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 px-2">Settings</h2>
        <div className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 dark:bg-white text-white dark:text-black'
                  : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <tab.icon className="w-6 h-6" />
                <span className="font-medium">{tab.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 opacity-50" />
            </button>
          ))}
        </div>
      </div>

      {/* Settings Content */}
      <div className="flex-1 bg-white/80 dark:bg-black/40 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl p-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'display' && (
            <motion.div
              key="display"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <h3 className="text-3xl font-light text-gray-900 dark:text-white">Display</h3>

              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 transition-colors">
                  <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Appearance</h4>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex-1 border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        theme === 'dark'
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-slate-800'
                          : 'border-transparent bg-gray-100 dark:bg-slate-900/50 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="w-full h-24 bg-slate-900 rounded-lg mb-3 flex items-center justify-center border border-white/10">
                         <Moon className="w-8 h-8 text-indigo-400" />
                      </div>
                      <div className="text-center text-gray-900 dark:text-white font-medium">Dark Mode</div>
                    </button>

                    <button
                      onClick={() => setTheme('light')}
                      className={`flex-1 border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        theme === 'light'
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-white/20'
                          : 'border-transparent bg-gray-100 dark:bg-white/5 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="w-full h-24 bg-white rounded-lg mb-3 flex items-center justify-center border border-gray-200 dark:border-gray-700">
                         <Sun className="w-8 h-8 text-orange-400" />
                      </div>
                      <div className="text-center text-gray-900 dark:text-white font-medium">Light Mode</div>
                    </button>

                    <button
                      onClick={() => setTheme('auto')}
                      className={`flex-1 border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        theme === 'auto'
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-white/10'
                          : 'border-transparent bg-gray-100 dark:bg-white/5 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="w-full h-24 bg-gradient-to-r from-slate-900 to-white rounded-lg mb-3 flex items-center justify-center border border-white/10">
                         <Monitor className="w-8 h-8 text-white mix-blend-difference" />
                      </div>
                      <div className="text-center text-gray-900 dark:text-white font-medium">Auto</div>
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">Screen Brightness</h4>
                    <span className="text-gray-500 dark:text-white/50">{brightness}%</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <Sun className="w-5 h-5 text-gray-400 dark:text-white/40" />
                    <div className="flex-1 h-3 bg-gray-200 dark:bg-white/10 rounded-full relative">
                      {/* Active Track */}
                      <div
                        className="absolute left-0 top-0 bottom-0 bg-indigo-600 dark:bg-white rounded-full pointer-events-none transition-all duration-75"
                        style={{ width: `${brightness}%` }}
                      >
                        {/* Thumb */}
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 bg-indigo-600 dark:bg-white rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)] border-2 border-white dark:border-slate-200" />
                      </div>

                      {/* Invisible Interactive Input */}
                      <input
                        type="range"
                        min="20"
                        max="100"
                        value={brightness}
                        onChange={(e) => setBrightness(Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <Sun className="w-8 h-8 text-gray-700 dark:text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'update' && (
            <motion.div
              key="update"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <h3 className="text-3xl font-light text-gray-900 dark:text-white">Software Update</h3>

              <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-8 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                  <Download className="w-10 h-10 text-green-400" />
                </div>
                <h4 className="text-2xl font-medium text-gray-900 dark:text-white mb-2">SmartEV OS v2.4.1</h4>
                <p className="text-gray-600 dark:text-white/50 mb-8 max-w-md">Your vehicle software is up to date. The latest version includes improvements to Autopilot and Climate Control stability.</p>

                <div className="flex items-center gap-2 text-gray-600 dark:text-white/50 text-sm bg-gray-100 dark:bg-black/40 px-4 py-2 rounded-full">
                  <Wifi className="w-4 h-4" />
                  Last checked: Today at 2:30 AM
                </div>
              </div>
            </motion.div>
          )}

          {/* Add more tabs content as needed, displaying a placeholder for others */}
          {!['display', 'update'].includes(activeTab) && (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full flex items-center justify-center text-gray-500 dark:text-white/50"
            >
              Select a category to view settings
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
