import { motion } from 'motion/react';
import { Lock, Image, FileText, Mic, Video, Tag, MapPin, Settings, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { mockSpaceItems } from '../lib/mockData';

interface ProfileSpaceProps {
  profile: any;
  onBack: () => void;
  onZeroDate: () => void;
}

type Tab = 'posts' | 'media' | 'journals' | 'audio' | 'tags';

export function ProfileSpace({ profile, onBack, onZeroDate }: ProfileSpaceProps) {
  const [activeTab, setActiveTab] = useState<Tab>('posts');

  const tabs = [
    { id: 'posts' as Tab, label: 'Posts', icon: FileText },
    { id: 'media' as Tab, label: 'Media', icon: Image },
    { id: 'journals' as Tab, label: 'Journals', icon: FileText },
    { id: 'audio' as Tab, label: 'Audio', icon: Mic },
    { id: 'tags' as Tab, label: 'Tags', icon: Tag },
  ];

  // Default values if profile is missing
  const { name = 'User', age = '', city = 'Unknown', tags = [], image } = profile || {};

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 bg-surface/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={onBack}
              className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-text-main" />
            </button>
            <h1 className="text-2xl font-bold text-text-main">Profile</h1>
          </div>
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <Settings className="w-6 h-6 text-text-muted" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-slate-200 border-4 border-white shadow-sm overflow-hidden">
            <img
              src={image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop"}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-main">{name}, {age}</h2>
            <p className="text-text-muted text-sm flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {city}
            </p>
            <div className="flex gap-2 mt-2">
              {tags.slice(0, 2).map((tag: string, index: number) => (
                <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
            <div className="text-2xl font-bold text-primary mb-1">12</div>
            <div className="text-xs text-text-muted font-medium">Vibes</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
            <div className="text-2xl font-bold text-secondary mb-1">5</div>
            <div className="text-xs text-text-muted font-medium">Dates</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
            <div className="text-2xl font-bold text-accent mb-1">84%</div>
            <div className="text-xs text-text-muted font-medium">Response</div>
          </div>
        </div>

        {/* Edit Profile Button - Only show if it's the current user, but for now we might hide it or keep it static */}
        {/* <button className="w-full py-3 bg-white border border-slate-200 text-text-main rounded-2xl font-medium hover:bg-slate-50 transition-colors mb-8">
          Edit Profile
        </button> */}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${isActive
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-text-muted hover:bg-slate-50 border border-slate-200'
                  }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-2 gap-4 pb-20">
          {mockSpaceItems
            .filter((item) => {
              if (activeTab === 'posts') return true; // Show all for posts for now, or filter by type if we had 'post' type
              if (activeTab === 'media') return item.type === 'photo' || item.type === 'video';
              if (activeTab === 'journals') return item.type === 'journal';
              if (activeTab === 'audio') return item.type === 'audio';
              return true;
            })
            .map((item, index) => (
              <SpaceItem key={item.id} item={item} delay={index * 0.1} />
            ))}
        </div>
      </div>

      {/* Info Banner */}
      <div
        onClick={onZeroDate}
        className="px-6 py-4 bg-primary/5 border-t border-primary/10 cursor-pointer hover:bg-primary/10 transition-colors"
      >
        <p className="text-sm text-text-muted text-center flex items-center justify-center gap-2">
          <Lock className="w-4 h-4 text-primary" />
          <span>Some items are private. Start a Zero Date to explore more</span>
        </p>
      </div>
    </div>
  );
}

interface SpaceItemProps {
  item: any;
  delay: number;
}

function SpaceItem({ item, delay }: SpaceItemProps) {
  const getIcon = () => {
    switch (item.type) {
      case 'journal': return FileText;
      case 'photo': return Image;
      case 'audio': return Mic;
      case 'video': return Video;
      default: return FileText;
    }
  };

  const getGradient = () => {
    switch (item.type) {
      case 'journal': return 'from-primary/80 to-primary';
      case 'photo': return 'from-secondary/80 to-secondary';
      case 'audio': return 'from-accent/80 to-accent';
      case 'video': return 'from-slate-400 to-slate-500';
      default: return 'from-primary/80 to-primary';
    }
  };

  const Icon = getIcon();

  return (
    <motion.div
      className={`aspect-square rounded-2xl bg-gradient-to-br ${getGradient()} p-4 flex flex-col justify-between relative overflow-hidden ${item.isPrivate ? 'opacity-60' : ''}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: item.isPrivate ? 0.6 : 1, scale: 1 }}
      transition={{ delay }}
      whileTap={{ scale: 0.95 }}
    >
      {item.isPrivate && (
        <div className="absolute top-3 right-3">
          <Lock className="w-4 h-4 text-white" />
        </div>
      )}

      <Icon className="w-6 h-6 text-white/80" />

      <div>
        <h4 className="text-white text-sm mb-1 line-clamp-2">{item.title}</h4>
        <p className="text-white/70 text-xs">{item.date}</p>
      </div>
    </motion.div>
  );
}