import { motion } from 'motion/react';
import { Users, Compass } from 'lucide-react';

interface EmptySharedSpaceProps {
  onNavigateToDiscover: () => void;
}

export function EmptySharedSpace({ onNavigateToDiscover }: EmptySharedSpaceProps) {
  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center bg-background px-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <Users className="w-10 h-10 text-text-light" />
      </div>

      <h2 className="text-2xl font-bold text-text-main mb-3">No Shared Space Yet</h2>
      <p className="text-text-muted mb-8 max-w-[260px]">
        Connect with a partner or vibe with someone to unlock your shared space.
      </p>

      <button
        onClick={onNavigateToDiscover}
        className="btn-primary w-full max-w-[260px] shadow-glow flex items-center justify-center gap-2"
      >
        <Compass className="w-5 h-5" />
        <span>Discover People</span>
      </button>

      <div className="mt-8 bg-white rounded-2xl p-6 max-w-[320px] border border-slate-100 shadow-sm">
        <h3 className="text-text-main font-medium mb-2">What's a Shared Space?</h3>
        <p className="text-sm text-text-muted leading-relaxed">
          Once you vibe with someone, you'll unlock a private space to share moments, chat, get date ideas, and build your connection together.
        </p>
      </div>
    </motion.div>
  );
}