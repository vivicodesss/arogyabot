import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, Mic, Sparkles, AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import axios from 'axios';

export default function Chat() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language } = useLanguage();
  
  const [messages, setMessages] = useState([
    { role: 'assistant', content: t('welcomeMessage'), isWelcome: true }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  
  const chatEndRef = useRef(null);
  
  // Resolve API URL (Vite environment variable with local fallback)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Handle auto-scroll to the bottom of the message container
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle incoming parameters from Dashboard deep links or Voice transcriptions
  useEffect(() => {
    // Check if we came here with an initial query (from Dashboard or Voice page)
    if (location.state?.initialQuery) {
      const queryText = location.state.initialQuery;
      // Clear location state so it doesn't trigger again on reload
      window.history.replaceState({}, document.title);
      sendMessage(queryText);
    }
    
    // Check if we should trigger/highlight the alert banner (from notification bell)
    if (location.state?.triggerAlert) {
      setShowAlert(true);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Translate the welcome message when language changes, but only if it's the only message
  useEffect(() => {
    setMessages(prev => 
      prev.map(msg => 
        msg.isWelcome ? { ...msg, content: t('welcomeMessage') } : msg
      )
    );
  }, [language, t]);

  /**
   * Sends a message to the backend Express server
   * @param {string} text - The text message to send
   */
  const sendMessage = async (text) => {
    if (!text || text.trim() === '' || isLoading) return;
    
    const userMessage = text.trim();
    setInputText('');
    setErrorMessage(null);
    
    // Add user message to state
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);
    
    try {
      // Build history payload (filter out the welcome message)
      const chatHistory = messages
        .filter(msg => !msg.isWelcome)
        .map(msg => ({
          role: msg.role,
          content: msg.content
        }));

      // Call Express server
      const response = await axios.post(`${API_URL}/api/chat`, {
        message: userMessage,
        language: language,
        history: chatHistory
      });

      const replyText = response.data?.reply || 'Error: Empty response received.';
      
      // Add assistant response to state
      setMessages(prev => [...prev, { role: 'assistant', content: replyText }]);
    } catch (error) {
      console.error('Error sending message:', error);
      let errMsg = 'Failed to connect to ArogyaBot server. Please try again.';
      if (error.response?.data?.message) {
        errMsg = error.response.data.message;
      } else if (error.response?.data?.error) {
        errMsg = error.response.data.error;
      }
      setErrorMessage(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  // Quick Action Chips definitions
  const quickActionChips = [
    { key: 'chipVaccineSchedule', query: t('vaccineQuery') },
    { key: 'chipMonsoon', query: language === 'hi' ? 'मानसून में होने वाली मुख्य बीमारियों और उनसे बचाव के तरीके बताएं।' : language === 'mr' ? 'पावसाळ्यात होणारे प्रमुख आजार आणि त्यापासून बचावाचे उपाय सांगा.' : 'Tell me about major monsoon diseases in India and how to prevent them.' },
    { key: 'chipCovid', query: language === 'hi' ? 'कोविड के मुख्य लक्षण क्या हैं और मुझे कब टेस्ट करवाना चाहिए?' : language === 'mr' ? 'कोविडची मुख्य लक्षणे कोणती आहेत आणि मी कधी चाचणी करावी?' : 'What are the main COVID-19 symptoms and when should I get tested?' },
    { key: 'chipClinic', query: language === 'hi' ? 'मेरे पास का सरकारी अस्पताल या आयुष्मान आरोग्य मंदिर कैसे ढूंढें?' : language === 'mr' ? 'माझ्या जवळील सरकारी रुग्णालय किंवा आयुष्मान आरोग्य मंदिर कसे शोधावे?' : 'How do I locate my nearest government clinic or Ayushman Aarogya Mandir?' }
  ];

  return (
    <div className="min-h-screen pb-24 px-4 pt-6 max-w-lg mx-auto relative flex flex-col h-screen">
      
      {/* Reusable Header */}
      <Header title={t('chatHeader')} showBack={true} showMenu={true} />

      {/* Outbreak Alert Banner */}
      {showAlert && (
        <div className="glass-panel p-3.5 mb-3 border-l-4 border-amber-500 bg-gradient-to-r from-amber-50/80 to-rose-50/80 shadow-md relative animate-pulse flex items-start gap-2.5 z-10">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div 
            onClick={() => {
              sendMessage(t('dengueQuery'));
              setShowAlert(false);
            }}
            className="text-xs font-semibold text-brand-dark cursor-pointer pr-6 select-none hover:text-brand-purple transition-colors"
          >
            {t('dengueAlert')}
          </div>
          <button 
            onClick={() => setShowAlert(false)}
            className="absolute top-3 right-3 text-brand-muted hover:text-brand-dark p-0.5 rounded-full hover:bg-white/40"
            aria-label="Close Alert"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Chat Messages Container */}
      <div className="flex-1 overflow-y-auto pr-1 mb-4 space-y-4 max-h-[calc(100vh-270px)]">
        {messages.map((msg, index) => {
          const isBot = msg.role === 'assistant';
          return (
            <div 
              key={index}
              className={`flex items-start gap-2 ${isBot ? 'justify-start' : 'justify-end'} fade-in`}
            >
              {/* Bot Avatar Icon */}
              {isBot && (
                <div className="w-8 h-8 rounded-full bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-brand-purple shrink-0 shadow-sm mt-1">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}

              {/* Chat Bubble Content */}
              <div 
                className={`max-w-[80%] px-4 py-2.5 shadow-sm text-[14px] leading-relaxed whitespace-pre-line ${
                  isBot 
                    ? 'glass-panel text-brand-dark rounded-2xl rounded-tl-sm border-white/80' 
                    : 'bg-brand-purple text-white rounded-2xl rounded-tr-sm purple-glow font-medium'
                }`}
              >
                {msg.content}
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isLoading && (
          <div className="flex items-start gap-2 justify-start fade-in">
            <div className="w-8 h-8 rounded-full bg-brand-purple/20 border border-brand-purple/30 flex items-center justify-center text-brand-purple shrink-0 shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="glass-panel text-brand-dark rounded-2xl rounded-tl-sm border-white/80 px-5 py-3.5 flex items-center gap-1">
              <div className="w-2 h-2 bg-brand-purple rounded-full dot-bounce"></div>
              <div className="w-2 h-2 bg-brand-purple rounded-full dot-bounce"></div>
              <div className="w-2 h-2 bg-brand-purple rounded-full dot-bounce"></div>
            </div>
          </div>
        )}

        {/* Error Alert Display */}
        {errorMessage && (
          <div className="glass-panel p-3 border-l-4 border-red-500 bg-red-50/50 text-red-700 text-xs font-semibold rounded-lg">
            {errorMessage}
          </div>
        )}
        
        {/* Dummy Ref for scroll targeting */}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Action Chips & Input Area Footer Container */}
      <div className="absolute bottom-4 left-4 right-4 z-10">
        {/* Horizontally scrollable Action Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-none">
          {quickActionChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => sendMessage(chip.query)}
              className="bg-white/80 border border-white/90 text-brand-purple text-xs font-bold px-3 py-1.5 rounded-full hover:bg-brand-purple hover:text-white hover:border-brand-purple transition-all shadow-sm whitespace-nowrap"
            >
              {t(chip.key)}
            </button>
          ))}
        </div>

        {/* Message Input Bar Form */}
        <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
          {/* Glassmorphic Pill Input */}
          <div className="flex-1 glass-panel px-4 py-2.5 flex items-center gap-2 border-white/80">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t('typePlaceholder')}
              disabled={isLoading}
              className="flex-1 bg-transparent border-none outline-none text-brand-dark placeholder-brand-muted/70 text-sm"
            />
            
            {/* Mic button -> Redirects to Speech Input page */}
            <button
              type="button"
              onClick={() => navigate('/voice')}
              className="p-1 text-brand-muted hover:text-brand-purple transition-colors"
              aria-label="Use voice input"
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>

          {/* Circular Purple Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className={`w-11 h-11 rounded-full bg-brand-purple text-white flex items-center justify-center purple-glow transition-all focus:outline-none focus:ring-4 focus:ring-brand-purple/30 ${
              !inputText.trim() || isLoading 
                ? 'opacity-60 cursor-not-allowed' 
                : 'purple-glow-hover active:scale-95'
            }`}
            aria-label="Send message"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>

    </div>
  );
}
