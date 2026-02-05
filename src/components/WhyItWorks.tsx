import React from 'react';

const WhyItWorks: React.FC = () => {
  return (
    <section className="bg-off-white py-12 md:py-16">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[32px] shadow-sm space-y-3 flex flex-col h-full border border-gray-50 min-h-[200px]">
                <span className="text-4xl">🚀</span>
                <h4 className="font-bold text-lg text-gray-900">Active Recall</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Testing your memory is 3x more effective than passive reading.</p>
              </div>
              <div className="bg-white p-8 rounded-[32px] shadow-sm space-y-3 flex flex-col h-full border border-gray-50 min-h-[200px]">
                <span className="text-4xl">⏲️</span>
                <h4 className="font-bold text-lg text-gray-900">Spaced Repetition</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Flashcards help you focus on what you actually don't know.</p>
              </div>
              <div className="bg-white p-8 rounded-[32px] shadow-sm space-y-3 flex flex-col h-full border border-gray-50 min-h-[200px]">
                <span className="text-4xl">🖼️</span>
                <h4 className="font-bold text-lg text-gray-900">Dual Coding</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Combining text and images creates multiple paths to the same info.</p>
              </div>
              <div className="bg-white p-8 rounded-[32px] shadow-sm space-y-3 flex flex-col h-full border border-gray-50 min-h-[200px]">
                <span className="text-4xl">✨</span>
                <h4 className="font-bold text-lg text-gray-900">Chunking</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Large topics become bite-sized, digestible pieces of knowledge.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">The psychology of why it works.</h2>
            <div className="space-y-6">
              <p className="text-xl text-gray-600 leading-relaxed">
                Most students struggle because they spend hours highlightening textbooks. Cognitive science shows that <span className="text-gray-900 font-bold">Active Recall</span> and <span className="text-gray-900 font-bold">Spaced Repetition</span> are the secrets to 100% retention.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed">
                FlashLearn automates the creation of these scientifically-proven study materials, so you spend more time learning and less time preparing.
              </p>
              <ul className="space-y-4 pt-4">
                {["Retain up to 90% more info", "Slash study time by half", "Build deep conceptual understanding"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-lg font-bold text-gray-900">
                    <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyItWorks;
