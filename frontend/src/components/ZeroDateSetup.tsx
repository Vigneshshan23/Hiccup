import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Tag, Lock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { sensitiveTags } from '../lib/mockData';

interface ZeroDateSetupProps {
  profile: any;
  onStart: () => void;
  onBack: () => void;
}

export function ZeroDateSetup({ profile, onStart, onBack }: ZeroDateSetupProps) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['All']);
  const [selectedModalities, setSelectedModalities] = useState<string[]>(['Text', 'Images']);
  const [dateRange, setDateRange] = useState('all-time');

  const topics = ['All', 'Books', 'Travel', 'Music', 'Food', 'Art', 'Life'];
  const modalities = ['Text', 'Images', 'Audio', 'Video'];

  const toggleTopic = (topic: string) => {
    if (topic === 'All') {
      setSelectedTopics(['All']);
    } else {
      setSelectedTopics(prev => {
        const filtered = prev.filter(t => t !== 'All');
        return filtered.includes(topic) ? filtered.filter(t => t !== topic) : [...filtered, topic];
      });
    }
  };

  const toggleModality = (modality: string) => {
    setSelectedModalities(prev =>
      prev.includes(modality) ? prev.filter(m => m !== modality) : [...prev, modality]
    );
  };

  return (
    <div className="h-full flex flex-col bg-[#FAF8F5]">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white">
        <button onClick={onBack} className="mb-4 p-2 -ml-2 hover:bg-[#F5E6DC] rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-[#6B5B51]" />
        </button>

        <h1 className="text-[#6B5B51] mb-2">Zero Date Setup</h1>
        <p className="text-sm text-[#9B8B81]">With {profile.name}</p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
        {/* Explanation Card */}
        <motion.div
          className="bg-gradient-to-br from-[#D4A5A5] to-[#C99595] rounded-3xl p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-3 mb-3">
            <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
            <div>
              <h3 className="mb-2">What's a Zero Date?</h3>
              <p className="text-sm text-white/90 leading-relaxed">
                A 7-day AI-guided conversation that answers your questions using only {profile.name}'s Space.
                Think of it as getting to know someone's mind before meeting their face.
              </p>
            </div>
          </div>
          <div className="bg-white/20 rounded-2xl px-4 py-3 mt-4">
            <p className="text-sm">First 5 questions are free 😌</p>
          </div>
        </motion.div>

        {/* Scope Builder */}
        <div>
          <h3 className="text-[#6B5B51] mb-3">Choose Topics</h3>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => toggleTopic(topic)}
                className={`px-4 py-2 rounded-full transition-colors ${selectedTopics.includes(topic)
                    ? 'bg-[#D4A5A5] text-white'
                    : 'bg-white text-[#9B8B81] border border-[#EDE7E0]'
                  }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Modalities */}
        <div>
          <h3 className="text-[#6B5B51] mb-3">Include Content Types</h3>
          <div className="flex flex-wrap gap-2">
            {modalities.map((modality) => (
              <button
                key={modality}
                onClick={() => toggleModality(modality)}
                className={`px-4 py-2 rounded-full transition-colors ${selectedModalities.includes(modality)
                    ? 'bg-[#8BA8A0] text-white'
                    : 'bg-white text-[#9B8B81] border border-[#EDE7E0]'
                  }`}
              >
                {modality}
              </button>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div>
          <h3 className="text-[#6B5B51] mb-3">Time Range</h3>
          <div className="space-y-2">
            {[
              { value: 'recent', label: 'Last 30 days', desc: 'Recent thoughts & updates' },
              { value: '3-months', label: 'Last 3 months', desc: 'Balance of new & old' },
              { value: 'all-time', label: 'All time', desc: 'Full archive access' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setDateRange(option.value)}
                className={`w-full p-4 rounded-2xl text-left transition-all ${dateRange === option.value
                    ? 'bg-white border-2 border-[#D4A5A5]'
                    : 'bg-white border border-[#EDE7E0]'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#6B5B51] mb-1">{option.label}</div>
                    <div className="text-sm text-[#9B8B81]">{option.desc}</div>
                  </div>
                  <Calendar className={`w-5 h-5 ${dateRange === option.value ? 'text-[#D4A5A5]' : 'text-[#B5A59B]'
                    }`} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sensitive Topics */}
        <div className="bg-[#F5E6DC] rounded-2xl p-4">
          <div className="flex items-start gap-3 mb-3">
            <Lock className="w-5 h-5 text-[#8B7B71] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-[#6B5B51] mb-1">Auto-excluded topics</h4>
              <p className="text-sm text-[#8B7B71] mb-3">
                These are protected by default for everyone's comfort
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {sensitiveTags.map((topic) => (
              <span
                key={topic}
                className="px-3 py-1 bg-white/60 text-[#8B7B71] rounded-full text-sm"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 py-4 bg-white border-t border-[#EDE7E0]">
        <button
          onClick={onStart}
          className="w-full py-4 bg-[#D4A5A5] text-white rounded-full hover:bg-[#C99595] transition-colors"
        >
          {profile.status === 'single' ? 'Start Zero Date' : 'Request Access'}
        </button>
        <p className="text-center text-sm text-[#9B8B81] mt-3">
          7 days • 5 free questions
        </p>
      </div>
    </div>
  );
}