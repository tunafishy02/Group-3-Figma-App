import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Snowflake, 
  Fan, 
  Wind, 
  RefreshCw, 
  Flame,
  Minus,
  Plus,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  CarFront
} from 'lucide-react';

type Tab = 'ac' | 'fan' | 'flow' | 'circulation' | 'heater';
type FlowOption = 'head' | 'head-feet' | 'feet' | 'feet-windshield' | 'windshield';
type CircOption = 'fresh' | 'recirculate';
type HeaterOption = 'front' | 'rear';

export function ClimateScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('ac');
  
  // States
  const [temp, setTemp] = useState(16);
  const [fanLevel, setFanLevel] = useState(3);
  const [flow, setFlow] = useState<FlowOption>('head');
  const [circulation, setCirculation] = useState<CircOption>('recirculate');
  const [heater, setHeater] = useState<HeaterOption>('front');
  const [isAuto, setIsAuto] = useState(false);

  const handleTempChange = (delta: number) => {
    setTemp(t => Math.min(30, Math.max(16, t + delta)));
  };

  const handleFanChange = (delta: number) => {
    setFanLevel(f => Math.min(5, Math.max(1, f + delta)));
  };

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'ac', label: 'A/C', icon: Snowflake },
    { id: 'fan', label: 'Fan', icon: Fan },
    { id: 'flow', label: 'Flow', icon: Wind },
    { id: 'circulation', label: 'Circulation', icon: RefreshCw },
    { id: 'heater', label: 'Heater', icon: Flame },
  ];

  return (
    <div className="size-full flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-3xl bg-white/90 dark:bg-black/40 backdrop-blur-xl border-gray-200 dark:border-white/10 border rounded-[2rem] p-10 flex flex-col gap-12 shadow-2xl">
        <div className="text-gray-500 dark:text-white/50 text-lg">Climate Control</div>
        
        {/* Dynamic Top Area */}
        <div className="h-40 flex items-center justify-center w-full">
          
          {/* A/C Mode */}
          {activeTab === 'ac' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between w-full max-w-md"
            >
              <button
                onClick={() => handleTempChange(-1)}
                className="w-16 h-16 rounded-full border-gray-300 dark:border-white/20 border flex items-center justify-center text-gray-900 dark:text-white dark:hover:bg-white/10 hover:bg-gray-100 transition-colors"
              >
                <Minus className="w-8 h-8" />
              </button>

              <div className="text-7xl font-light text-gray-900 dark:text-white tracking-tighter tabular-nums">
                {temp}°
              </div>

              <button
                onClick={() => handleTempChange(1)}
                className="w-16 h-16 rounded-full border-gray-300 dark:border-white/20 border flex items-center justify-center text-gray-900 dark:text-white dark:hover:bg-white/10 hover:bg-gray-100 transition-colors"
              >
                <Plus className="w-8 h-8" />
              </button>
            </motion.div>
          )}

          {/* Fan Mode */}
          {activeTab === 'fan' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between w-full max-w-md"
            >
              <button
                onClick={() => handleFanChange(-1)}
                className="w-16 h-16 rounded-full border-gray-300 dark:border-white/20 border flex items-center justify-center text-gray-900 dark:text-white dark:hover:bg-white/10 hover:bg-gray-100 transition-colors"
              >
                <Minus className="w-8 h-8" />
              </button>

              <div className="flex items-end gap-3 h-20">
                {[1, 2, 3, 4, 5].map(level => (
                  <div
                    key={level}
                    className={`w-4 rounded-t-md transition-all duration-300 ${level <= fanLevel ? 'bg-indigo-600 dark:bg-white' : 'bg-gray-200 dark:bg-white/20'}`}
                    style={{ height: `${level * 20}%` }}
                  />
                ))}
              </div>

              <button
                onClick={() => handleFanChange(1)}
                className="w-16 h-16 rounded-full border-gray-300 dark:border-white/20 border flex items-center justify-center text-gray-900 dark:text-white dark:hover:bg-white/10 hover:bg-gray-100 transition-colors"
              >
                <Plus className="w-8 h-8" />
              </button>
            </motion.div>
          )}

          {/* Flow Mode */}
          {activeTab === 'flow' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex gap-6"
            >
              {[
                { id: 'head', icon: <ArrowRight className="w-8 h-8" /> },
                { id: 'head-feet', icon: <div className="flex flex-col items-center gap-1"><ArrowRight className="w-6 h-6"/><ArrowDown className="w-6 h-6"/></div> },
                { id: 'feet', icon: <ArrowDown className="w-8 h-8" /> },
                { id: 'feet-windshield', icon: <div className="flex flex-col items-center gap-1"><ArrowUp className="w-6 h-6"/><ArrowDown className="w-6 h-6"/></div> },
                { id: 'windshield', icon: <ArrowUp className="w-8 h-8" /> },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setFlow(opt.id as FlowOption)}
                  className={`w-20 h-20 rounded-xl border flex items-center justify-center transition-colors ${
                    flow === opt.id
                      ? 'dark:bg-white dark:text-black bg-indigo-600 dark:border-white text-white border-indigo-600'
                      : 'dark:border-white/20 border-gray-300 dark:text-white text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                  }`}
                >
                  {opt.icon}
                </button>
              ))}
            </motion.div>
          )}

          {/* Circulation Mode */}
          {activeTab === 'circulation' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex gap-8"
            >
              <button
                onClick={() => setCirculation('fresh')}
                className={`w-32 h-24 rounded-xl border flex items-center justify-center transition-colors ${
                  circulation === 'fresh'
                    ? 'dark:bg-white dark:text-black bg-indigo-600 dark:border-white text-white border-indigo-600'
                    : 'dark:border-white/20 border-gray-300 dark:text-white text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                }`}
              >
                <div className="relative">
                  <CarFront className="w-10 h-10" />
                  <ArrowRight className="w-5 h-5 absolute -left-3 top-[60%] -translate-y-1/2" />
                </div>
              </button>

              <button
                onClick={() => setCirculation('recirculate')}
                className={`w-32 h-24 rounded-xl border flex items-center justify-center transition-colors ${
                  circulation === 'recirculate'
                    ? 'dark:bg-white dark:text-black bg-indigo-600 dark:border-white text-white border-indigo-600'
                    : 'dark:border-white/20 border-gray-300 dark:text-white text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                }`}
              >
                <div className="relative">
                  <CarFront className="w-10 h-10" />
                  <RefreshCw className="w-4 h-4 absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-current" />
                </div>
              </button>
            </motion.div>
          )}

          {/* Heater Mode */}
          {activeTab === 'heater' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex gap-8"
            >
              <button
                onClick={() => setHeater('front')}
                className={`w-32 h-24 rounded-xl border flex flex-col items-center justify-center gap-2 transition-colors ${
                  heater === 'front'
                    ? 'dark:bg-white dark:text-black bg-indigo-600 dark:border-white text-white border-indigo-600'
                    : 'dark:border-white/20 border-gray-300 dark:text-white text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                }`}
              >
                <Flame className="w-8 h-8" />
                <span className="text-xs font-medium uppercase tracking-wider">Front</span>
              </button>

              <button
                onClick={() => setHeater('rear')}
                className={`w-32 h-24 rounded-xl border flex flex-col items-center justify-center gap-2 transition-colors ${
                  heater === 'rear'
                    ? 'dark:bg-white dark:text-black bg-indigo-600 dark:border-white text-white border-indigo-600'
                    : 'dark:border-white/20 border-gray-300 dark:text-white text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
                }`}
              >
                <Flame className="w-8 h-8" />
                <span className="text-xs font-medium uppercase tracking-wider">Rear</span>
              </button>
            </motion.div>
          )}

        </div>

        {/* Bottom Tabs */}
        <div className="flex justify-between items-center gap-4">
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 aspect-square max-w-[6rem] rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${
                  isActive
                    ? 'dark:bg-blue-500/20 dark:text-blue-400 bg-indigo-100 dark:border-blue-500/50 text-indigo-700 border-indigo-400'
                    : 'dark:bg-white/5 dark:text-white/50 bg-gray-50 dark:border-white/10 text-gray-500 border-gray-200 dark:hover:bg-white/10 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-8 h-8" />
                <span className="text-xs font-medium tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Auto Button */}
        <div className="flex justify-center -mt-4">
          <button
            onClick={() => setIsAuto(!isAuto)}
            className={`px-16 py-3 rounded-full border transition-colors ${
              isAuto
                ? 'dark:bg-white dark:text-black bg-indigo-600 dark:border-white text-white border-indigo-600 font-medium'
                : 'dark:border-white/20 border-gray-300 dark:text-white text-gray-900 dark:hover:bg-white/10 hover:bg-gray-100'
            }`}
          >
            Auto
          </button>
        </div>

      </div>
    </div>
  );
}
