import { motion } from 'motion/react';
import { Heart, QrCode, Users } from 'lucide-react';
import { useState } from 'react';

interface PartnerConnectProps {
  onConnect: () => void;
}

export function PartnerConnect({ onConnect }: PartnerConnectProps) {
  const [hiccupId, setHiccupId] = useState('');
  const [showScanner, setShowScanner] = useState(false);

  const handleConnect = () => {
    if (hiccupId.trim()) {
      onConnect();
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-16 pb-8 text-center">
        <motion.div
          className="w-24 h-24 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
        >
          <Heart className="w-12 h-12 text-white" fill="white" />
        </motion.div>

        <h1 className="text-text-main mb-3 text-2xl font-bold">Connect with Your Partner</h1>
        <p className="text-text-muted max-w-[280px] mx-auto">
          Enter your partner's Hiccup ID or scan their QR code to unlock your Shared Space
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 space-y-6">
        {!showScanner ? (
          <>
            {/* Hiccup ID Input */}
            <motion.div
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-text-main font-medium">Enter Hiccup ID</h3>
              </div>

              <input
                type="text"
                value={hiccupId}
                onChange={(e) => setHiccupId(e.target.value)}
                placeholder="e.g., @maya_2024"
                className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-main placeholder-text-light transition-all"
              />

              <button
                onClick={handleConnect}
                disabled={!hiccupId.trim()}
                className="w-full mt-4 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Connect Now
              </button>
            </motion.div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-text-light text-sm">or</span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            {/* QR Scanner Option */}
            <motion.button
              onClick={() => setShowScanner(true)}
              className="w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:border-primary/50 transition-colors group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <QrCode className="w-8 h-8 text-accent" />
                </div>
                <div className="text-left">
                  <h3 className="text-text-main font-medium mb-1">Scan QR Code</h3>
                  <p className="text-sm text-text-muted">Use your camera to scan</p>
                </div>
              </div>
            </motion.button>
          </>
        ) : (
          /* QR Scanner View */
          <motion.div
            className="bg-white rounded-3xl p-6 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="aspect-square bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center mb-6 relative overflow-hidden">
              <QrCode className="w-32 h-32 text-white/30" />

              {/* Scanning Animation */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent"
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <h3 className="text-text-main text-center mb-2 font-medium">Point at QR Code</h3>
            <p className="text-sm text-text-muted text-center mb-4">
              Position the QR code within the frame
            </p>

            <button
              onClick={() => setShowScanner(false)}
              className="w-full py-3 bg-slate-100 text-text-muted rounded-2xl hover:bg-slate-200 transition-colors font-medium"
            >
              Cancel
            </button>
          </motion.div>
        )}

        {/* Help Text */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white">
          <p className="text-sm text-text-muted text-center">
            <span className="text-text-main font-medium">💡 Tip:</span> You can find your partner's Hiccup ID on their profile
          </p>
        </div>
      </div>
    </div>
  );
}