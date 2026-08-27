import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Utensils, 
  BookOpen, 
  HeartHandshake, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { api } from '../services/api';

export default function YogaSageChatView() {
  const [inputMessage, setInputMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Sattvic Diet');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hari Om! I am YogaSage, your AI Ayurvedic & Mindful Life Guide. How can I support your yogic journey today?',
      category: 'General',
      recommendedAsanas: ['Adho Mukha Svanasana', 'Virabhadrasana II'],
      wellnessTips: [
        'Maintain a balanced Sattvic plant-based diet for optimal mental clarity.',
        'Honor your body during practice and breathe smoothly through your nose.'
      ]
    }
  ]);

  const categories = ['Sattvic Diet', 'Asana Technique', 'Mindful Living', 'Stress Relief'];

  const quickPrompts = [
    'What are the best Sattvic breakfast foods for energy?',
    'How do I relieve lower back tension with Asanas?',
    'What is the difference between Vinyasa and Yin Yoga?',
    'How can I improve my posture while working at a desk?'
  ];

  const handleSend = async (customMsg = null) => {
    const textToSend = customMsg || inputMessage;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!customMsg) setInputMessage('');
    setLoading(true);

    try {
      const res = await api.sendAiChat({
        userMessage: textToSend,
        category: selectedCategory
      });
      const botMsg = {
        sender: 'bot',
        text: res.reply,
        category: res.category,
        recommendedAsanas: res.recommendedAsanas,
        wellnessTips: res.wellnessTips
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          <Bot className="w-3.5 h-3.5" />
          <span>Ayurvedic & Mindful AI Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          YogaSage AI Wellness Assistant
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Ask questions about Sattvic nutrition, posture alignment, Ayurvedic dosha balance, and mindfulness practices.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (1 Col): Category & Quick Prompts */}
        <div className="space-y-6">
          
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-serif font-bold text-base text-slate-900">Inquiry Focus</h3>
            
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    selectedCategory === cat
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                      : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-serif font-bold text-base text-slate-900">Suggested Questions</h3>
            
            <div className="space-y-2">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-3 rounded-xl bg-sand-50 hover:bg-sand-100 border border-sand-200 text-xs font-medium text-slate-800 transition-all flex items-center justify-between group"
                >
                  <span className="line-clamp-2">{prompt}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (2 Cols): Interactive Chat Window */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="glass-card rounded-3xl overflow-hidden border border-sand-200 flex flex-col h-[580px] shadow-xl">
            
            {/* Chat Header */}
            <div className="p-4 bg-sand-100/90 border-b border-sand-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">YogaSage AI Counselor</div>
                <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active • Sattvic & Ayurvedic Wisdom Engine
                </div>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-9 h-9 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[82%] space-y-3 ${
                    msg.sender === 'user'
                      ? 'bg-sage-700 text-white p-4 rounded-3xl rounded-tr-xs shadow-md'
                      : 'bg-white border border-sand-200 p-5 rounded-3xl rounded-tl-xs shadow-xs text-slate-800'
                  }`}>
                    <p className="text-xs leading-relaxed font-medium">{msg.text}</p>

                    {/* Bot Recommended Asanas */}
                    {msg.recommendedAsanas && msg.recommendedAsanas.length > 0 && (
                      <div className="pt-2 border-t border-sand-200/60 space-y-1.5">
                        <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                          Recommended Asanas:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.recommendedAsanas.map((asana, aIdx) => (
                            <span key={aIdx} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-[11px] font-semibold">
                              🧘‍♀️ {asana}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bot Wellness Tips */}
                    {msg.wellnessTips && msg.wellnessTips.length > 0 && (
                      <div className="pt-2 space-y-1">
                        {msg.wellnessTips.map((tip, tIdx) => (
                          <div key={tIdx} className="flex items-start gap-2 text-[11px] text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-9 h-9 rounded-2xl bg-sand-200 text-slate-800 flex items-center justify-center shrink-0 font-bold text-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold italic">
                  <Bot className="w-4 h-4 animate-spin text-emerald-600" />
                  <span>YogaSage is contemplating Ayurvedic wisdom...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-sand-50 border-t border-sand-200 flex items-center gap-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask YogaSage about diet, poses, or mindfulness..."
                className="flex-1 px-4 py-3 rounded-2xl bg-white border border-sand-300 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading || !inputMessage.trim()}
                className="p-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-md disabled:opacity-40 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
