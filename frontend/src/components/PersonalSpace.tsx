import { motion } from 'motion/react';
import { Camera, Plus, Heart, Users, MapPin, Edit2, Mic, Video, FileText, Image, Grid3x3, Play } from 'lucide-react';
import { useState } from 'react';
import { interests } from '../lib/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PersonalSpaceProps {
  userProfile: {
    name: string;
    age: number;
    city: string;
    status: 'single' | 'taken';
    tags: string[];
    bio: string;
  };
  onUpdateProfile: (profile: any) => void;
}

type ContentTab = 'photos' | 'voice' | 'videos' | 'journals';

const mockPhotos = [
  'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
];

const mockVoiceNotes = [
  { id: 1, title: 'My favorite books', duration: '2:34', date: '2 days ago' },
  { id: 2, title: 'Coffee preferences', duration: '1:15', date: '5 days ago' },
  { id: 3, title: 'Travel stories', duration: '4:20', date: '1 week ago' },
  { id: 4, title: 'Morning thoughts', duration: '3:10', date: '2 weeks ago' },
];

const mockVideos = [
  { id: 1, title: 'Quick intro', thumbnail: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400', duration: '0:45' },
  { id: 2, title: 'Weekend hike', thumbnail: 'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400', duration: '1:30' },
  { id: 3, title: 'Coffee making', thumbnail: 'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400', duration: '2:15' },
];

const mockJournals = [
  { id: 1, title: 'Why I love rainy days', excerpt: 'There\'s something magical about the sound of rain...', date: '2 days ago' },
  { id: 2, title: 'Thoughts on vulnerability', excerpt: 'Being vulnerable is not weakness, it\'s courage...', date: '5 days ago' },
  { id: 3, title: 'Travel memories', excerpt: 'The best journeys are the ones that surprise you...', date: '1 week ago' },
  { id: 4, title: 'Morning reflections', excerpt: 'Starting each day with gratitude changes everything...', date: '2 weeks ago' },
];

export function PersonalSpace({ userProfile, onUpdateProfile }: PersonalSpaceProps) {
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bio, setBio] = useState(userProfile.bio);
  const [activeTab, setActiveTab] = useState<ContentTab>('photos');

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-[#FFF5F7] to-[#F0F9FF]">
      {/* Header with Profile Info */}
      <div className="px-6 pt-12 pb-6 bg-gradient-to-br from-[#FF6B9D] to-[#FFA8C5] text-white">
        <div className="flex items-start gap-4 mb-4">
          <motion.div
            className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 shrink-0"
            whileHover={{ scale: 1.05 }}
          >
            <Camera className="w-8 h-8 text-white" />
          </motion.div>
          
          <div className="flex-1 pt-1">
            <h1 className="mb-1">{userProfile.name}, {userProfile.age}</h1>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm text-white/90">{userProfile.city}</span>
            </div>
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-white/20"
            >
              {userProfile.status === 'single' ? (
                <><Heart className="w-3 h-3" />Single</>
              ) : (
                <><Users className="w-3 h-3" />Taken</>
              )}
            </span>
          </div>
        </div>

        {/* Bio */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-4">
          {isEditingBio ? (
            <div>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-white/20 text-white placeholder-white/60 rounded-xl p-3 outline-none resize-none"
                rows={3}
                placeholder="Share a bit about yourself..."
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    onUpdateProfile({ ...userProfile, bio });
                    setIsEditingBio(false);
                  }}
                  className="px-4 py-2 bg-white text-[#FF6B9D] rounded-full text-sm"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setBio(userProfile.bio);
                    setIsEditingBio(false);
                  }}
                  className="px-4 py-2 bg-white/20 text-white rounded-full text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-start justify-between">
              <p className="text-sm text-white/90 flex-1">{bio}</p>
              <button
                onClick={() => setIsEditingBio(true)}
                className="ml-2 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <Edit2 className="w-4 h-4 text-white" />
              </button>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {userProfile.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs">
              {tag}
            </span>
          ))}
          <button className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white rounded-full text-xs border border-white/30 hover:bg-white/20 transition-colors">
            + Add
          </button>
        </div>
      </div>

      {/* Instagram-style Content Tabs */}
      <div className="bg-white border-b border-[#F0F0F0]">
        <div className="flex items-center justify-around px-6">
          <button
            onClick={() => setActiveTab('photos')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 border-b-2 transition-colors ${
              activeTab === 'photos'
                ? 'border-[#FF6B9D] text-[#2D3436]'
                : 'border-transparent text-[#B2BEC3]'
            }`}
          >
            <Image className="w-5 h-5" />
            <span className="text-sm">Photos</span>
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 border-b-2 transition-colors ${
              activeTab === 'voice'
                ? 'border-[#FF6B9D] text-[#2D3436]'
                : 'border-transparent text-[#B2BEC3]'
            }`}
          >
            <Mic className="w-5 h-5" />
            <span className="text-sm">Voice</span>
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 border-b-2 transition-colors ${
              activeTab === 'videos'
                ? 'border-[#FF6B9D] text-[#2D3436]'
                : 'border-transparent text-[#B2BEC3]'
            }`}
          >
            <Play className="w-5 h-5" />
            <span className="text-sm">Videos</span>
          </button>
          <button
            onClick={() => setActiveTab('journals')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 border-b-2 transition-colors ${
              activeTab === 'journals'
                ? 'border-[#FF6B9D] text-[#2D3436]'
                : 'border-transparent text-[#B2BEC3]'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-sm">Journals</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto pb-24">
        {activeTab === 'photos' && <PhotosTab photos={mockPhotos} />}
        {activeTab === 'voice' && <VoiceTab voiceNotes={mockVoiceNotes} />}
        {activeTab === 'videos' && <VideosTab videos={mockVideos} />}
        {activeTab === 'journals' && <JournalsTab journals={mockJournals} />}
      </div>

      {/* Floating Add Button */}
      <button className="absolute bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-[#FF6B9D] to-[#FFA8C5] rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}

function PhotosTab({ photos }: { photos: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-1 p-1">
      {photos.map((photo, i) => (
        <motion.div
          key={i}
          className="aspect-square bg-gradient-to-br from-[#FFE5E5] to-[#E5F5F5] rounded-lg overflow-hidden"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
        >
          <ImageWithFallback
            src={photo}
            alt={`Photo ${i + 1}`}
            className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
          />
        </motion.div>
      ))}
      
      {/* Add Photo Placeholder */}
      <motion.button
        className="aspect-square bg-gradient-to-br from-[#FFF5F7] to-[#F0F9FF] rounded-lg border-2 border-dashed border-[#FF6B9D] flex items-center justify-center hover:bg-[#FFE5E5] transition-colors"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: photos.length * 0.05 }}
      >
        <Plus className="w-8 h-8 text-[#FF6B9D]" />
      </motion.button>
    </div>
  );
}

function VoiceTab({ voiceNotes }: { voiceNotes: any[] }) {
  return (
    <div className="p-4 space-y-3">
      {voiceNotes.map((note, i) => (
        <motion.div
          key={note.id}
          className="bg-white rounded-2xl p-4 flex items-center gap-4 border border-[#FFE5E5]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B9D] to-[#FFA8C5] rounded-full flex items-center justify-center shrink-0">
            <Mic className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-[#2D3436] mb-1">{note.title}</h4>
            <div className="flex items-center gap-2 text-xs text-[#636E72]">
              <span>{note.duration}</span>
              <span>•</span>
              <span>{note.date}</span>
            </div>
          </div>
          <button className="w-10 h-10 bg-[#FFF5F7] rounded-full flex items-center justify-center hover:bg-[#FFE5E5] transition-colors">
            <Play className="w-5 h-5 text-[#FF6B9D]" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}

function VideosTab({ videos }: { videos: any[] }) {
  return (
    <div className="grid grid-cols-3 gap-1 p-1">
      {videos.map((video, i) => (
        <motion.div
          key={video.id}
          className="aspect-square bg-gradient-to-br from-[#FFE5E5] to-[#E5F5F5] rounded-lg overflow-hidden relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
        >
          <ImageWithFallback
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
              <Play className="w-6 h-6 text-[#FF6B9D] ml-1" />
            </div>
          </div>
          <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white">
            {video.duration}
          </div>
        </motion.div>
      ))}
      
      {/* Add Video Placeholder */}
      <motion.button
        className="aspect-square bg-gradient-to-br from-[#FFF5F7] to-[#F0F9FF] rounded-lg border-2 border-dashed border-[#FF6B9D] flex items-center justify-center hover:bg-[#FFE5E5] transition-colors"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: videos.length * 0.05 }}
      >
        <Plus className="w-8 h-8 text-[#FF6B9D]" />
      </motion.button>
    </div>
  );
}

function JournalsTab({ journals }: { journals: any[] }) {
  return (
    <div className="p-4 space-y-3">
      {journals.map((journal, i) => (
        <motion.div
          key={journal.id}
          className="bg-white rounded-2xl p-5 border border-[#FFE5E5] hover:border-[#FF6B9D] transition-colors cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FFA8C5] to-[#FF6B9D] rounded-full flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-[#2D3436] mb-1">{journal.title}</h4>
              <p className="text-xs text-[#636E72]">{journal.date}</p>
            </div>
          </div>
          <p className="text-sm text-[#636E72] line-clamp-2 leading-relaxed">
            {journal.excerpt}
          </p>
        </motion.div>
      ))}
    </div>
  );
}