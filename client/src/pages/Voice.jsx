import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Play, Pause, X, Send, Sparkles, Volume2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';

export default function Voice() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  const [isListening, setIsListening] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [statusMessage, setStatusMessage] = useState(t('tapToSpeak'));
  const [speechSupported, setSpeechSupported] = useState(true);

  const recognitionRef = useRef(null);

  // Initialize Speech Recognition on Mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      setStatusMessage('Web Speech API is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;

    // Map language states to standard BCP 47 language tags for Speech Recognition
    const langTags = {
      en: 'en-IN', // Indian English
      hi: 'hi-IN', // Hindi
      mr: 'mr-IN'  // Marathi
    };
    rec.lang = langTags[language] || 'en-IN';

    // Handle results
    rec.onresult = (event) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript + ' ';
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      if (final) {
        setTranscript((prev) => prev + final);
      }
      setInterimTranscript(interim);
    };

    // Handle errors
    rec.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        setStatusMessage(t('noSpeech'));
      } else if (event.error === 'not-allowed') {
        setStatusMessage('Microphone permission blocked. Please enable it in browser settings.');
        setIsListening(false);
      } else {
        setStatusMessage(`Error occurred: ${event.error}`);
      }
    };

    // Auto-restart recognition if it closes unexpectedly while we are in active listening state
    rec.onend = () => {
      if (isListening && !isPaused) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.log('Recognition restart attempt failed:', e);
        }
      }
    };

    recognitionRef.current = rec;

    // Cleanup on unmount
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language, isListening, isPaused, t]);

  // Adjust recognition language dynamically if it changes
  useEffect(() => {
    if (recognitionRef.current) {
      const langTags = {
        en: 'en-IN',
        hi: 'hi-IN',
        mr: 'mr-IN'
      };
      recognitionRef.current.lang = langTags[language] || 'en-IN';
    }
  }, [language]);

  // Start dictation
  const handleStart = () => {
    if (!speechSupported) return;
    
    try {
      setTranscript('');
      setInterimTranscript('');
      setIsListening(true);
      setIsPaused(false);
      setStatusMessage(t('listening'));
      recognitionRef.current.start();
    } catch (e) {
      console.error('Start recognition failed:', e);
    }
  };

  // Pause dictation (retains transcript but stops microphone capture)
  const handlePause = () => {
    if (!isListening) return;
    
    setIsPaused(true);
    setIsListening(false);
    setStatusMessage('Paused. Tap Record to resume speaking.');
    recognitionRef.current.stop();
  };

  // Resume dictation from paused state
  const handleResume = () => {
    try {
      setIsListening(true);
      setIsPaused(false);
      setStatusMessage(t('listening'));
      recognitionRef.current.start();
    } catch (e) {
      console.error('Resume recognition failed:', e);
    }
  };

  // Cancel dictation and clear transcript
  const handleCancel = () => {
    setIsListening(false);
    setIsPaused(false);
    setTranscript('');
    setInterimTranscript('');
    setStatusMessage(t('tapToSpeak'));
    
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    
    // Direct back to home or chat
    navigate('/chat');
  };

  // Sends the transcript to the chat window
  const handleSendToChat = () => {
    const finalQuery = (transcript + interimTranscript).trim();
    if (!finalQuery) return;

    // Navigate to /chat and pass the transcript in state
    navigate('/chat', { state: { initialQuery: finalQuery } });
  };

  const activeTranscript = (transcript + interimTranscript).trim();

  return (
    <div className="min-h-screen pb-16 px-4 pt-6 max-w-lg mx-auto relative flex flex-col h-screen justify-between">
      
      {/* Reusable Header */}
      <Header title="Voice Input" showBack={true} showMenu={true} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-10 py-4">
        
        {/* Animated Iridescent Gradient Orb */}
        <div className="relative flex items-center justify-center">
          <div 
            onClick={isListening ? handlePause : (isPaused ? handleResume : handleStart)}
            className={`w-44 h-44 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 transform active:scale-95 ${
              isListening && !isPaused ? 'voice-orb-active' : 'voice-orb'
            }`}
          >
            {/* Inner Ring */}
            <div className="w-[90%] h-[90%] rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex flex-col items-center justify-center text-white">
              {isListening && !isPaused ? (
                <Volume2 className="w-12 h-12 animate-bounce text-white" />
              ) : (
                <Mic className="w-12 h-12 text-white" />
              )}
            </div>
          </div>

          {/* Glowing Rings while listening */}
          {isListening && !isPaused && (
            <>
              <div className="absolute -inset-4 rounded-full border border-brand-purple/40 animate-ping opacity-75"></div>
              <div className="absolute -inset-8 rounded-full border border-brand-pink/20 animate-ping opacity-40"></div>
            </>
          )}
        </div>

        {/* Status Text Area */}
        <div className="text-center space-y-2 max-w-xs px-2 fade-in">
          <h3 className="text-lg font-bold text-brand-dark">
            {isListening && !isPaused ? t('listening') : isPaused ? 'Recording Paused' : t('tapToSpeak')}
          </h3>
          <p className="text-xs text-brand-muted font-semibold tracking-wide flex items-center justify-center gap-1.5 bg-white/45 px-3 py-1.5 rounded-full border border-white/60 shadow-sm w-fit mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
            {t('voiceLanguage')}
          </p>
        </div>

        {/* Real-time Transcription Box */}
        <div className="w-full max-h-40 overflow-y-auto glass-panel p-4 border-white/85 flex flex-col gap-2 min-h-24 shadow-inner">
          <span className="text-[10px] font-bold text-brand-purple uppercase tracking-wider">
            {t('transcriptTitle')}
          </span>
          <p className={`text-sm leading-relaxed ${activeTranscript ? 'text-brand-dark font-medium' : 'text-brand-muted italic'}`}>
            {activeTranscript || 'Your spoken words will appear here in real time...'}
          </p>
        </div>

      </div>

      {/* Three Bottom Control Buttons */}
      <div className="flex flex-col gap-4 w-full px-4 mb-4">
        
        {/* Send to Chat Button (Appears only when text is recorded) */}
        {activeTranscript && (
          <button
            onClick={handleSendToChat}
            className="w-full py-3 rounded-full bg-brand-purple text-white font-bold text-sm purple-glow purple-glow-hover flex items-center justify-center gap-2 transform active:scale-95 transition-all animate-bounce"
          >
            <Send className="w-4 h-4" />
            {t('btnSendChat')}
          </button>
        )}

        <div className="flex items-center justify-between px-6 py-2 bg-white/30 border border-white/50 rounded-full backdrop-blur-md shadow-inner">
          {/* Button 1: Pause */}
          <button
            onClick={handlePause}
            disabled={!isListening}
            className={`flex flex-col items-center gap-1 text-xs font-bold transition-all ${
              isListening 
                ? 'text-brand-purple hover:scale-105' 
                : 'text-brand-muted opacity-40 cursor-not-allowed'
            }`}
            aria-label="Pause recording"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-brand-purple/10">
              <Pause className="w-4 h-4" />
            </div>
            <span>{t('btnPause')}</span>
          </button>

          {/* Button 2: Record (Microphone / Resume) */}
          <button
            onClick={isPaused ? handleResume : handleStart}
            disabled={isListening}
            className={`flex flex-col items-center gap-1 text-xs font-bold transition-all transform hover:scale-105 ${
              isListening ? 'opacity-40 cursor-not-allowed' : ''
            }`}
            aria-label="Start or resume recording"
          >
            <div className="w-14 h-14 rounded-full bg-brand-purple text-white flex items-center justify-center shadow-lg purple-glow hover:bg-brand-purple/95">
              <Mic className="w-6 h-6 animate-pulse" />
            </div>
            <span className="text-brand-purple font-extrabold">{t('btnRecord')}</span>
          </button>

          {/* Button 3: Cancel */}
          <button
            onClick={handleCancel}
            className="flex flex-col items-center gap-1 text-xs font-bold text-rose-500 hover:scale-105 transition-all"
            aria-label="Cancel recording"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-rose-50 text-rose-500">
              <X className="w-4 h-4" />
            </div>
            <span>{t('btnCancel')}</span>
          </button>
        </div>
      </div>

    </div>
  );
}
