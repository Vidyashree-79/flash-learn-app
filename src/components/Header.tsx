import React from 'react';
import { ViewType } from '../FlashLearnApp';

interface HeaderProps {
  onNavigate: (view: ViewType) => void;
  currentView: ViewType;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const scrollToSection = (id: string) => {
    if (currentView !== 'home') {
      onNavigate('home');
      // Wait for re-render before scrolling
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 h-20 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-200">
            <span className="text-white font-bold text-xl">F</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-gray-900">FlashLearn</span>
        </button>
        
        <nav className="flex items-center gap-10">
          <button 
            onClick={() => scrollToSection('features')} 
            className="text-sm font-semibold text-gray-600 hover:text-yellow-600 transition-colors"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')} 
            className="text-sm font-semibold text-gray-600 hover:text-yellow-600 transition-colors"
          >
            How It Works
          </button>
          <button 
            onClick={() => onNavigate('about')} 
            className="text-sm font-semibold text-gray-600 hover:text-yellow-600 transition-colors"
          >
            About Us
          </button>
        </nav>

        <div className="w-10 hidden md:block"></div> {/* Spacer to maintain balance since Get Started is removed */}
      </div>
    </header>
  );
};

export default Header;
