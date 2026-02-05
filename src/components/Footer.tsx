import React from 'react';
import { ViewType } from '../FlashLearnApp';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-12">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-center text-center space-y-12 mb-20">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
              <span className="text-gray-900 font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-black tracking-tight">FlashLearn</span>
          </button>
          
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Empowering the next generation of learners with AI-powered visual study tools. We turn complex academic topics into interactive bite-sized learning experiences.
          </p>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-bold uppercase tracking-widest text-yellow-400">
            <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Us</button>
            <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => onNavigate('cookies')} className="hover:text-white transition-colors">Cookie Settings</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row gap-6 justify-between items-center text-sm font-medium text-gray-500">
          <p>© 2024 FlashLearn EdTech Inc. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest opacity-50">Crafted for Students Worldwide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
