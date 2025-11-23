import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface VibeScreenProps {
  onNext: () => void;
}

export function VibeScreen({ onNext }: VibeScreenProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary via-accent to-secondary px-8">
      {/* Animated Hearts Merging */}
      <div className="relative mb-12">
        <motion.div
          className="absolute left-0"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Heart className="w-20 h-20 text-white fill-white/50" />
        </motion.div>
        <motion.div
          className="absolute right-0"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Heart className="w-20 h-20 text-white fill-white/50" />
        </motion.div>

        <motion.div
          className="w-24 h-24"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
        >
          <Sparkles className="w-24 h-24 text-white" />
        </motion.div>
      </div>

      {/* Message */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h1 className="text-white mb-4 text-4xl font-bold">You both vibed!</h1>
        <p className="text-white/90 text-lg font-medium">
          Shared Space unlocked
        </p>
      </motion.div>

      {/* Celebration Details */}
      <motion.div
        className="bg-white/20 backdrop-blur-md rounded-3xl p-6 mb-8 w-full border border-white/30"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="text-center text-white">
          <p className="text-sm mb-2 font-medium uppercase tracking-wider opacity-80">What happens next?</p>
          <div className="space-y-2 text-sm text-white font-medium">
            <div>✨ Access to each other's Spaces</div>
            <div>💬 Direct messaging unlocked</div>
            <div>🎯 Shared moments & prompts</div>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.button
        onClick={onNext}
        className="px-12 py-4 bg-white text-primary rounded-full shadow-lg hover:shadow-xl transition-all font-bold text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        whileTap={{ scale: 0.95 }}
      >
        Enter Shared Space
      </motion.button>

      {/* Confetti Effect */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-white"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            y: [0, -100],
          }}
          transition={{
            duration: 2,
            delay: 0.5 + i * 0.1,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      ))}
    </div>
  );
}
