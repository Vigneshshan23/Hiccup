import { Compass, Heart, User } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavigationProps {
  activeTab: 'discover' | 'shared' | 'personal';
  onTabChange: (tab: 'discover' | 'shared' | 'personal') => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'discover' as const, icon: Compass, label: 'Discover' },
    { id: 'shared' as const, icon: Heart, label: 'Shared' },
    { id: 'personal' as const, icon: User, label: 'My Space' },
  ];

  return (
    <div className="bg-white/90 backdrop-blur-lg border-t border-slate-200 px-6 py-3 flex items-center justify-around shadow-[0_-4px_20px_-2px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 relative py-2 px-4 transition-colors"
          >
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary/10 rounded-2xl"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon
              className={`w-6 h-6 relative z-10 transition-colors ${isActive ? 'text-primary' : 'text-text-light hover:text-text-muted'
                }`}
            />
            <span
              className={`text-[10px] font-medium relative z-10 transition-colors ${isActive ? 'text-primary' : 'text-text-light'
                }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}