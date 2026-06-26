import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Bell, MessageSquare, Mic, Stethoscope, Syringe, 
  ChevronRight, Apple, Heart, Activity, ShieldCheck 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import BottomNav from '../components/BottomNav';

export default function Home() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('Daily Life');
  const [greeting, setGreeting] = useState('');

  // Calculate dynamic greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting(t('goodMorning'));
    } else if (hour < 17) {
      setGreeting(t('goodAfternoon'));
    } else {
      setGreeting(t('goodEvening'));
    }
  }, [language, t]);

  // Handle navigating to chat with a pre-populated message
  const startChatWithPrompt = (promptText) => {
    navigate('/chat', { state: { initialQuery: promptText } });
  };

  // Filter educational cards based on active tab
  const getTopicCards = () => {
    const cards = [
      {
        id: 'bp',
        category: 'Health',
        title: t('bpTitle'),
        desc: t('bpDesc'),
        query: t('bpQuery')
      },
      {
        id: 'vaccine',
        category: 'Vaccines',
        title: t('vaccineTitle'),
        desc: t('vaccineDesc'),
        query: t('vaccineQuery')
      },
      {
        id: 'dengue',
        category: 'Health',
        title: t('dengueTitle'),
        desc: t('dengueDesc'),
        query: t('dengueQuery')
      },
      {
        id: 'malaria',
        category: 'Health',
        title: t('malariaTitle'),
        desc: t('malariaDesc'),
        query: t('malariaQuery')
      }
    ];

    // For Daily Life and Nutrition, we will show relevant fallback educational content
    const categoryMapping = {
      'Daily Life': ['bp', 'vaccine'],
      'Nutrition': ['bp', 'malaria'],
      'Health': ['bp', 'dengue', 'malaria'],
      'Vaccines': ['vaccine']
    };

    const visibleIds = categoryMapping[activeTab] || ['bp', 'vaccine', 'dengue', 'malaria'];
    return cards.filter(card => visibleIds.includes(card.id));
  };

  return (
    <div className="min-h-screen pb-28 px-4 pt-6 max-w-lg mx-auto relative flex flex-col justify-start">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-brand-purple shadow-inner">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-brand-muted font-semibold tracking-wide uppercase">{t('hiUser')}</p>
            <div className="flex items-center bg-white/40 border border-white/60 p-0.5 rounded-full text-[10px] shadow-sm mt-0.5">
              {['en', 'hi', 'mr'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                    language === lang ? 'bg-brand-purple text-white' : 'text-brand-muted'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिं' : 'मर'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/chat', { state: { triggerAlert: true } })}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-purple hover:bg-white/40 transition-colors relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-brand-pink animate-ping"></span>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-brand-pink"></span>
        </button>
      </div>

      {/* Greetings Heading */}
      <div className="mb-6 fade-in">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark leading-tight select-none">
          {greeting}
        </h2>
      </div>

      {/* Main Feature Cards Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8 fade-in">
        
        {/* Card 1: Talk to ArogyaBot */}
        <div className="glass-panel glass-panel-interactive p-4 flex flex-col justify-between h-40">
          <div className="w-10 h-10 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[15px] text-brand-dark">{t('talkBotTitle')}</h3>
            <p className="text-xs text-brand-muted mt-0.5">{t('talkBotDesc')}</p>
          </div>
          <button 
            onClick={() => navigate('/chat')}
            className="w-full py-1.5 rounded-full bg-brand-purple text-white text-xs font-semibold purple-glow purple-glow-hover transition-all flex items-center justify-center gap-1"
          >
            {t('talkBotBtn')} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 2: Voice Input */}
        <div className="glass-panel glass-panel-interactive p-4 flex flex-col justify-between h-40">
          <div className="w-10 h-10 rounded-full bg-brand-pink/20 flex items-center justify-center text-brand-pink">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[15px] text-brand-dark">{t('voiceInputTitle')}</h3>
            <p className="text-xs text-brand-muted mt-0.5">{t('voiceInputDesc')}</p>
          </div>
          <button 
            onClick={() => navigate('/voice')}
            className="w-full py-1.5 rounded-full bg-white text-brand-purple border border-brand-purple/30 text-xs font-semibold hover:bg-brand-purple/5 transition-all flex items-center justify-center gap-1"
          >
            {t('voiceInputBtn')} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Check Symptoms */}
        <div className="glass-panel glass-panel-interactive p-4 flex flex-col justify-between h-40">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[15px] text-brand-dark">{t('checkSymptomsTitle')}</h3>
            <p className="text-xs text-brand-muted mt-0.5">{t('checkSymptomsDesc')}</p>
          </div>
          <button 
            onClick={() => startChatWithPrompt(
              language === 'hi' 
                ? 'मुझे बुखार और गले में खराश है। कृपया मुझे बताएं कि मुझे क्या करना चाहिए।' 
                : language === 'mr'
                ? 'मला ताप आणि घसा दुखत आहे. मी काय करावे?'
                : 'I have a fever and sore throat. What should I do?'
            )}
            className="w-full py-1.5 rounded-full bg-white text-emerald-600 border border-emerald-200 text-xs font-semibold hover:bg-emerald-50 transition-all flex items-center justify-center gap-1"
          >
            {t('checkSymptomsBtn')} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 4: Vaccination Info */}
        <div className="glass-panel glass-panel-interactive p-4 flex flex-col justify-between h-40">
          <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
            <Syringe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[15px] text-brand-dark">{t('vaccineInfoTitle')}</h3>
            <p className="text-xs text-brand-muted mt-0.5">{t('vaccineInfoDesc')}</p>
          </div>
          <button 
            onClick={() => startChatWithPrompt(t('vaccineQuery'))}
            className="w-full py-1.5 rounded-full bg-white text-sky-600 border border-sky-200 text-xs font-semibold hover:bg-sky-50 transition-all flex items-center justify-center gap-1"
          >
            {t('vaccineInfoBtn')} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Topic Section Header */}
      <div className="mb-4 fade-in">
        <h3 className="text-base font-bold text-brand-dark flex items-center gap-2">
          <Activity className="w-4.5 h-4.5 text-brand-purple" />
          {t('topicsHeader')}
        </h3>
      </div>

      {/* Horizontal Pill Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none fade-in">
        {[
          { name: 'Daily Life', icon: <Heart className="w-3.5 h-3.5" /> },
          { name: 'Nutrition', icon: <Apple className="w-3.5 h-3.5" /> },
          { name: 'Health', icon: <Activity className="w-3.5 h-3.5" /> },
          { name: 'Vaccines', icon: <ShieldCheck className="w-3.5 h-3.5" /> }
        ].map((tab) => {
          const isSelected = activeTab === tab.name;
          const translatedName = t(`topic${tab.name.replace(' ', '')}`);
          
          return (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                isSelected
                  ? 'bg-brand-purple text-white shadow-md transform scale-105'
                  : 'bg-white border border-white/65 text-brand-muted hover:bg-white/80'
              }`}
            >
              {tab.icon}
              {translatedName}
            </button>
          );
        })}
      </div>

      {/* Grid of Topic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 fade-in">
        {getTopicCards().map((card) => (
          <div key={card.id} className="glass-panel p-5 flex flex-col justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold text-brand-purple bg-brand-purple/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                {activeTab}
              </span>
              <h4 className="font-bold text-base text-brand-dark mt-2">{card.title}</h4>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">{card.desc}</p>
            </div>
            <button
              onClick={() => startChatWithPrompt(card.query)}
              className="self-start px-4 py-1.5 rounded-full bg-brand-purple text-white text-xs font-semibold purple-glow hover:bg-brand-purple/90 transition-all flex items-center gap-1 mt-1"
            >
              {t('discoverBtn')} <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Sticky Bottom Navigation */}
      <BottomNav />

    </div>
  );
}
