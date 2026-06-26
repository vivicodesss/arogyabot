import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // Navigation
    home: 'Home',
    calendar: 'Calendar',
    chat: 'Chat',
    settings: 'Settings',
    
    // Greeting
    goodMorning: 'Good Morning, How can I help you?',
    goodAfternoon: 'Good Afternoon, How can I help you?',
    goodEvening: 'Good Evening, How can I help you?',
    hiUser: 'Hi Friend',
    
    // Features
    talkBotTitle: 'Talk to ArogyaBot',
    talkBotDesc: "Let's try it now",
    talkBotBtn: 'Start Chat',
    
    voiceInputTitle: 'Voice Input',
    voiceInputDesc: 'Voice to text conversion',
    voiceInputBtn: 'Speak Now',
    
    checkSymptomsTitle: 'Check Symptoms',
    checkSymptomsDesc: 'Understand your symptoms',
    checkSymptomsBtn: 'Analyze',
    
    vaccineInfoTitle: 'Vaccination Info',
    vaccineInfoDesc: 'Track schedules & dates',
    vaccineInfoBtn: 'Track Now',
    
    // Topic Section
    topicsHeader: 'Explore Health Topics',
    topicDailyLife: 'Daily Life',
    topicNutrition: 'Nutrition',
    topicHealth: 'Health',
    topicVaccines: 'Vaccines',
    
    // Topic Cards
    discoverBtn: 'Discover',
    bpTitle: 'What is blood pressure?',
    bpDesc: 'Blood pressure measures the force of blood pushing against the walls of your arteries.',
    vaccineTitle: 'Why vaccinate children?',
    vaccineDesc: 'Vaccines protect children from deadly diseases by building up their natural immunity.',
    dengueTitle: 'Dengue symptoms?',
    dengueDesc: 'High fever, severe headache, joint pain, muscle pain, and skin rashes are key symptoms.',
    malariaTitle: 'What is malaria?',
    malariaDesc: 'Malaria is a life-threatening disease caused by parasites transmitted through mosquito bites.',

    // Chat Screen
    chatHeader: 'ArogyaBot 🏥',
    dengueAlert: '⚠️ Dengue alert in your region — tap for prevention tips',
    welcomeMessage: 'Hi! How can I assist you today? 😊',
    typePlaceholder: 'Type a message...',
    chipVaccineSchedule: 'Vaccination schedule',
    chipMonsoon: 'Monsoon diseases',
    chipCovid: 'COVID symptoms',
    chipClinic: 'Nearest clinic',

    // Voice Screen
    listening: 'Listening...',
    tapToSpeak: 'Tap microphone to start speaking',
    speakNow: 'Speak now, we are listening...',
    voiceLanguage: 'Speaking in English',
    btnPause: 'Pause',
    btnRecord: 'Record',
    btnCancel: 'Cancel',
    btnSendChat: 'Send to Chat',
    transcriptTitle: 'Your Transcription',
    noSpeech: 'No speech detected. Please check microphone settings.',
    
    // Toast / Alerts
    copied: 'Text copied to input!',
    dengueQuery: 'Explain how to prevent Dengue and list simple precautions.',
    bpQuery: 'Explain what blood pressure is, normal ranges, and how to control it.',
    vaccineQuery: 'Why is child vaccination important and what is the standard Indian schedule?',
    malariaQuery: 'Explain what malaria is, its symptoms, and how to prevent it.'
  },
  hi: {
    // Navigation
    home: 'होम',
    calendar: 'कैलेंडर',
    chat: 'चैट',
    settings: 'सेटिंग्स',
    
    // Greeting
    goodMorning: 'शुभ प्रभात, मैं आपकी क्या सहायता कर सकता हूँ?',
    goodAfternoon: 'शुभ दोपहर, मैं आपकी क्या सहायता कर सकता हूँ?',
    goodEvening: 'शुभ संध्या, मैं आपकी क्या सहायता कर सकता हूँ?',
    hiUser: 'नमस्ते दोस्त',
    
    // Features
    talkBotTitle: 'आरोग्यबॉट से बात करें',
    talkBotDesc: 'अभी बात करके देखें',
    talkBotBtn: 'चैट शुरू करें',
    
    voiceInputTitle: 'आवाज इनपुट',
    voiceInputDesc: 'आवाज से पाठ रूपांतरण',
    voiceInputBtn: 'बोलें',
    
    checkSymptomsTitle: 'लक्षणों की जांच',
    checkSymptomsDesc: 'अपने स्वास्थ्य को समझें',
    checkSymptomsBtn: 'जांचें',
    
    vaccineInfoTitle: 'टीकाकरण की जानकारी',
    vaccineInfoDesc: 'शेड्यूल और तारीखें ट्रैक करें',
    vaccineInfoBtn: 'ट्रैक करें',
    
    // Topic Section
    topicsHeader: 'स्वास्थ्य विषय देखें',
    topicDailyLife: 'दैनिक जीवन',
    topicNutrition: 'पोषण',
    topicHealth: 'स्वास्थ्य',
    topicVaccines: 'टीके',
    
    // Topic Cards
    discoverBtn: 'खोजें',
    bpTitle: 'रक्तचाप क्या है?',
    bpDesc: 'रक्तचाप आपकी धमनियों की दीवारों पर रक्त द्वारा लगाए जाने वाले बल की माप है।',
    vaccineTitle: 'बच्चों का टीकाकरण क्यों?',
    vaccineDesc: 'टीके बच्चों की प्राकृतिक रोग प्रतिरोधक क्षमता को बढ़ाकर उन्हें जानलेवा बीमारियों से बचाते हैं।',
    dengueTitle: 'डेंगू के लक्षण?',
    dengueDesc: 'तेज बुखार, सिरदर्द, जोड़ों और मांसपेशियों में दर्द और त्वचा पर चकत्ते होना मुख्य लक्षण हैं।',
    malariaTitle: 'मलेरिया क्या है?',
    malariaDesc: 'मलेरिया मच्छरों के काटने से फैलने वाले परजीवियों के कारण होने वाली एक गंभीर बीमारी है।',

    // Chat Screen
    chatHeader: 'आरोग्यबॉट 🏥',
    dengueAlert: '⚠️ आपके क्षेत्र में डेंगू का अलर्ट — बचाव के सुझावों के लिए टैप करें',
    welcomeMessage: 'नमस्ते! आज मैं आपकी किस प्रकार सहायता कर सकता हूँ? 😊',
    typePlaceholder: 'संदेश लिखें...',
    chipVaccineSchedule: 'टीकाकरण सारणी',
    chipMonsoon: 'मानसून की बीमारियां',
    chipCovid: 'कोविड के लक्षण',
    chipClinic: 'नजदीकी क्लिनिक',

    // Voice Screen
    listening: 'सुन रहा हूँ...',
    tapToSpeak: 'बोलने के लिए माइक्रोफ़ोन टैप करें',
    speakNow: 'अब बोलें, हम सुन रहे हैं...',
    voiceLanguage: 'हिन्दी में बोल रहे हैं',
    btnPause: 'रोकें',
    btnRecord: 'रिकॉर्ड',
    btnCancel: 'रद्द करें',
    btnSendChat: 'चैट पर भेजें',
    transcriptTitle: 'आपका अनुवाद',
    noSpeech: 'कोई आवाज नहीं सुनी गई। कृपया माइक सेटिंग्स जांचें।',
    
    // Toast / Alerts
    copied: 'आवाज को संदेश बॉक्स में भेजा गया!',
    dengueQuery: 'डेंगू से बचाव कैसे करें और इसके लिए क्या सावधानियां बरतनी चाहिए, सरल शब्दों में समझाएं।',
    bpQuery: 'ब्लड प्रेशर (रक्तचाप) क्या है, सामान्य सीमा क्या है, और इसे कैसे नियंत्रित रखें?',
    vaccineQuery: 'बच्चों का टीकाकरण क्यों आवश्यक है और भारत सरकार का मुख्य शेड्यूल क्या है?',
    malariaQuery: 'मलेरिया क्या है, इसके मुख्य लक्षण क्या हैं, और इससे कैसे बचें?'
  },
  mr: {
    // Navigation
    home: 'होम',
    calendar: 'कॅलेंडर',
    chat: 'चॅट',
    settings: 'सेटिंग्ज',
    
    // Greeting
    goodMorning: 'शुभ प्रभात, मी तुम्हाला काय मदत करू शकतो?',
    goodAfternoon: 'शुभ दुपार, मी तुम्हाला काय मदत करू शकतो?',
    goodEvening: 'शुभ संध्याकाळ, मी तुम्हाला काय मदत करू शकतो?',
    hiUser: 'नमस्कार मित्रा',
    
    // Features
    talkBotTitle: 'आरोग्यबॉटशी बोला',
    talkBotDesc: 'आता बोलून पहा',
    talkBotBtn: 'चॅट सुरू करा',
    
    voiceInputTitle: 'आवाज इनपुट',
    voiceInputDesc: 'आवाज ते मजकूर रूपांतरण',
    voiceInputBtn: 'बोला',
    
    checkSymptomsTitle: 'लक्षणे तपासा',
    checkSymptomsDesc: 'तुमच्या आरोग्यास समजा',
    checkSymptomsBtn: 'तपासा',
    
    vaccineInfoTitle: 'लसीकरण माहिती',
    vaccineInfoDesc: 'शेड्यूल आणि तारखांचा मागोवा घ्या',
    vaccineInfoBtn: 'मागोवा घ्या',
    
    // Topic Section
    topicsHeader: 'आरोग्य विषय एक्सप्लोर करा',
    topicDailyLife: 'दैनिक जीवन',
    topicNutrition: 'पोषण',
    topicHealth: 'आरोग्य',
    topicVaccines: 'लसी',
    
    // Topic Cards
    discoverBtn: 'शोधा',
    bpTitle: 'रक्तदाब म्हणजे काय?',
    bpDesc: 'रक्तदाब म्हणजे तुमच्या रक्तवाहिन्यांच्या भिंतींवर रक्ताने निर्माण केलेल्या दाबाचे मोजमाप आहे.',
    vaccineTitle: 'मुलांचे लसीकरण का करावे?',
    vaccineDesc: 'लसींमुळे मुलांची रोगप्रतिकारक शक्ती वाढते आणि गंभीर आजारांपासून त्यांचे संरक्षण होते.',
    dengueTitle: 'डेंग्यूची लक्षणे?',
    dengueDesc: 'तीव्र ताप, तीव्र डोकेदुखी, सांधे आणि स्नायू दुखणे, आणि अंगावर पुरळ येणे ही मुख्य लक्षणे आहेत.',
    malariaTitle: 'मलेरिया म्हणजे काय?',
    malariaDesc: 'मलेरिया हा डास चावल्यामुळे पसरणाऱ्या परजीवी जंतूंमुळे होणारा एक गंभीर आजार आहे.',

    // Chat Screen
    chatHeader: 'आरोग्यबॉट 🏥',
    dengueAlert: '⚠️ तुमच्या भागात डेंग्यूचा अलर्ट — बचावाच्या टिप्ससाठी येथे टॅप करा',
    welcomeMessage: 'नमस्कार! आज मी तुम्हाला काय मदत करू शकतो? 😊',
    typePlaceholder: 'संदेश टाईप करा...',
    chipVaccineSchedule: 'लसीकरण वेळापत्रक',
    chipMonsoon: 'पावसाळी आजार',
    chipCovid: 'कोविडची लक्षणे',
    chipClinic: 'जवळचे रुग्णालय',

    // Voice Screen
    listening: 'ऐकत आहे...',
    tapToSpeak: 'बोलण्यासाठी मायक्रोफोनवर टॅप करा',
    speakNow: 'आता बोला, आम्ही ऐकत आहोत...',
    voiceLanguage: 'मराठी मध्ये बोलत आहात',
    btnPause: 'थांबवा',
    btnRecord: 'रेकॉर्ड',
    btnCancel: 'रद्द करा',
    btnSendChat: 'चॅटवर पाठवा',
    transcriptTitle: 'तुमचे संभाषण',
    noSpeech: 'कोणताही आवाज ऐकू आला नाही. कृपया माइक तपासा.',
    
    // Toast / Alerts
    copied: 'मजकूर चॅट बॉक्समध्ये पाठवला गेला!',
    dengueQuery: 'डेंग्यू आजार कसा टाळावा आणि घ्यावयाची खबरदारी याबद्दल सोप्या भाषेत सांगा.',
    bpQuery: 'ब्लड प्रेशर (रक्तदाब) म्हणजे काय, तो किती असावा आणि तो नियंत्रणात कसा ठेवावा?',
    vaccineQuery: 'मुलांना लस देणे का आवश्यक आहे आणि आपल्या देशातील लसीकरण वेळापत्रक काय आहे?',
    malariaQuery: 'मलेरिया म्हणजे काय, त्याचे लक्षणे काय आहेत आणि त्यापासून कसा बचाव करावा?'
  }
};

export const LanguageProvider = ({ children }) => {
  // Read from localStorage if exists, default to English
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('arogyabot_language');
    return saved && ['en', 'hi', 'mr'].includes(saved) ? saved : 'en';
  });

  const setLanguage = (lang) => {
    if (['en', 'hi', 'mr'].includes(lang)) {
      setLanguageState(lang);
      localStorage.setItem('arogyabot_language', lang);
    }
  };

  const t = (key) => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
