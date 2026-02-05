import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '@/assets/hero-flashcards.jpg';

interface HeroProps {
  onStart: () => void;
}

const SplitText: React.FC<{ text: string; highlight?: string }> = ({ text, highlight }) => {
  const words = text.split(' ');
  
  return (
    <>
      {words.map((word, wordIndex) => {
        const isHighlighted = highlight && word.toLowerCase().includes(highlight.toLowerCase());
        const characters = word.split('');
        
        return (
          <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.3em]">
            {characters.map((char, charIndex) => (
              <motion.span
                key={charIndex}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  damping: 15,
                  stiffness: 100,
                  duration: 0.5,
                  delay: (wordIndex * 5 + charIndex) * 0.03
                }}
                className={`inline-block ${isHighlighted ? 'text-yellow-500 underline decoration-4 underline-offset-8' : 'text-gray-900'}`}
              >
                {char}
              </motion.span>
            ))}
          </span>
        );
      })}
    </>
  );
};

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative w-full overflow-hidden bg-off-white pt-4 pb-12 md:pt-6 md:pb-14 lg:pt-8 lg:pb-16 border-b border-gray-100">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="flex flex-wrap gap-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
              AI-Powered Revision
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] min-h-[1.2em]">
            <SplitText text="Turn your textbooks into Flashcards in seconds." highlight="Flashcards" />
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed"
          >
            FlashLearn uses advanced AI to condense complex academic topics into beautiful, animated study cards. Perfect for students from 5th to 10th standard.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button 
              onClick={onStart}
              className="px-12 py-6 bg-gray-900 text-white rounded-2xl font-bold text-xl hover:bg-yellow-500 hover:text-gray-900 transition-all shadow-2xl shadow-gray-200 flex items-center justify-center min-w-[280px]"
            >
              Try FlashLearn Now
            </button>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-yellow-200/40 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-yellow-100/40 rounded-full blur-3xl"></div>
            
            <div className="relative bg-white p-8 rounded-[40px] shadow-2xl shadow-gray-100 border border-gray-100 transform lg:rotate-2">
              <div className="space-y-6">
                <div className="w-full h-64 bg-yellow-50 rounded-3xl overflow-hidden flex items-center justify-center">
                  <img
                    src={heroImage}
                    className="w-full h-full object-cover"
                    alt="Educational Graphic"
                  />
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-1/3 bg-yellow-200 rounded-full"></div>
                  <div className="h-8 w-3/4 bg-gray-900 rounded-full"></div>
                  <div className="h-4 w-full bg-gray-100 rounded-full"></div>
                  <div className="h-4 w-full bg-gray-100 rounded-full"></div>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                    <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                  </div>
                  <div className="px-6 py-2 bg-yellow-400 rounded-full font-bold text-sm">Flip Card</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
