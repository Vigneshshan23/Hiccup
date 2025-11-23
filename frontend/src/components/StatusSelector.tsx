import { motion } from 'motion/react';
import { Heart, Users } from 'lucide-react';
import { useState } from 'react';

interface StatusSelectorProps {
  onNext: (status: 'single' | 'taken') => void;
}

export function StatusSelector({ onNext }: StatusSelectorProps) {
  const [selected, setSelected] = useState<'single' | 'taken' | null>(null);

  const handleSelect = (status: 'single' | 'taken') => {
    setSelected(status);
    setTimeout(() => onNext(status), 800);
  };

  return (
    <div className="h-full flex flex-col bg-background px-6 pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h2 className="text-text-main text-2xl font-bold mb-2">Your current vibe?</h2>
        <p className="text-text-muted">This helps us show you the right Spaces</p>
      </motion.div>

      <div className="flex-1 flex flex-col gap-4">
        {/* Single Option */}
        <motion.button
          onClick={() => handleSelect('single')}
          className={`flex-1 rounded-3xl p-8 transition-all relative overflow-hidden ${selected === 'single'
              ? 'bg-gradient-to-br from-primary to-accent shadow-glow'
              : 'bg-white border-2 border-slate-100 hover:border-primary/50'
            }`}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col items-center justify-center h-full">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${selected === 'single' ? 'bg-white/20' : 'bg-primary/10'
              }`}>
              <Heart className={`w-8 h-8 ${selected === 'single' ? 'text-white' : 'text-primary'
                }`} />
            </div>
            <h3 className={`text-xl font-bold ${selected === 'single' ? 'text-white' : 'text-text-main'}`}>
              Single
            </h3>
            <p className={`text-sm mt-2 ${selected === 'single' ? 'text-white/90' : 'text-text-muted'
              }`}>
              Looking to connect
            </p>
          </div>
          {selected === 'single' && (
            <motion.div
              className="absolute top-4 right-4 w-6 h-6 bg-white rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
          )}
        </motion.button>

        {/* Taken Option */}
        <motion.button
          onClick={() => handleSelect('taken')}
          className={`flex-1 rounded-3xl p-8 transition-all relative overflow-hidden ${selected === 'taken'
              ? 'bg-gradient-to-br from-secondary to-pink-400 shadow-glow'
              : 'bg-white border-2 border-slate-100 hover:border-secondary/50'
            }`}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-col items-center justify-center h-full">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${selected === 'taken' ? 'bg-white/20' : 'bg-secondary/10'
              }`}>
              <Users className={`w-8 h-8 ${selected === 'taken' ? 'text-white' : 'text-secondary'
                }`} />
            </div>
            <h3 className={`text-xl font-bold ${selected === 'taken' ? 'text-white' : 'text-text-main'}`}>
              Taken
            </h3>
            <p className={`text-sm mt-2 ${selected === 'taken' ? 'text-white/90' : 'text-text-muted'
              }`}>
              Here with someone special
            </p>
          </div>
          {selected === 'taken' && (
            <motion.div
              className="absolute top-4 right-4 w-6 h-6 bg-white rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <svg className="w-4 h-4 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
          )}
        </motion.button>
      </div>

      <p className="text-center text-sm text-text-light mt-6">
        Don't worry, you can change this later 😌
      </p>
    </div>
  );
}