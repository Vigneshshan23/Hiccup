import { motion } from 'motion/react';
import { MessageCircle, Images, ShoppingBag, Sparkles, Plus, Calendar, ArrowLeft, Send, Image as ImageIcon, Heart, Users } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SharedSpaceProps {
  onBack: () => void;
}

const partnerInfo = {
  name: 'Maya',
  relationshipStart: 'January 15, 2024',
  image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
};

type MicroApp = 'chats' | 'moments' | 'wish' | 'thirdwheel' | 'counselling' | null;

export function SharedSpace({ onBack }: SharedSpaceProps) {
  const [activeMicroApp, setActiveMicroApp] = useState<MicroApp>(null);
  const [showBreakDialog, setShowBreakDialog] = useState(false);
  const [showOiNotification, setShowOiNotification] = useState(false);

  const handleOiClick = () => {
    setShowOiNotification(true);
    // In real app, this would send a push notification to the partner
    setTimeout(() => setShowOiNotification(false), 3000);
  };

  if (activeMicroApp === 'chats') {
    return <ChatsApp onBack={() => setActiveMicroApp(null)} />;
  }

  if (activeMicroApp === 'moments') {
    return <MomentsApp onBack={() => setActiveMicroApp(null)} />;
  }

  if (activeMicroApp === 'wish') {
    return <WishApp onBack={() => setActiveMicroApp(null)} />;
  }

  if (activeMicroApp === 'thirdwheel') {
    return <ThirdWheelApp onBack={() => setActiveMicroApp(null)} />;
  }

  if (activeMicroApp === 'counselling') {
    return <CounsellingApp onBack={() => setActiveMicroApp(null)} />;
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 bg-surface/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors">
              <ArrowLeft className="w-6 h-6 text-text-main" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-text-main">Shared Space</h1>
              <p className="text-text-muted text-sm">With {partnerInfo.name}</p>
            </div>
          </div>
          <button
            onClick={handleOiClick}
            className="flex -space-x-3 hover:scale-105 transition-transform cursor-pointer"
            title="Send an Oi!"
          >
            <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200"></div>
            <div className="w-10 h-10 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center text-primary font-bold">
              {partnerInfo.name[0]}
            </div>
          </button>
        </div>

        {/* Mood Tracker */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {['😊', '😴', '🤔', '😤', '🥰'].map((emoji) => (
            <button
              key={emoji}
              className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-xl hover:bg-white hover:shadow-md transition-all border border-slate-200"
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Oi Notification */}
      {showOiNotification && (
        <motion.div
          className="absolute top-24 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-6 py-4 shadow-2xl z-50 border-2 border-primary"
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-text-main">Oi sent to {partnerInfo.name}! 💕</p>
              <p className="text-xs text-text-muted">They'll get a flirty notification</p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Daily Prompt */}
        <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-6 text-white shadow-lg shadow-primary/20">
          <div className="flex items-center gap-2 mb-3 opacity-90">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">Daily Prompt</span>
          </div>
          <h3 className="text-xl font-medium mb-4 leading-relaxed">
            "What's one small thing I did this week that made you smile?"
          </h3>
          <button className="w-full py-3 bg-white/20 backdrop-blur-md rounded-xl hover:bg-white/30 transition-colors font-medium border border-white/30">
            Answer to unlock
          </button>
        </div>

        {/* Upcoming Plans */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-main">Upcoming Plans</h3>
            <button className="p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-text-main">Movie Night</h4>
                <p className="text-sm text-text-muted">Friday, 8:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Shared Gallery Preview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-main">Our Moments</h3>
            <button className="text-primary text-sm font-medium">View All</button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-slate-100 rounded-xl border border-slate-200"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Micro Apps Grid */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {/* Chats Micro App */}
          <motion.button
            onClick={() => setActiveMicroApp('chats')}
            className="aspect-square bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all flex flex-col items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-3 shadow-sm">
              <MessageCircle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-text-main mb-1">Chats</h3>
            <p className="text-xs text-text-muted text-center">E2E encrypted messages</p>
          </motion.button>

          {/* Moments Micro App */}
          <motion.button
            onClick={() => setActiveMicroApp('moments')}
            className="aspect-square bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all flex flex-col items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-3 shadow-sm">
              <Images className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-text-main mb-1">Moments</h3>
            <p className="text-xs text-text-muted text-center">Shared memories</p>
          </motion.button>

          {/* Wish Micro App */}
          <motion.button
            onClick={() => setActiveMicroApp('wish')}
            className="aspect-square bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all flex flex-col items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-3 shadow-sm">
              <ShoppingBag className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-text-main mb-1">Wish</h3>
            <p className="text-xs text-text-muted text-center">Gift ideas & shopping</p>
          </motion.button>

          {/* Third Wheel Micro App */}
          <motion.button
            onClick={() => setActiveMicroApp('thirdwheel')}
            className="aspect-square bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all flex flex-col items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-3 shadow-sm">
              <Users className="w-7 h-7 text-slate-500" />
            </div>
            <h3 className="text-text-main mb-1">Third Wheel</h3>
            <p className="text-xs text-text-muted text-center">Neutral mediator</p>
          </motion.button>

          {/* Counselling Micro App */}
          <motion.button
            onClick={() => setActiveMicroApp('counselling')}
            className="aspect-square bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all flex flex-col items-center justify-center col-span-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-3 shadow-sm">
              <Heart className="w-7 h-7 text-red-500" />
            </div>
            <h3 className="text-text-main mb-1">Couple Counselling</h3>
            <p className="text-xs text-text-muted text-center">Professional support for your relationship</p>
          </motion.button>
        </div>
      </div>

      {/* Take a Break Dialog */}
      {showBreakDialog && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <motion.div
            className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h3 className="text-text-main mb-3">Take a Break?</h3>
            <p className="text-sm text-text-muted mb-6 leading-relaxed">
              Taking a break will pause your shared space. You can resume anytime when you're both ready.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowBreakDialog(false)}
                className="flex-1 py-3 bg-slate-100 text-text-muted rounded-2xl hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle break logic
                  alert('Break initiated. Your shared space is now paused.');
                  setShowBreakDialog(false);
                }}
                className="flex-1 py-3 bg-primary text-white rounded-2xl hover:shadow-lg transition-shadow"
              >
                Take Break
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// Chats Micro App
function ChatsApp({ onBack }: { onBack: () => void }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hey! How was your day? 😊', sender: 'partner', time: '2:30 PM' },
    { id: 2, text: 'It was great! Just finished that book you recommended', sender: 'me', time: '2:32 PM' },
    { id: 3, text: "That's awesome! Did you like it?", sender: 'partner', time: '2:33 PM' },
    { id: 4, text: 'Loved it! Want to discuss over coffee this weekend?', sender: 'me', time: '2:35 PM' },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { id: messages.length + 1, text: message, sender: 'me', time: 'Now' }]);
      setMessage('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-slate-200 flex items-center gap-3">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-text-main" />
        </button>
        <div className="flex-1">
          <h2 className="mb-0 text-lg font-bold text-text-main">Chats</h2>
          <p className="text-xs text-text-muted">🔒 End-to-end encrypted</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 space-y-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={`max-w-[70%] ${msg.sender === 'me' ? 'bg-primary text-white' : 'bg-white text-text-main border border-slate-200'} rounded-2xl px-4 py-3 shadow-sm`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-white/70' : 'text-text-light'}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="px-6 pb-24 pt-4 bg-white border-t border-slate-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all border border-slate-200"
          />
          <button
            onClick={handleSend}
            className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white hover:shadow-lg transition-shadow"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Moments Micro App (like Google Photos)
function MomentsApp({ onBack }: { onBack: () => void }) {
  const mockMoments = [
    'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-slate-200 flex items-center gap-3">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-text-main" />
        </button>
        <h2 className="flex-1 text-lg font-bold text-text-main">Moments</h2>
        <button className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
          <ImageIcon className="w-5 h-5 text-text-main" />
        </button>
      </div>

      {/* Moments Grid */}
      <div className="flex-1 overflow-y-auto p-2 pb-24">
        <div className="grid grid-cols-3 gap-1">
          {mockMoments.map((moment, i) => (
            <motion.div
              key={i}
              className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <ImageWithFallback
                src={moment}
                alt={`Moment ${i + 1}`}
                className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Wish Micro App (Shopping with AI)
function WishApp({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Mock recommendations - in real app, this would call an AI agent
      setRecommendations([
        { id: 1, title: 'Romantic Dinner Set', price: '$89', image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
        { id: 2, title: 'Couple Photo Frame', price: '$29', image: 'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
        { id: 3, title: 'Wine Glasses Set', price: '$49', image: 'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
      ]);
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-text-main" />
          </button>
          <h2 className="flex-1 text-lg font-bold text-text-main">Wish</h2>
        </div>
        <p className="text-sm text-text-muted">Search for gift ideas in natural language</p>
      </div>

      {/* Search */}
      <div className="px-6 py-4 bg-white border-b border-slate-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="E.g., romantic dinner items, anniversary gifts..."
            className="flex-1 px-4 py-3 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-primary border border-slate-200"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-primary text-white rounded-2xl hover:shadow-lg transition-shadow"
          >
            Search
          </button>
        </div>
      </div>

      {/* Recommendations */}
      <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 space-y-4">
        {recommendations.length > 0 ? (
          recommendations.map((item, i) => (
            <motion.div
              key={item.id}
              className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm border border-slate-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-20 h-20 bg-slate-100 rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h4 className="text-text-main mb-1 font-medium">{item.title}</h4>
                <p className="text-primary mb-2 font-bold">{item.price}</p>
                <button className="text-xs text-primary hover:underline">View Details →</button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-primary" />
            </div>
            <p className="text-text-muted text-center">Search for what you're looking for...</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Third Wheel Micro App
function ThirdWheelApp({ onBack }: { onBack: () => void }) {
  const [selectedFriend, setSelectedFriend] = useState<any>(null);

  const mockFriends = [
    { id: 1, name: 'Priya', mutual: 'Mutual friend', image: 'https://images.unsplash.com/photo-1690843858493-b6b9d6393dcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
    { id: 2, name: 'Rohan', mutual: 'Your friend', image: 'https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400' },
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-text-main" />
          </button>
          <h2 className="flex-1 text-lg font-bold text-text-main">Third Wheel</h2>
        </div>
        <p className="text-sm text-text-muted">Add a neutral friend to help resolve conflicts</p>
      </div>

      {/* Friends List */}
      <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 space-y-3">
        {mockFriends.map((friend, i) => (
          <motion.div
            key={friend.id}
            className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="w-14 h-14 rounded-full overflow-hidden">
              <ImageWithFallback
                src={friend.image}
                alt={friend.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h4 className="text-text-main font-medium">{friend.name}</h4>
              <p className="text-xs text-text-muted">{friend.mutual}</p>
            </div>
            <button
              onClick={() => setSelectedFriend(selectedFriend?.id === friend.id ? null : friend)}
              className={`px-4 py-2 text-sm rounded-full transition-all ${selectedFriend?.id === friend.id
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-primary text-white hover:shadow-lg'
                }`}
            >
              {selectedFriend?.id === friend.id ? 'Selected' : 'Add'}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Counselling Micro App
function CounsellingApp({ onBack }: { onBack: () => void }) {
  const counsellors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Relationship Therapy', rating: 4.9, sessions: 200 },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Couple Counselling', rating: 4.8, sessions: 150 },
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-text-main" />
          </button>
          <h2 className="flex-1 text-lg font-bold text-text-main">Couple Counselling</h2>
        </div>
        <p className="text-sm text-text-muted">Professional support for your relationship</p>
      </div>

      {/* Counsellors */}
      <div className="flex-1 overflow-y-auto px-6 py-4 pb-24 space-y-4">
        {counsellors.map((counsellor, i) => (
          <motion.div
            key={counsellor.id}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-red-500" />
              </div>
              <div className="flex-1">
                <h4 className="text-text-main mb-1 font-medium">{counsellor.name}</h4>
                <p className="text-sm text-text-muted mb-2">{counsellor.specialty}</p>
                <div className="flex items-center gap-3 text-xs text-text-light">
                  <span>⭐ {counsellor.rating}</span>
                  <span>•</span>
                  <span>{counsellor.sessions}+ sessions</span>
                </div>
              </div>
            </div>
            <button className="w-full py-3 bg-primary text-white rounded-2xl hover:shadow-lg transition-shadow">
              Book Session
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}