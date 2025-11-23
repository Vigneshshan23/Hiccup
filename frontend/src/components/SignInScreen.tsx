import { motion } from 'motion/react';
import { Phone, Mail } from 'lucide-react';
import { useState } from 'react';

interface SignInScreenProps {
  onNext: () => void;
}

export function SignInScreen({ onNext }: SignInScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <div className="h-full flex flex-col bg-background px-6 pt-12 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col"
      >
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-text-main mb-3">Welcome back</h1>
          <p className="text-text-muted">Let's get you logged in and ready to vibe.</p>
        </div>

        <div className="space-y-4">
          {/* Phone Input */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
              <Phone className="w-5 h-5" />
            </div>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="(555) 000-0000"
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-main placeholder-text-light transition-all shadow-sm font-medium"
            />
          </div>

          <button
            onClick={onNext}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-glow hover:bg-primary-hover transition-all active:scale-[0.98]"
          >
            Continue
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-text-muted">Or continue with</span>
            </div>
          </div>

          {/* Google Sign In */}
          <button
            onClick={onNext}
            className="w-full flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-200 group"
          >
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-slate-100 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.21.81-.63z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <div className="text-text-main font-medium">Continue with Google</div>
              <div className="text-xs text-text-muted">One tap & done</div>
            </div>
          </button>

          {/* Apple Sign In */}
          <button
            onClick={onNext}
            className="w-full flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-200 group"
          >
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-slate-100 transition-colors">
              <svg className="w-5 h-5 text-text-main" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <div className="text-text-main font-medium">Continue with Apple</div>
              <div className="text-xs text-text-muted">Private & simple</div>
            </div>
          </button>

          {/* Email Option */}
          <button
            onClick={onNext}
            className="w-full flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-200 group"
          >
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-slate-100 transition-colors">
              <Mail className="w-5 h-5 text-text-main" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-text-main font-medium">Continue with Email</div>
              <div className="text-xs text-text-muted">Classic & reliable</div>
            </div>
          </button>
        </div>

        <div className="mt-8 text-center text-xs text-text-light px-4 pb-4">
          By continuing, you agree to our playful Terms and slightly serious Privacy Policy
        </div>
      </motion.div>
    </div>
  );
}
