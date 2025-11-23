import { motion } from 'motion/react';
import { Upload, Image, Mic, Video, FileText, Plus, Camera } from 'lucide-react';
import { useState } from 'react';
import { interests } from '../lib/mockData';

interface ProfileCreationProps {
  onNext: () => void;
}

export function ProfileCreation({ onNext }: ProfileCreationProps) {
  const [step, setStep] = useState(1);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };



  if (step === 1) {
    return (
      <div className="h-full flex flex-col bg-background px-6 pt-12 pb-8">
        <div className="mb-8">
          <h2 className="text-text-main text-2xl font-bold mb-2">Build your Space</h2>
          <p className="text-text-muted">Add what makes you... you</p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {/* Photo Upload */}
          <motion.div
            className="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 hover:border-primary/50 cursor-pointer transition-colors"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Image className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-text-main font-medium">Highlight Photos</div>
                <div className="text-sm text-text-muted">Show your world visually</div>
              </div>
              <Upload className="w-5 h-5 text-text-light" />
            </div>
          </motion.div>

          {/* Video Upload */}
          <motion.div
            className="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 hover:border-primary/50 cursor-pointer transition-colors"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Video className="w-6 h-6 text-secondary" />
              </div>
              <div className="flex-1">
                <div className="text-text-main font-medium">Intro Video</div>
                <div className="text-sm text-text-muted">Say hi in 30 seconds</div>
              </div>
              <Upload className="w-5 h-5 text-text-light" />
            </div>
          </motion.div>

          {/* Audio Upload */}
          <motion.div
            className="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 hover:border-primary/50 cursor-pointer transition-colors"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Mic className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <div className="text-text-main font-medium">Voice Note</div>
                <div className="text-sm text-text-muted">Let them hear you</div>
              </div>
              <Upload className="w-5 h-5 text-text-light" />
            </div>
          </motion.div>

          {/* Journal Upload */}
          <motion.div
            className="bg-white rounded-3xl p-6 border-2 border-dashed border-slate-200 hover:border-primary/50 cursor-pointer transition-colors"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-slate-500" />
              </div>
              <div className="flex-1">
                <div className="text-text-main font-medium">Journal Entry</div>
                <div className="text-sm text-text-muted">Share your thoughts</div>
              </div>
              <Upload className="w-5 h-5 text-text-light" />
            </div>
          </motion.div>
        </div>

        <button
          onClick={() => setStep(2)}
          className="w-full btn-primary shadow-glow"
        >
          Next: Add Interests
        </button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="h-full flex flex-col bg-background px-6 pt-12 pb-8">
        <div className="mb-8">
          <h2 className="text-text-main text-2xl font-bold mb-2">What lights you up?</h2>
          <p className="text-text-muted">Pick at least 3 interests</p>
        </div>

        <div className="flex-1 overflow-y-auto pb-4">
          <div className="flex flex-wrap gap-3">
            {interests.map((tag, i) => (
              <motion.button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-6 py-3 rounded-full transition-all font-medium ${selectedTags.includes(tag)
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-text-main border border-slate-200 hover:border-primary/50'
                  }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tag}
              </motion.button>
            ))}
            <button className="px-6 py-3 rounded-full bg-white text-text-main border-2 border-dashed border-slate-300 hover:border-primary hover:text-primary transition-colors font-medium">
              <Plus className="w-4 h-4 inline mr-2" />
              Add custom
            </button>
          </div>
        </div>

        <button
          onClick={() => setStep(3)}
          disabled={selectedTags.length < 3}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed shadow-glow"
        >
          Next: Final Details
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background px-6 pt-12 pb-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-main mb-2">Create Profile</h1>
        <p className="text-text-muted">Tell us a bit about yourself</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        {/* Photo Upload */}
        <div className="flex justify-center">
          <div className="w-32 h-32 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-text-light hover:bg-slate-50 transition-colors cursor-pointer">
            <Camera className="w-8 h-8 mb-2" />
            <span className="text-xs font-medium">Add Photo</span>
          </div>
        </div>

        {/* Name Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-main ml-1">Display Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Alex"
            className="w-full px-5 py-4 bg-white rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-main placeholder-text-light transition-all shadow-sm"
          />
        </div>

        {/* Bio Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-main ml-1">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="What makes you tick?"
            rows={4}
            className="w-full px-5 py-4 bg-white rounded-2xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-main placeholder-text-light transition-all shadow-sm resize-none"
          />
        </div>

        {/* Interests Preview */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-main ml-1">Selected Interests</label>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full btn-primary mt-6 shadow-glow"
      >
        Complete Profile
      </button>
    </div>
  );
}