import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Reusable Header component with language selector.
 * 
 * @param {string} title - The header title
 * @param {boolean} showBack - Whether to show the back arrow
 * @param {boolean} showMenu - Whether to show the hamburger menu
 */
export default function Header({ title, showBack = true, showMenu = true }) {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  return (
    <header className="glass-panel px-4 py-3 flex items-center justify-between w-full mb-4 z-20 sticky top-4 backdrop-blur-md">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button 
            onClick={() => navigate('/')}
            className="p-2 rounded-full hover:bg-white/30 transition-all text-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/40"
            aria-label="Go back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-purple to-brand-pink flex items-center justify-center text-white font-bold text-base select-none shadow-sm">
            ✦
          </div>
        )}
        <h1 className="text-lg md:text-xl font-bold text-brand-dark tracking-wide">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Multilingual Selector Toggle */}
        <div className="flex items-center bg-white/40 border border-white/60 p-0.5 rounded-full text-xs shadow-inner">
          {[
            { code: 'en', label: 'EN' },
            { code: 'hi', label: 'हिं' },
            { code: 'mr', label: 'मर' }
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`px-3 py-1 rounded-full font-semibold transition-all duration-300 ${
                language === lang.code
                  ? 'bg-brand-purple text-white shadow-md transform scale-105'
                  : 'text-brand-muted hover:text-brand-purple hover:bg-white/20'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {showMenu && (
          <button 
            className="p-2 rounded-full hover:bg-white/30 transition-all text-brand-purple focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
      </div>
    </header>
  );
}
