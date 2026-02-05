import React from 'react';
import { ViewType } from '../FlashLearnApp';

interface StaticPageProps {
  type: ViewType;
  onBack: () => void;
}

const StaticPage: React.FC<StaticPageProps> = ({ type, onBack }) => {
  const renderContent = () => {
    switch (type) {
      case 'about':
        return (
          <div className="space-y-16">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-black text-gray-900">About FlashLearn</h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl">
                FlashLearn was born from a simple observation: students spend too much time organizing and not enough time learning. We believe that technology should handle the heavy lifting of structure, leaving the mind free to explore and understand.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                <h3 className="text-2xl font-bold mb-4 text-yellow-600">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To democratize premium education by providing every student with a personal AI tutor that turns static textbooks into interactive, visual experiences.
                </p>
              </div>
              <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                <h3 className="text-2xl font-bold mb-4 text-yellow-600">Our Methodology</h3>
                <p className="text-gray-600 leading-relaxed">
                  We combine Cognitive Psychology with Generative AI to apply the principles of Active Recall and Spaced Repetition automatically.
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-[40px] p-10 md:p-16 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-3xl md:text-4xl font-black">Professional Deployment Guide</h2>
                <div className="grid md:grid-cols-1 gap-8 max-w-4xl">
                  <div className="space-y-6">
                    <p className="text-gray-400 text-lg">To deploy FlashLearn securely so nobody can steal your Gemini API Key, follow these 3 steps:</p>
                    
                    <div className="grid sm:grid-cols-3 gap-6">
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                        <div className="text-yellow-400 font-bold mb-2">Step 1</div>
                        <p className="text-sm text-gray-300">In <b>geminiService.ts</b>, change the variable <code>USE_SECURE_BACKEND</code> to <code>true</code>.</p>
                      </div>
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                        <div className="text-yellow-400 font-bold mb-2">Step 2</div>
                        <p className="text-sm text-gray-300">Upload your code to GitHub and connect it to <b>Vercel</b> or <b>Netlify</b>.</p>
                      </div>
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                        <div className="text-yellow-400 font-bold mb-2">Step 3</div>
                        <p className="text-sm text-gray-300">In your host's dashboard, add an Env Variable <code>API_KEY</code> with your Gemini key.</p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 italic">This setup ensures your API key never leaves the server, protecting your billing and usage limits.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'privacy':
        return (
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl font-black text-gray-900">Privacy Policy</h1>
            <div className="prose prose-lg text-gray-600 space-y-6 leading-relaxed">
              <p>Your privacy is important to us. It is FlashLearn's policy to respect your privacy regarding any information we may collect from you across our website.</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-8">1. Information We Collect</h3>
              <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means.</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-8">2. AI Interactions</h3>
              <p>Topics submitted to our AI generator are processed via secure server-side functions. We do not store your study topics longer than the current session.</p>
            </div>
          </div>
        );
      case 'terms':
        return (
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl font-black text-gray-900">Terms of Service</h1>
            <div className="prose prose-lg text-gray-600 space-y-6 leading-relaxed">
              <p>By accessing the website at FlashLearn, you are agreeing to be bound by these terms of service.</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-8">1. Use License</h3>
              <p>Permission is granted to temporarily download the materials on FlashLearn's website for personal, non-commercial viewing only.</p>
            </div>
          </div>
        );
      case 'cookies':
        return (
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl font-black text-gray-900">Cookie Policy</h1>
            <div className="prose prose-lg text-gray-600 space-y-6 leading-relaxed">
              <p>We use cookies to improve your experience. These are tiny files downloaded to your computer to help the site function correctly.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-off-white min-h-[60vh] py-20 animate-in fade-in duration-500">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
        <button 
          onClick={onBack}
          className="mb-12 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-yellow-600 transition-colors uppercase tracking-widest"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>
        {renderContent()}
      </div>
    </div>
  );
};

export default StaticPage;
