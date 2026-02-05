import React, { useState } from 'react';
import { FlashcardData } from '../types';

interface Props {
  card: FlashcardData;
  index: number;
}

const FlashcardItem: React.FC<Props> = ({ card, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="card-perspective h-[380px] cursor-pointer group w-full max-w-[420px] mx-auto"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`card-inner h-full w-full relative ${isFlipped ? 'card-flipped' : ''}`}>
        {/* Front */}
        <div className="card-face bg-white border-2 border-gray-100 rounded-[32px] p-8 shadow-sm group-hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-50 rounded-bl-[100px] -mr-8 -mt-8 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
          
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Module {index + 1}</span>
              <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
                <span className="text-yellow-400 text-xl font-bold">?</span>
              </div>
            </div>
            
            <h4 className="text-2xl md:text-3xl font-black text-gray-900 leading-[1.2] group-hover:text-yellow-600 transition-colors animate-in fade-in slide-in-from-left duration-700">
              {card.question}
            </h4>
          </div>
          
          <div className="relative z-10 pt-6">
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="animate-bounce mb-1">
                <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <span className="text-[11px] font-black text-gray-900 uppercase tracking-[0.25em] bg-yellow-400 px-4 py-2 rounded-full shadow-lg shadow-yellow-100 group-hover:scale-110 transition-transform animate-pulse">
                Reveal Answer
              </span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="card-face card-back bg-gray-900 border-2 border-gray-800 rounded-[32px] p-8 shadow-2xl overflow-y-auto flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Answer</span>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            </div>
          </div>

          <div className="space-y-6 flex-grow">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-yellow-400 uppercase tracking-[0.2em] opacity-80">Explanation</p>
              <p className="text-white text-lg font-medium leading-relaxed">{card.explanation}</p>
            </div>

            <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-2">
              <p className="text-[10px] font-black text-green-400 uppercase tracking-[0.2em]">💡 Pro-Tip</p>
              <p className="text-gray-300 text-sm italic leading-relaxed">{card.tip}</p>
            </div>

            <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-2">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">🌍 Real World</p>
              <p className="text-gray-300 text-sm leading-relaxed">{card.realLifeExample}</p>
            </div>
          </div>

          <div className="mt-6 text-center">
             <span className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] group-hover:text-gray-400 transition-colors">Tap to go back</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashcardItem;
