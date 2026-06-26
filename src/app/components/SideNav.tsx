import { NavLink } from 'react-router';
import { Home, Thermometer, Music, Map, BatteryCharging, Grid, Settings } from 'lucide-react';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { path: '/app/home', icon: Home, label: 'Home' },
  { path: '/app/climate', icon: Thermometer, label: 'A/C' },
  { path: '/app/music', icon: Music, label: 'Music' },
  { path: '/app/map', icon: Map, label: 'Map' },
  { path: '/app/charging', icon: BatteryCharging, label: 'Charging' },
  { path: '/app/menu', icon: Grid, label: 'Menu' },
  { path: '/app/settings', icon: Settings, label: 'Settings' },
];

export function SideNav() {
  return (
    <div className="w-28 bg-white/90 dark:bg-black/60 backdrop-blur-xl border-l border-gray-200 dark:border-white/10 flex flex-col items-center py-8 gap-6 z-40 h-full">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `relative w-16 h-16 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
              isActive
                ? 'bg-indigo-600 dark:bg-white/20 text-white shadow-lg'
                : 'text-gray-500 dark:text-white/50 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white/80'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-indigo-600 dark:bg-white/10 rounded-2xl border-0 dark:border dark:border-white/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className="w-7 h-7 relative z-10" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium relative z-10">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}
