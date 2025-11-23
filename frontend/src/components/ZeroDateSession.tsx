
import { ArrowLeft, Clock, MessageCircle, ChevronDown, Send, AlertCircle, Flag, Image, FileText } from 'lucide-react';
import { useState } from 'react';
import { icebreakers } from '../lib/mockData';

interface ZeroDateSessionProps {
  profile: any;
  onPayment: () => void;
  onEnd: () => void;
  onBack: () => void;
}

const mockConversation = [
  {
    role: 'user',
    content: "What's your favorite book and why?",
  },
  {
    role: 'ai',
    content: "Based on Maya's Space, her favorite book is 'The Midnight Library' by Matt Haig. She wrote about it being 'a beautiful exploration of parallel lives and second chances.' She particularly loved how it made her reflect on the choices we make.",
    sources: [
      { type: 'journal', title: 'Books that changed me', date: '2 days ago' },
      { type: 'photo', title: 'Current read', date: '1 week ago' },
    ],
  },
  {
    role: 'user',
    content: 'What does a perfect Sunday look like for her?',
  },
  {
    role: 'ai',
    content: "From her journal entries, Maya's ideal Sunday involves sleeping in, a slow morning with fresh coffee, reading by the window, and maybe meeting friends for brunch. She's mentioned that Sunday evenings are for journaling and preparing for the week ahead.",
    sources: [
      { type: 'journal', title: 'Sunday rituals', date: '5 days ago' },
    ],
  },
];

export function ZeroDateSession({ profile, onPayment, onEnd, onBack }: ZeroDateSessionProps) {
  const [messages, setMessages] = useState(mockConversation);
  const [input, setInput] = useState('');
  const [questionsUsed, setQuestionsUsed] = useState(2);
  const [showSources, setShowSources] = useState(false);
  const [showIcebreakers, setShowIcebreakers] = useState(false);
  const [timeLeft] = useState('6d 23h');

  const handleSend = () => {
    if (!input.trim()) return;

    if (questionsUsed >= 5) {
      onPayment();
      return;
    }

    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setQuestionsUsed(prev => prev + 1);

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'ai',
        content: "This is a simulated AI response based on the person's Space content...",
        sources: [
          { type: 'journal', title: 'Sample entry', date: '3 days ago' },
        ],
      }]);
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col bg-[#FAF8F5]">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-[#EDE7E0]">
        <button onClick={onBack} className="mb-4 p-2 -ml-2 hover:bg-[#F5E6DC] rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-[#6B5B51]" />
        </button>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#6B5B51]">Zero Date with {profile.name}</h2>
        </div>

        {/* Status Pills */}
        <div className="flex gap-2 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#F5E6DC] rounded-full">
            <Clock className="w-4 h-4 text-[#D4A5A5]" />
            <span className="text-sm text-[#6B5B51]">{timeLeft}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-[#E8F0EE] rounded-full">
            <MessageCircle className="w-4 h-4 text-[#8BA8A0]" />
            <span className="text-sm text-[#6B5B51]">{questionsUsed}/5 free</span>
          </div>
          <button
            onClick={() => setShowSources(!showSources)}
            className="flex items-center gap-2 px-3 py-2 bg-[#FAF8F5] rounded-full hover:bg-[#F5E6DC] transition-colors"
          >
            <span className="text-sm text-[#6B5B51]">Topics: All</span>
            <ChevronDown className="w-4 h-4 text-[#9B8B81]" />
          </button>
        </div>
      </div>

      {/* Safety Banner */}
      <div className="px-6 py-3 bg-[#F5E6DC] border-b border-[#EDE7E0]">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#8B7B71]" />
          <p className="text-sm text-[#8B7B71]">Private journals hidden in this scope</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i}>
            {msg.role === 'user' ? (
              <div className="flex justify-end">
                <div className="max-w-[80%] px-4 py-3 bg-[#D4A5A5] text-white rounded-3xl rounded-tr-md">
                  {msg.content}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#8BA8A0] to-[#7A9890] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">AI</span>
                  </div>
                  <div className="flex-1 max-w-[80%] px-4 py-3 bg-white rounded-3xl rounded-tl-md shadow-sm">
                    <p className="text-[#6B5B51] text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="ml-11 flex gap-2">
                    {msg.sources.map((source, j) => (
                      <button
                        key={j}
                        className="flex items-center gap-2 px-3 py-2 bg-[#FAF8F5] rounded-2xl hover:bg-[#F5E6DC] transition-colors"
                      >
                        {source.type === 'journal' ? (
                          <FileText className="w-4 h-4 text-[#9B8B81]" />
                        ) : (
                          <Image className="w-4 h-4 text-[#9B8B81]" />
                        )}
                        <span className="text-xs text-[#6B5B51]">{source.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Icebreakers */}
      {showIcebreakers && (
        <div className="px-6 py-3 border-t border-[#EDE7E0] bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#9B8B81]">Try asking...</span>
            <button
              onClick={() => setShowIcebreakers(false)}
              className="text-sm text-[#D4A5A5]"
            >
              Hide
            </button>
          </div>
          <div className="space-y-2">
            {icebreakers.slice(0, 2).map((q, i) => (
              <button
                key={i}
                onClick={() => {
                  setInput(q);
                  setShowIcebreakers(false);
                }}
                className="w-full text-left px-4 py-2 bg-[#FAF8F5] rounded-2xl hover:bg-[#F5E6DC] transition-colors text-sm text-[#6B5B51]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-6 py-4 bg-white border-t border-[#EDE7E0]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowIcebreakers(!showIcebreakers)}
            className="p-3 bg-[#F5E6DC] rounded-full hover:bg-[#E8D5C4] transition-colors"
          >
            💡
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask something..."
            className="flex-1 px-4 py-3 bg-[#FAF8F5] rounded-full border-none outline-none text-[#6B5B51] placeholder-[#B5A59B]"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-[#D4A5A5] rounded-full hover:bg-[#C99595] transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <button className="flex items-center gap-2 text-sm text-[#9B8B81] hover:text-[#6B5B51]">
            <Flag className="w-4 h-4" />
            Report
          </button>
          <button
            onClick={onEnd}
            className="text-sm text-[#D4A5A5] hover:text-[#C99595]"
          >
            End session
          </button>
        </div>
      </div>
    </div>
  );
}