import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface AppIconProps {
  icon: LucideIcon;
  label: string;
  color: string;
  onClick?: () => void;
}

export function AppIcon({ icon: Icon, label, color, onClick }: AppIconProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex flex-col items-center gap-3 group cursor-pointer"
    >
      <div
        className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl transition-all group-hover:shadow-3xl"
        style={{ backgroundColor: color }}
      >
        <Icon className="w-12 h-12 text-white" strokeWidth={2} />
      </div>
      <span className="text-white text-sm font-medium">{label}</span>
    </motion.button>
  );
}
