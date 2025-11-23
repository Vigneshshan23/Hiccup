import { motion } from 'motion/react';
import { Search, QrCode, MapPin, Heart, Users, Sparkles, Settings, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockProfiles } from '../lib/mockData';
import { ZeroDatesTab } from './ZeroDatesTab';

interface DiscoverFeedProps {
  onViewSpace: (profile: any) => void;
  onZeroDate: (profile: any) => void;
  onSettings: () => void;
}

const allTags = ['Books', 'Coffee', 'Art', 'Music', 'Tech', 'Travel', 'Yoga', 'Cooking', 'Film', 'Writing'];

export function DiscoverFeed({ onViewSpace, onZeroDate, onSettings }: DiscoverFeedProps) {
  const [mode, setMode] = useState<'feed' | 'search' | 'zerodates'>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTags, setSearchTags] = useState<string[]>([]);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [profiles, setProfiles] = useState(mockProfiles);

  const handleRemoveProfile = (profileId: number) => {
    setProfiles(prev => prev.filter(p => p.id !== profileId));
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-surface/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-text-main tracking-tight">Discover</h1>
          <button onClick={onSettings} className="p-2 hover:bg-surface-hover rounded-full transition-colors text-text-muted">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-1 bg-surface-hover p-1.5 rounded-full border border-slate-200">
          <button
            onClick={() => setMode('feed')}
            className={`flex-1 py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-2 font-medium ${mode === 'feed' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-main'
              }`}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">For You</span>
          </button>
          <button
            onClick={() => setMode('search')}
            className={`flex-1 py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-2 font-medium ${mode === 'search' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-main'
              }`}
          >
            <Search className="w-4 h-4" />
            <span className="text-sm">Search</span>
          </button>
          <button
            onClick={() => setMode('zerodates')}
            className={`flex-1 py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-2 font-medium ${mode === 'zerodates' ? 'bg-white text-primary shadow-sm' : 'text-text-muted hover:text-text-main'
              }`}
          >
            <Heart className="w-4 h-4" />
            <span className="text-sm">Dates</span>
          </button>
        </div>
      </div>

      {/* Zero Dates Mode */}
      {mode === 'zerodates' && (
        <ZeroDatesTab
          onStartZeroDate={(profile) => onZeroDate(profile)}
          onAcceptDate={(profile) => {
            // In real app, this would send acceptance and wait for other person's response
            // For now, we'll just show that the request was sent
            alert(`Date request sent to ${profile.name}! They'll receive your request.`);
          }}
        />
      )}

      {/* Search Mode - Combined Hiccup ID Search and QR */}
      {mode === 'search' && (
        <div className="px-6 py-4">
          {/* Hiccup ID Search */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search by Hiccup ID (e.g., @maya_2024)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-main placeholder-text-light transition-all shadow-sm"
            />
            <Search className="w-5 h-5 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* QR Scanner Button */}
          <button
            onClick={() => setShowQRScanner(!showQRScanner)}
            className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white rounded-2xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all mb-6 font-medium"
          >
            <QrCode className="w-5 h-5" />
            <span>{showQRScanner ? 'Close Scanner' : 'Scan QR Code'}</span>
          </button>

          {/* QR Scanner */}
          {showQRScanner && (
            <motion.div
              className="bg-gradient-to-br from-primary to-accent rounded-3xl p-6 mb-6 shadow-xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <div className="aspect-square bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden border border-white/30">
                <QrCode className="w-24 h-24 text-white/60" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent"
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <p className="text-white text-center text-sm font-medium">
                Position QR code within frame to connect
              </p>
            </motion.div>
          )}

          {/* Interest Tags Filter */}
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearchTags(prev =>
                    prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                  );
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${searchTags.includes(tag)
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-white text-text-muted border border-slate-200 hover:border-primary/50 hover:text-primary'
                  }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feed Mode */}
      {mode === 'feed' && (
        <div className="flex-1 overflow-y-auto px-6 py-4 pb-20 space-y-4">
          {profiles.map((profile, i) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onViewSpace={() => onViewSpace(profile)}
              onZeroDate={() => onZeroDate(profile)}
              onRemove={() => handleRemoveProfile(profile.id)}
              delay={i * 0.1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface ProfileCardProps {
  profile: any;
  onViewSpace: () => void;
  onZeroDate: () => void;
  onRemove: () => void;
  delay: number;
}

function ProfileCard({ profile, onViewSpace, onZeroDate, onRemove, delay }: ProfileCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Mock images - in real app these would come from profile.images
  const profileImages = [
    'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % profileImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + profileImages.length) % profileImages.length);
  };

  return (
    <motion.div
      className="bg-surface rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 relative group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      {/* Remove Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="absolute top-3 right-3 z-20 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Image Carousel */}
      <div className="relative aspect-[4/3] bg-slate-100">
        <ImageWithFallback
          src={profileImages[currentImageIndex]}
          alt={profile.name}
          className="w-full h-full object-cover"
        />

        {/* Navigation Buttons */}
        {profileImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 text-text-main" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all active:scale-95"
            >
              <ChevronRight className="w-5 h-5 text-text-main" />
            </button>
          </>
        )}

        {/* Image Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 p-1.5 bg-black/20 backdrop-blur-sm rounded-full">
          {profileImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-1.5 rounded-full transition-all ${index === currentImageIndex
                ? 'w-6 bg-white'
                : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
            />
          ))}
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-text-main">{profile.name}, {profile.age}</h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 ${profile.status === 'single'
                  ? 'bg-primary/10 text-primary'
                  : 'bg-emerald-100 text-emerald-700'
                  }`}
              >
                {profile.status === 'single' ? (
                  <><Heart className="w-3 h-3" />Single</>
                ) : (
                  <><Users className="w-3 h-3" />Taken</>
                )}
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm text-text-muted">
              <MapPin className="w-3.5 h-3.5" />
              {profile.city}
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {profile.tags.map((tag: string) => (
            <span key={tag} className="px-3 py-1 bg-slate-50 text-text-muted border border-slate-100 rounded-full text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Recent Post Preview */}
        <div className="bg-slate-50 rounded-2xl p-4 mb-5 border border-slate-100">
          <p className="text-sm text-text-main line-clamp-2 italic">"{profile.recentPost}"</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onViewSpace}
            className="flex-1 py-3.5 bg-white text-text-main rounded-2xl hover:bg-slate-50 transition-colors border border-slate-200 font-medium text-sm"
          >
            View Space
          </button>
          <button
            onClick={onZeroDate}
            className="flex-1 py-3.5 bg-primary text-white rounded-2xl hover:bg-primary-hover shadow-lg shadow-primary/25 transition-all font-medium text-sm"
          >
            Zero Date?
          </button>
        </div>
      </div>
    </motion.div>
  );
}