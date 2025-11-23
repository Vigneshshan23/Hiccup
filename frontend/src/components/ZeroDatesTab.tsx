import { motion } from 'motion/react';
import { Send, Inbox, Heart, Clock, Calendar, X } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ZeroDatesTabProps {
  onStartZeroDate: (profile: any) => void;
  onAcceptDate: (profile: any) => void;
}

// Mock data for sent zero dates
const mockSentZeroDates = [
  {
    id: 1,
    name: 'Maya',
    age: 26,
    city: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    completedDate: '2 days ago',
    matchScore: 87,
    status: 'pending' // pending, accepted, declined
  },
  {
    id: 2,
    name: 'Rohan',
    age: 28,
    city: 'Delhi',
    image: 'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    completedDate: '5 days ago',
    matchScore: 92,
    status: 'pending'
  },
];

// Mock data for received zero dates
const mockReceivedZeroDates = [
  {
    id: 3,
    name: 'Priya',
    age: 25,
    city: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    receivedDate: '1 day ago',
    matchScore: 85,
  },
];

export function ZeroDatesTab({ onStartZeroDate, onAcceptDate }: ZeroDatesTabProps) {
  const [activeSection, setActiveSection] = useState<'sent' | 'received'>('sent');
  const [sentDates, setSentDates] = useState(mockSentZeroDates);
  const [receivedDates, setReceivedDates] = useState(mockReceivedZeroDates);

  const handleMaybeLater = (id: number) => {
    // Move to "maybe later" state - in real app this would update backend
    setSentDates(prev => prev.filter(date => date.id !== id));
  };

  const handleDecline = (id: number) => {
    setReceivedDates(prev => prev.filter(date => date.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Section Toggle */}
      <div className="px-6 pt-4 pb-4 bg-white border-t border-slate-100">
        <div className="flex gap-2 bg-gradient-to-r from-primary/5 to-secondary/5 p-1 rounded-full">
          <button
            onClick={() => setActiveSection('sent')}
            className={`flex-1 py-2 px-4 rounded-full transition-all flex items-center justify-center gap-2 ${activeSection === 'sent' ? 'bg-white text-text-main shadow-md' : 'text-text-muted'
              }`}
          >
            <Send className="w-4 h-4" />
            <span className="text-sm">Sent ({sentDates.length})</span>
          </button>
          <button
            onClick={() => setActiveSection('received')}
            className={`flex-1 py-2 px-4 rounded-full transition-all flex items-center justify-center gap-2 ${activeSection === 'received' ? 'bg-white text-text-main shadow-md' : 'text-text-muted'
              }`}
          >
            <Inbox className="w-4 h-4" />
            <span className="text-sm">Received ({receivedDates.length})</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4 pb-20 space-y-4">
        {activeSection === 'sent' && (
          <>
            {sentDates.length > 0 ? (
              sentDates.map((profile, i) => (
                <SentDateCard
                  key={profile.id}
                  profile={profile}
                  onAskForDate={() => onAcceptDate(profile)}
                  onMaybeLater={() => handleMaybeLater(profile.id)}
                  delay={i * 0.1}
                />
              ))
            ) : (
              <EmptyState
                icon={Send}
                title="No Sent Requests"
                description="Start a Zero Date with someone to begin your connection journey"
              />
            )}
          </>
        )}

        {activeSection === 'received' && (
          <>
            {receivedDates.length > 0 ? (
              receivedDates.map((profile, i) => (
                <ReceivedDateCard
                  key={profile.id}
                  profile={profile}
                  onStartZeroDate={() => onStartZeroDate(profile)}
                  onDecline={() => handleDecline(profile.id)}
                  delay={i * 0.1}
                />
              ))
            ) : (
              <EmptyState
                icon={Inbox}
                title="No Date Requests"
                description="When someone completes a Zero Date and wants to connect, you'll see them here"
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

interface SentDateCardProps {
  profile: any;
  onAskForDate: () => void;
  onMaybeLater: () => void;
  delay: number;
}

function SentDateCard({ profile, onAskForDate, onMaybeLater, delay }: SentDateCardProps) {
  return (
    <motion.div
      className="bg-white rounded-3xl overflow-hidden shadow-lg border border-primary/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      {/* Profile Header */}
      <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-primary/5 to-white">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
            <ImageWithFallback
              src={profile.image}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-primary to-primary-hover rounded-full flex items-center justify-center border-2 border-white">
            <Heart className="w-3 h-3 text-white" fill="white" />
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-text-main mb-1">{profile.name}, {profile.age}</h3>
          <p className="text-sm text-text-muted">{profile.city}</p>
        </div>

        <div className="text-right">
          <div className="px-3 py-1 bg-white rounded-full border border-primary/10 mb-1">
            <span className="text-xs text-primary">{profile.matchScore}% match</span>
          </div>
          <p className="text-xs text-text-light">{profile.completedDate}</p>
        </div>
      </div>

      {/* Status */}
      <div className="px-5 py-3 bg-gradient-to-r from-primary/5 to-white border-y border-primary/10">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Clock className="w-4 h-4 text-primary" />
          <span>Waiting for their response...</span>
        </div>
      </div>

      {/* Actions */}
      <div className="p-5">
        <p className="text-sm text-text-muted mb-4 leading-relaxed">
          You completed a Zero Date with {profile.name}. Ready to take the next step?
        </p>

        <div className="flex gap-3">
          <button
            onClick={onMaybeLater}
            className="flex-1 py-3 bg-slate-50 text-text-muted rounded-2xl hover:bg-slate-100 transition-colors border border-slate-200 flex items-center justify-center gap-2"
          >
            <Clock className="w-4 h-4" />
            <span>Maybe Later</span>
          </button>
          <button
            onClick={onAskForDate}
            className="flex-1 py-3 bg-gradient-to-r from-primary to-primary-hover text-white rounded-2xl hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Ask for a Date</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface ReceivedDateCardProps {
  profile: any;
  onStartZeroDate: () => void;
  onDecline: () => void;
  delay: number;
}

function ReceivedDateCard({ profile, onStartZeroDate, onDecline, delay }: ReceivedDateCardProps) {
  return (
    <motion.div
      className="bg-white rounded-3xl overflow-hidden shadow-lg border border-secondary/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      {/* Profile Header */}
      <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-secondary/5 to-white">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
            <ImageWithFallback
              src={profile.image}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center border-2 border-white">
            <Heart className="w-3 h-3 text-white" fill="white" />
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-text-main mb-1">{profile.name}, {profile.age}</h3>
          <p className="text-sm text-text-muted">{profile.city}</p>
        </div>

        <div className="text-right">
          <div className="px-3 py-1 bg-white rounded-full border border-secondary/10 mb-1">
            <span className="text-xs text-secondary">{profile.matchScore}% match</span>
          </div>
          <p className="text-xs text-text-light">{profile.receivedDate}</p>
        </div>
      </div>

      {/* Status */}
      <div className="px-5 py-3 bg-gradient-to-r from-secondary/5 to-white border-y border-secondary/10">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
          <span className="text-text-main">Wants to connect with you!</span>
        </div>
      </div>

      {/* Actions */}
      <div className="p-5">
        <p className="text-sm text-text-muted mb-4 leading-relaxed">
          {profile.name} completed a Zero Date and would like to meet you. Start your Zero Date to decide!
        </p>

        <div className="flex gap-3">
          <button
            onClick={onDecline}
            className="px-5 py-3 bg-slate-50 text-text-muted rounded-2xl hover:bg-slate-100 transition-colors border border-slate-200 flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4" />
            <span>Decline</span>
          </button>
          <button
            onClick={onStartZeroDate}
            className="flex-1 py-3 bg-gradient-to-r from-secondary to-secondary/80 text-white rounded-2xl hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4" />
            <span>Start Zero Date</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyState({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-16 px-6"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="w-24 h-24 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-12 h-12 text-text-light" />
      </div>
      <h3 className="text-text-main mb-2">{title}</h3>
      <p className="text-sm text-text-muted text-center max-w-[260px]">
        {description}
      </p>
    </motion.div>
  );
}