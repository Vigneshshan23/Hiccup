import { motion } from 'motion/react';
import { X, Check } from 'lucide-react';

interface PaymentModalProps {
  onClose: () => void;
}

export function PaymentModal({ onClose }: PaymentModalProps) {
  const plans = [
    {
      questions: 1,
      price: 10,
      label: 'Single Question',
      popular: false,
    },
    {
      questions: 15,
      price: 79,
      label: 'Curious Pack',
      popular: true,
      savings: '47% off',
    },
    {
      questions: 50,
      price: 199,
      label: 'Deep Dive',
      popular: false,
      savings: '60% off',
    },
  ];

  return (
    <motion.div
      className="absolute inset-0 bg-black/50 flex items-end justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full bg-white rounded-t-[32px] px-6 pt-6 pb-8 max-h-[85%] overflow-y-auto"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#6B5B51]">Continue exploring</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F5E6DC] rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-[#9B8B81]" />
          </button>
        </div>

        <p className="text-[#9B8B81] mb-6">
          You've used your 5 free questions—don't be shy 😌
        </p>

        <div className="space-y-3 mb-6">
          {plans.map((plan, i) => (
            <motion.button
              key={i}
              className={`w-full rounded-3xl p-5 text-left transition-all relative overflow-hidden ${
                plan.popular
                  ? 'bg-gradient-to-br from-[#D4A5A5] to-[#C99595] text-white shadow-lg'
                  : 'bg-white border-2 border-[#EDE7E0] hover:border-[#D4A5A5]'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.98 }}
            >
              {plan.popular && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-white/20 rounded-full text-xs">
                  Most Popular
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className={`mb-1 ${plan.popular ? 'text-white' : 'text-[#6B5B51]'}`}>
                    {plan.label}
                  </div>
                  <div className={`text-sm ${plan.popular ? 'text-white/80' : 'text-[#9B8B81]'}`}>
                    {plan.questions} question{plan.questions > 1 ? 's' : ''}
                  </div>
                </div>
                <div className="text-right">
                  <div className={plan.popular ? 'text-white' : 'text-[#6B5B51]'}>
                    ₹{plan.price}
                  </div>
                  {plan.savings && (
                    <div className={`text-xs ${plan.popular ? 'text-white/80' : 'text-[#8BA8A0]'}`}>
                      {plan.savings}
                    </div>
                  )}
                </div>
              </div>

              <div className={`flex items-center gap-2 text-sm ${plan.popular ? 'text-white/90' : 'text-[#9B8B81]'}`}>
                <Check className="w-4 h-4" />
                <span>₹{(plan.price / plan.questions).toFixed(0)} per question</span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="bg-[#F5E6DC] rounded-2xl p-4 mb-6">
          <p className="text-sm text-[#8B7B71]">
            💳 Secure payment • Cancel anytime • Questions never expire
          </p>
        </div>

        <div className="text-center text-sm text-[#B5A59B]">
          Questions are valid for the entire 7-day Zero Date
        </div>
      </motion.div>
    </motion.div>
  );
}
