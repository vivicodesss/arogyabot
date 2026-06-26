import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Calendar, Plus, MessageSquare, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Reusable Bottom Navigation Bar.
 * Implements: Home | Calendar | + (FAB) | Chat | Settings
 */
export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const [toastMessage, setToastMessage] = useState(null);

  const isActive = (path) => location.pathname === path;

  const showToast = (featureName) => {
    setToastMessage(`${featureName} feature coming soon in SIH 2025! 🏥`);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 glass-panel px-6 py-3 border-l-4 border-brand-purple bg-white/75 text-brand-dark shadow-xl text-sm font-semibold animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Navigation Container */}
      <nav className="glass-panel px-6 py-2 flex items-center justify-between w-full max-w-md mx-auto fixed bottom-4 left-0 right-0 z-30 shadow-lg backdrop-blur-md">
        {/* Home */}
        <button
          onClick={() => navigate('/')}
          className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}
          aria-label={t('home')}
        >
          <Home className="w-6 h-6 transition-transform duration-200 hover:scale-110" />
          <span className="text-[10px] mt-0.5 font-medium">{t('home')}</span>
        </button>

        {/* Calendar (Decorative / Toast) */}
        <button
          onClick={() => showToast('Vaccination Calendar & Appointments')}
          className="nav-link"
          aria-label={t('calendar')}
        >
          <Calendar className="w-6 h-6 transition-transform duration-200 hover:scale-110" />
          <span className="text-[10px] mt-0.5 font-medium">{t('calendar')}</span>
        </button>

        {/* Floating Action Button (FAB) - Plus */}
        <button
          onClick={() => navigate('/voice')}
          className="w-12 h-12 rounded-full bg-brand-purple text-white flex items-center justify-center purple-glow purple-glow-hover transform -translate-y-4 hover:-translate-y-5 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-purple/30"
          aria-label="Quick Voice Input"
        >
          <Plus className="w-6 h-6 animate-pulse" />
        </button>

        {/* Chat */}
        <button
          onClick={() => navigate('/chat')}
          className={`nav-link ${isActive('/chat') ? 'nav-link-active' : ''}`}
          aria-label={t('chat')}
        >
          <MessageSquare className="w-6 h-6 transition-transform duration-200 hover:scale-110" />
          <span className="text-[10px] mt-0.5 font-medium">{t('chat')}</span>
        </button>

        {/* Settings (Decorative / Toast) */}
        <button
          onClick={() => showToast('Settings & Health Profile')}
          className="nav-link"
          aria-label={t('settings')}
        >
          <Settings className="w-6 h-6 transition-transform duration-200 hover:scale-110" />
          <span className="text-[10px] mt-0.5 font-medium">{t('settings')}</span>
        </button>
      </nav>
    </>
  );
}
