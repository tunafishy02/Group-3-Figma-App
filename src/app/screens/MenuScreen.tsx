import {
  Navigation,
  Music,
  Phone,
  Thermometer,
  Map,
  Radio,
  MessageSquare,
  Settings,
  Calendar,
  Camera
} from 'lucide-react';
import { AppIcon } from '../components/AppIcon';
import { useNavigate } from 'react-router';

export function MenuScreen() {
  const navigate = useNavigate();

  const apps = [
    { icon: Navigation, label: 'Maps', color: '#34C759', path: '/app/map' },
    { icon: Music, label: 'Music', color: '#FF2D55', path: '/app/music' },
    { icon: Phone, label: 'Phone', color: '#30D158' },
    { icon: MessageSquare, label: 'Messages', color: '#0A84FF' },
    { icon: Thermometer, label: 'Climate', color: '#5E5CE6', path: '/app/climate' },
    { icon: Radio, label: 'Radio', color: '#FF9F0A' },
    { icon: Calendar, label: 'Calendar', color: '#FF453A' },
    { icon: Camera, label: 'Camera', color: '#64D2FF' },
    { icon: Map, label: 'Navigation', color: '#BF5AF2', path: '/app/map' },
    { icon: Settings, label: 'Settings', color: '#98989D', path: '/app/settings' },
  ];

  return (
    <div className="size-full flex flex-col justify-center items-center">
      <div className="grid grid-cols-5 gap-x-16 gap-y-12 max-w-7xl">
        {apps.map((app, index) => (
          <AppIcon
            key={index}
            icon={app.icon}
            label={app.label}
            color={app.color}
            onClick={() => app.path && navigate(app.path)}
          />
        ))}
      </div>
    </div>
  );
}
