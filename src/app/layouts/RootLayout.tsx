import { Outlet } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { SideNav } from '../components/SideNav';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation } from 'react-router';

export function RootLayout() {
  const location = useLocation();

  return (
    <div className="size-full bg-gray-50 dark:bg-slate-900 flex flex-col relative overflow-hidden font-sans text-gray-900 dark:text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-gray-50 to-purple-100 dark:from-indigo-900/40 dark:via-slate-900 dark:to-purple-900/40" />
        <div className="absolute top-0 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(circle_at_50%_50%,_rgba(0,0,0,0.05)_1px,_transparent_1px)] dark:bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.03)_1px,_transparent_1px)] bg-[length:40px_40px] opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <StatusBar />
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, scale: 0.98, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98, x: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="size-full absolute inset-0 p-8"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
          <SideNav />
        </div>
      </div>
    </div>
  );
}
