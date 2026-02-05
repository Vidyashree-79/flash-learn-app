import React, { useState } from 'react';
import { FlashcardData, GenerationState } from '../types';
import { generateFlashcards } from '../geminiService';
import FlashcardItem from './FlashcardItem';

interface Props {
  onBack: () => void;
}

const FlashcardGenerator: React.FC<Props> = ({ onBack }) => {
  const [topic, setTopic] = useState('');
  const [state, setState] = useState<GenerationState>(GenerationState.IDLE);
  const [cards, setCards] = useState<FlashcardData[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setState(GenerationState.LOADING);
    setError('');
    
    try {
      const result = await generateFlashcards(topic, '10th Grade');
      setCards(result);
      setState(GenerationState.SUCCESS);
      
      setTimeout(() => {
        document.getElementById('flashcards-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError('Something went wrong. Please check your API key and try again.');
      setState(GenerationState.ERROR);
    }
  };

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 pb-32 animate-in fade-in slide-in-from-bottom duration-500">
      <button 
        onClick={onBack}
        className="mb-12 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-yellow-600 transition-colors uppercase tracking-widest"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Home
      </button>

      <div className="max-w-4xl mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">Create your study set.</h2>
        <p className="text-xl text-gray-500 leading-relaxed">Enter any topic - like "Photosynthesis", "World War II", or "The Periodic Table" - and our AI will generate professional flashcards for you.</p>
      </div>

      <form onSubmit={handleGenerate} className="bg-warm-yellow p-8 md:p-12 rounded-[40px] border border-yellow-100 shadow-sm mb-20">
        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Topic or Subject</label>
            <input 
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Gravity and Newton's Laws"
              className="w-full bg-white border-2 border-transparent focus:border-yellow-400 focus:outline-none rounded-2xl px-6 py-5 text-lg font-medium shadow-sm transition-all placeholder:text-gray-400 text-gray-900"
              required
            />
          </div>
          <div>
            <button 
              type="submit"
              disabled={state === GenerationState.LOADING}
              className="w-full bg-gray-900 text-white font-bold text-lg py-5 px-8 rounded-2xl hover:bg-yellow-500 hover:text-gray-900 transition-all disabled:opacity-70 disabled:cursor-wait flex items-center justify-center gap-3"
            >
              {state === GenerationState.LOADING ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : 'Generate Cards'}
            </button>
          </div>
        </div>
      </form>

      {state === GenerationState.ERROR && (
        <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-center mb-10">
          {error}
        </div>
      )}

      {cards.length > 0 && (
        <div id="flashcards-results" className="space-y-12 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="flex justify-between items-center border-b border-gray-100 pb-8">
            <h3 className="text-3xl font-black text-gray-900">Your Study Set: {topic}</h3>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">{cards.length} Cards Generated</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, idx) => (
              <FlashcardItem 
                key={card.id} 
                card={card} 
                index={idx}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashcardGenerator;
