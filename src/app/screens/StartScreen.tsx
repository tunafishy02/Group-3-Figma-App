import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { Fingerprint, User, ChevronRight, CheckCircle2 } from 'lucide-react';

export function StartScreen() {
  const [step, setStep] = useState<'initial' | 'signup' | 'initializing'>('initial');
  const navigate = useNavigate();

  useEffect(() => {
    if (step === 'initializing') {
      const timer = setTimeout(() => {
        navigate('/app');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [step, navigate]);

  return (
    <div className="size-full bg-gray-50 dark:bg-slate-950 flex flex-col relative overflow-hidden font-sans">
      <div className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 70%)',
        }}
      />
      <StatusBar />

      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {step === 'initial' && (
            <motion.div
              key="initial"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-12"
            >
              <div className="w-40 h-40 rounded-full border-2 border-gray-300 dark:border-white/20 bg-gray-100 dark:bg-white/5 flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.1)] dark:shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                <User className="w-16 h-16 text-gray-400 dark:text-white/50" />
              </div>
              <div className="flex flex-col items-center gap-4">
                <h1 className="text-4xl font-light text-gray-900 dark:text-white tracking-wide">Welcome to SmartEV</h1>
                <p className="text-gray-600 dark:text-white/50 text-lg">Please authenticate to continue</p>
              </div>

              <div className="flex gap-6 mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep('initializing')}
                  className="px-10 py-4 bg-white dark:bg-white/10 hover:bg-gray-50 dark:hover:bg-white/15 border border-gray-300 dark:border-white/20 rounded-full flex items-center gap-3 text-gray-700 dark:text-white transition-colors backdrop-blur-md"
                >
                  <Fingerprint className="w-5 h-5" />
                  <span>Face ID / Fingerprint</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep('signup')}
                  className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-full flex items-center gap-3 text-white transition-colors shadow-lg shadow-indigo-500/25"
                >
                  <span>Sign In</span>
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'signup' && (
            <motion.div
              key="signup"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-xl bg-white dark:bg-white/5 p-12 rounded-3xl border border-gray-200 dark:border-white/10 backdrop-blur-xl"
            >
              <h2 className="text-3xl text-gray-900 dark:text-white font-medium mb-8">Sign In</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-600 dark:text-white/60 mb-2 text-sm">Driver ID</label>
                  <input type="text" className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Enter your ID" />
                </div>
                <div>
                  <label className="block text-gray-600 dark:text-white/60 mb-2 text-sm">PIN Code</label>
                  <input type="password" className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="••••" />
                </div>
                <div className="pt-6 flex justify-between items-center">
                  <button onClick={() => setStep('initial')} className="text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white transition-colors">Back</button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep('initializing')}
                    className="px-10 py-4 bg-indigo-600 dark:bg-white text-white dark:text-black rounded-full font-medium hover:bg-indigo-500"
                  >
                    Authenticate
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'initializing' && (
            <motion.div
              key="initializing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full max-w-2xl px-4"
            >
              <div className="flex flex-col items-center mb-8">
                <div className="w-24 h-24 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin mb-6" />
                <h2 className="text-2xl text-gray-900 dark:text-white font-medium tracking-widest uppercase">Initializing Systems</h2>
                <p className="text-sm text-gray-500 dark:text-white/40 mt-2">Please wait while we prepare your vehicle...</p>
              </div>

              <div className="space-y-3 max-h-[450px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-white/20 scrollbar-track-transparent">
                {[
                  { label: 'Authenticating Driver Profile', delay: 0 },
                  { label: 'Connecting to Cloud Network', delay: 0.3 },
                  { label: 'Loading Vehicle Diagnostics', delay: 0.6 },
                  { label: 'Checking Battery Status', delay: 0.9 },
                  { label: 'Calibrating Climate Control System', delay: 1.2 },
                  { label: 'Initializing Navigation & GPS', delay: 1.5 },
                  { label: 'Syncing Entertainment System', delay: 1.8 },
                  { label: 'Verifying Tire Pressure Sensors', delay: 2.1 },
                  { label: 'Activating Safety & Security Systems', delay: 2.4 },
                  { label: 'Testing Camera & Parking Sensors', delay: 2.7 },
                  { label: 'Configuring Autopilot Systems', delay: 3.0 },
                  { label: 'Establishing Bluetooth Connections', delay: 3.3 },
                  { label: 'Finalizing System Initialization', delay: 3.6 }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: item.delay }}
                    className="flex items-center justify-between p-3 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5"
                  >
                    <span className="text-sm text-gray-700 dark:text-white/70">{item.label}</span>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: item.delay + 0.5 }}
                    >
                      <CheckCircle2 className="w-6 h-6 text-green-500 dark:text-green-400" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
