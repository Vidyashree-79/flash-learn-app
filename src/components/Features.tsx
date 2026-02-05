import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      title: "Simple Explanations",
      desc: "We break down complex jargon into concepts a 5th grader can understand easily.",
      icon: "✨"
    },
    {
      title: "Tips & Tricks",
      desc: "Memory aids, mnemonics, and clever shortcuts to ensure you never forget.",
      icon: "🧠"
    },
    {
      title: "Real-life Context",
      desc: "See how abstract theories apply to the world around you with concrete examples.",
      icon: "🌍"
    },
    {
      title: "Visual Learning",
      desc: "AI-generated illustrations that help your brain store information visually.",
      icon: "🎨"
    }
  ];

  return (
    <section className="bg-warm-yellow py-12 md:py-16">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">Everything you need to master any subject.</h2>
          <p className="text-xl text-gray-600">Designed specifically for students who want to save time and learn more effectively.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-6">{f.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
