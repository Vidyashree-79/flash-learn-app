import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FlashcardGenerator from './components/FlashcardGenerator';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import WhyItWorks from './components/WhyItWorks';
import Footer from './components/Footer';
import StaticPage from './components/StaticPage';

export type ViewType = 'home' | 'generator' | 'about' | 'privacy' | 'terms' | 'cookies';

const FlashLearnApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.hash === '') setCurrentView('home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-off-white">
      <Header onNavigate={handleNavigate} currentView={currentView} />
      
      <main className="flex-grow">
        {currentView === 'home' ? (
          <>
            <Hero onStart={() => handleNavigate('generator')} />
            <section id="features">
              <Features />
            </section>
            <section id="how-it-works">
              <HowItWorks />
            </section>
            <section id="psychology">
              <WhyItWorks />
            </section>
          </>
        ) : currentView === 'generator' ? (
          <div className="pt-8">
            <FlashcardGenerator onBack={() => handleNavigate('home')} />
          </div>
        ) : (
          <StaticPage type={currentView} onBack={() => handleNavigate('home')} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default FlashLearnApp;
