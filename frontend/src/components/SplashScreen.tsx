import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

interface SplashScreenProps {
  onNext: () => void;
}

export function SplashScreen({ onNext }: SplashScreenProps) {
  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center bg-background px-8"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="relative mb-8"
      >
        <div className="relative">
          <Heart className="w-24 h-24 text-primary fill-primary" />
          <motion.div
            className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      <motion.h1
        className="text-6xl mb-4 text-text-main font-bold tracking-tight"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        hiccup
      </motion.h1>

      <motion.p
        className="text-text-muted text-center mb-12 text-lg"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        No swiping. Just vibing.
      </motion.p>

      <motion.button
        onClick={onNext}
        className="btn-primary w-full max-w-[260px] shadow-glow"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileTap={{ scale: 0.95 }}
      >
        Get Started
      </motion.button>

      <motion.div
        className="absolute bottom-8 text-text-light text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        v1.0.0
      </motion.div>
    </motion.div>
  );
}
