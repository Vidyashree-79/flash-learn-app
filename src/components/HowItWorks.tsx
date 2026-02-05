import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Enter Topic",
      desc: "Type in any academic subject or concept from your syllabus."
    },
    {
      num: "02",
      title: "AI Analysis",
      desc: "Our engine analyzes the core concepts and simplifies them."
    },
    {
      num: "03",
      title: "Flashcard Creation",
      desc: "Animated cards are generated with tips, examples, and visuals."
    },
    {
      num: "04",
      title: "Master & Revise",
      desc: "Quickly flip through cards to build long-term memory."
    }
  ];

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-12 text-center lg:text-left">How FlashLearn works.</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-gray-100 z-0"></div>
          
          {steps.map((s, i) => (
            <div key={i} className="relative z-10 space-y-6">
              <div className="w-20 h-20 bg-yellow-400 rounded-[2rem] flex items-center justify-center shadow-lg shadow-yellow-200 border-4 border-white">
                <span className="text-2xl font-black text-gray-900">{s.num}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{s.title}</h3>
              <p className="text-gray-500 leading-relaxed text-lg">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
