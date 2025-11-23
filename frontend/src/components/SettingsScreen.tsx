import { motion } from 'motion/react';
import { ArrowLeft, Lock, Shield, Eye, EyeOff, CreditCard, Flag, HelpCircle, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { sensitiveTags } from '../lib/mockData';

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [showSensitive, setShowSensitive] = useState(false);

  const settingsSections = [
    {
      title: 'Privacy & Safety',
      icon: Shield,
      items: [
        { label: 'Who can see my Space', value: 'Friends only', icon: Eye },
        { label: 'Block sensitive content', value: 'Enabled', icon: EyeOff },
        { label: 'Manage blocked users', value: '2 users', icon: Lock },
      ],
    },
    {
      title: 'Account',
      icon: Lock,
      items: [
        { label: 'KYC Verification', value: 'Pending', icon: Shield },
        { label: 'Payment Methods', value: '1 card', icon: CreditCard },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-[#FAF8F5]">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white">
        <button onClick={onBack} className="mb-4 p-2 -ml-2 hover:bg-[#F5E6DC] rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-[#6B5B51]" />
        </button>
        <h1 className="text-[#6B5B51] mb-2">Settings</h1>
        <p className="text-sm text-[#9B8B81]">Manage your experience</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
        {/* Theme Toggle */}
        <div className="bg-white rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-5 h-5 text-[#9B8B81]" /> : <Sun className="w-5 h-5 text-[#9B8B81]" />}
              <div>
                <div className="text-[#6B5B51]">Dark Mode</div>
                <div className="text-sm text-[#9B8B81]">Easy on the eyes</div>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-14 h-8 rounded-full transition-colors relative ${
                darkMode ? 'bg-[#8BA8A0]' : 'bg-[#EDE7E0]'
              }`}
            >
              <motion.div
                className="absolute w-6 h-6 bg-white rounded-full top-1"
                animate={{ left: darkMode ? '28px' : '4px' }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </div>

        {/* Settings Sections */}
        {settingsSections.map((section, i) => {
          const SectionIcon = section.icon;
          return (
            <div key={i} className="bg-white rounded-3xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#EDE7E0] flex items-center gap-3">
                <SectionIcon className="w-5 h-5 text-[#9B8B81]" />
                <h3 className="text-[#6B5B51]">{section.title}</h3>
              </div>
              <div className="divide-y divide-[#EDE7E0]">
                {section.items.map((item, j) => {
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={j}
                      className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#FAF8F5] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <ItemIcon className="w-5 h-5 text-[#B5A59B]" />
                        <span className="text-[#6B5B51]">{item.label}</span>
                      </div>
                      <span className="text-sm text-[#9B8B81]">{item.value}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Sensitive Tags Control */}
        <div className="bg-white rounded-3xl p-5">
          <button
            onClick={() => setShowSensitive(!showSensitive)}
            className="w-full flex items-center justify-between mb-4"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#9B8B81]" />
              <div className="text-left">
                <div className="text-[#6B5B51]">Sensitive Topics</div>
                <div className="text-sm text-[#9B8B81]">Auto-hide from Zero Dates</div>
              </div>
            </div>
            <motion.div
              animate={{ rotate: showSensitive ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
            </motion.div>
          </button>

          {showSensitive && (
            <motion.div
              className="pt-4 border-t border-[#EDE7E0]"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <div className="flex flex-wrap gap-2">
                {sensitiveTags.map((tag) => (
                  <button
                    key={tag}
                    className="px-4 py-2 bg-[#F5E6DC] text-[#8B7B71] rounded-full text-sm hover:bg-[#E8D5C4] transition-colors"
                  >
                    {tag} ✓
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Help & Support */}
        <div className="bg-white rounded-3xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EDE7E0] flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-[#9B8B81]" />
            <h3 className="text-[#6B5B51]">Help & Support</h3>
          </div>
          <div className="divide-y divide-[#EDE7E0]">
            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#FAF8F5] transition-colors">
              <span className="text-[#6B5B51]">FAQs</span>
            </button>
            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#FAF8F5] transition-colors">
              <div className="flex items-center gap-3">
                <Flag className="w-5 h-5 text-[#B5A59B]" />
                <span className="text-[#6B5B51]">Report an Issue</span>
              </div>
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-[#F5E6DC] rounded-2xl p-4 mb-8">
          <p className="text-sm text-[#8B7B71] text-center">
            🔒 Hiccup is not designed for collecting PII or storing sensitive data. 
            Your privacy matters to us.
          </p>
        </div>
      </div>
    </div>
  );
}