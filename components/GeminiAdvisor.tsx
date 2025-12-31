'use client';

import React, { useState } from 'react';
import { Bot, Sparkles, Send } from 'lucide-react';
// ✅ IMPORT PATH UPDATED
import { getGeminiResponse } from '@/lib/geminiService';

const GeminiAdvisor: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    try {
      // ✅ USING THE CORRECT FUNCTION FROM LIB
      const advice = await getGeminiResponse(`Analyze this user profile and suggest the best insurance strategy for Tilak Life Insurance: ${input}`);
      setResponse(advice);
    } catch (error) {
      setResponse("Maaf kijiye, abhi hum sampark nahi kar paa rahe hain. Kripya baad mein koshish karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200">
          <div className="grid md:grid-cols-2">
            
            {/* Left Side: Information */}
            <div className="p-10 md:p-16 bg-[#0A1128] text-white">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 rounded-2xl text-[#0A1128]">
                  <Bot size={24} />
                </div>
                <span className="font-bold tracking-widest text-sm uppercase text-amber-400">AI Concierge</span>
              </div>
              
              <h2 className="text-4xl font-serif font-bold mb-6">Discover Your Personalized Elite Plan</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Apne financial goals aur family ke baare mein batayein. Hamara AI aapke liye ek behtareen protection strategy taiyar karega.
              </p>
              
              <div className="space-y-4">
                {[
                  "Legacy Planning Advice",
                  "Tax Efficiency Insights",
                  "Wealth Growth Strategies"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-300">
                    <div className="h-1.5 w-1.5 rounded-full bg-amber-400"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Chat Form */}
            <div className="p-10 md:p-16 flex flex-col justify-center bg-white">
              <form onSubmit={handleSubmit} className="mb-8">
                <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                  Your Profile / Aspirations
                </label>
                <div className="relative">
                  <textarea 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g., I'm a 35-year-old entrepreneur with 2 children..."
                    className="w-full h-40 p-6 bg-slate-50 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none text-slate-700 shadow-inner"
                  />
                  <button 
                    disabled={loading}
                    type="submit"
                    className="absolute bottom-4 right-4 h-12 w-12 bg-gradient-to-br from-amber-300 to-amber-600 rounded-xl flex items-center justify-center text-[#0A1128] shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {loading ? (
                      <div className="h-5 w-5 border-2 border-[#0A1128] border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <Send size={20} />
                    )}
                  </button>
                </div>
              </form>

              {/* AI Response Display */}
              {response && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={16} className="text-amber-500" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Tilak Elite AI Suggestion
                    </span>
                  </div>
                  <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100 italic text-slate-800 leading-relaxed whitespace-pre-wrap shadow-sm">
                    {response}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GeminiAdvisor;