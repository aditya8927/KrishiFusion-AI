import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'krishifusion_lang_v1';

const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      askAi: 'Ask Krishi AI',
      techniques: 'Techniques',
      calculator: 'Profit Calculator',
      savedPlans: 'Saved Plans',
      about: 'About',
      offline: 'Offline',
      askAiCta: 'Ask Krishi AI',
    },
    home: {
      tagline: 'One Field. Multiple Harvests. More Income.',
      heroTitle: 'Ask Gemini AI What Fits Your Farm Best.',
      heroSubtitle:
        'Ask about any crop or farming idea below. Krishi AI automatically asks quick questions about your soil type, water, and budget—then gives simple suggestions for your Bihar land.',
      browseTechniques: 'Browse Farming Techniques Library',
      openCalculator: 'Open Profit Calculator',
      howHeading: 'How Ask Krishi AI Works',
      howSub: 'Just chat naturally—no long forms or registration required.',
      how1Title: 'Ask about any crop or farm idea',
      how1Desc: 'Type or tap your question in plain language—no long forms to fill out.',
      how2Title: 'AI asks quick questions',
      how2Desc: 'Krishi AI automatically asks about your soil type, water, district, and budget.',
      how3Title: 'Get tailored crop suggestions',
      how3Desc: 'Receive practical crop pairings, risks, and next steps you can save offline.',
      popularHeading: 'Popular Farming Combinations',
      popularSub:
        'Every field is different—no combination suits every farm. Tap any card to check the water and soil needed.',
      seeAllTech: 'See all techniques',
      benefitLabel: 'Benefit:',
      needsLabel: 'Needs:',
      learnMore: 'Learn More',
      whyHeading: 'How KrishiFusion AI Helps Farmers',
      ctaTitle: 'Have a crop question right now?',
      ctaSub: 'Ask Krishi AI and get guidance tailored to your soil, water, and budget.',
      ctaBtn: 'Open Ask Krishi AI',
    },
    chat: {
      title: 'Ask Krishi AI',
      subtitle: 'AI asks about your soil, water & land to suggest the best crops',
      newChat: 'New Chat',
      quickTap: 'Quick tap to answer or ask:',
      placeholder: 'Ask about any crop, or reply with your soil, district, water...',
      send: 'Send',
      thinking: 'Krishi AI is thinking...',
      listen: 'Listen',
      stopAudio: 'Stop Audio',
      saveOffline: 'Save Plan Offline',
      saved: 'Saved Offline!',
      compareProfit: 'Compare Profit',
      water: 'Water:',
      budgetNote: 'Budget Note:',
      nextSteps: 'Next Steps',
      fit: 'Fit',
      offlineMsg:
        'You are currently offline. Ask Krishi AI needs an internet connection to answer new questions. You can still view Saved Plans or use the Profit Calculator.',
      greetingGeneral:
        'Namaste! Tell me what you want to grow or ask for a suggestion. I will ask a couple of quick questions—like your soil type, water availability, and Bihar district—to give you the best advice.',
      greetingPlan:
        'Namaste! Ask me anything about costs, water, soil, or risks for your farming plan.',
      starters: [
        'Suggest the best crops for my farm',
        'Can I grow fish with rice on my land?',
        'Which crops need less water?',
        'What can I grow between maize rows?',
        'I grow mustard, how can I earn more?',
      ],
    },
    askPage: {
      badge: 'Powered by Google Gemini',
      title: 'Ask Krishi AI',
      subtitle:
        'Ask about any crop or farming idea. Krishi AI will automatically ask simple questions like your soil type, water availability, and Bihar district to suggest what suits your land.',
    },
    techniques: {
      badge: 'Offline-Available Agricultural Library',
      title: 'Integrated Farming & Intercropping Techniques',
      subtitle:
        'Curated farming systems from India, China, Japan, and Bangladesh grounded in ICAR, KVK, Bihar Agricultural University, and FAO resources.',
      searchPlaceholder: 'Search crop, fish, Bihar district...',
      viewGuide: 'View Full Guide',
      all: 'All',
      waterNeed: 'Water need:',
    },
    calculator: {
      badge: 'Works Offline • Indian Rupees (₹)',
      title: 'Farm Profit Calculator',
      notice:
        'Illustrative sample numbers only: Edit any cost, yield, or price below to test your real farm budget. Actual income depends on weather and local mandi rates.',
      singleProfit: 'Single-Crop Net Profit',
      intProfit: 'Integrated Net Profit',
      extraProfit: 'Extra Potential Profit',
      chartTitle: 'Visual Comparison (₹)',
      adjustTitle: 'Adjust Your Numbers',
      simpleView: 'Use Simple View',
      fullView: 'Edit Full Cost Breakdown',
      tradTitle: '1. Traditional Single Crop',
      intTitle: '2. Integrated Farming',
    },
    saved: {
      badge: 'Offline LocalStorage Vault',
      title: 'Saved Farming Plans',
      subtitle: 'Plans saved here stay on your device and work even without internet connectivity.',
      askBtn: 'Ask Krishi AI',
      emptyTitle: 'No saved farming plans yet.',
      emptyDesc:
        'Ask Krishi AI for a crop recommendation and tap "Save Plan Offline" to store it here.',
      openPlan: 'Open Plan',
      deleteBtn: 'Delete',
    },
    about: {
      badge: 'About the Platform',
      title: 'KrishiFusion AI — One Field. Multiple Harvests. More Income.',
      ctaTitle: 'Ready to ask a farming question?',
      ctaSub: 'Chat with Ask Krishi AI or compare costs in the Profit Calculator.',
    },
    footer: {
      pagesTitle: 'Platform Pages',
      disclaimerTitle: 'Agricultural Advisory Disclaimer',
      disclaimerText:
        'Recommendations and financial estimates are decision-support aids only. They do not guarantee yields, rainfall, or market prices. Always test soil and verify crop varieties or fish/livestock practices with your district Krishi Vigyan Kendra (KVK) or Bihar Agricultural University (BAU) advisor before investing.',
      copyright: 'Built for Bihar’s farming communities.',
      offlineReady: 'Works offline for Saved Plans, Knowledge Library & Profit Calculator.',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      askAi: 'कृषि AI से पूछें',
      techniques: 'खेती की तकनीक',
      calculator: 'लाभ कैलकुलेटर',
      savedPlans: 'सहेजी गई योजनाएं',
      about: 'हमारे बारे में',
      offline: 'ऑफ़लाइन',
      askAiCta: 'कृषि AI से पूछें',
    },
    home: {
      tagline: 'एक खेत। कई फसलें। ज़्यादा कमाई।',
      heroTitle: 'Gemini AI से पूछें कि आपके खेत के लिए क्या सबसे सही है।',
      heroSubtitle:
        'नीचे किसी भी फसल या खेती के विचार के बारे में पूछें। कृषि AI आपसे मिट्टी, पानी और बजट के आसान सवाल पूछकर बिहार की ज़मीन के हिसाब से सही सलाह देगा।',
      browseTechniques: 'खेती की तकनीकें देखें',
      openCalculator: 'लाभ कैलकुलेटर खोलें',
      howHeading: 'कृषि AI कैसे काम करता है',
      howSub: 'बस सामान्य बातचीत की तरह पूछें—कोई लंबा फॉर्म या रजिस्ट्रेशन नहीं।',
      how1Title: 'अपनी फसल या खेती का सवाल पूछें',
      how1Desc: 'अपनी भाषा में लिखें या नीचे दिए बटन दबाएं—कोई जटिल फॉर्म नहीं।',
      how2Title: 'AI आपसे आसान सवाल पूछेगा',
      how2Desc: 'कृषि AI खुद आपकी मिट्टी, पानी, ज़िला और बजट के बारे में पूछेगा।',
      how3Title: 'अपने खेत के अनुसार सही सलाह पाएं',
      how3Desc: 'फसल जोड़ी, सावधानियां और अगले कदम पाएं जिन्हें आप ऑफ़लाइन सहेज सकते हैं।',
      popularHeading: 'लोकप्रिय मिश्रित व एकीकृत खेती प्रणाली',
      popularSub:
        'हर खेत अलग होता है—एक ही तरीका हर जगह काम नहीं करता। ज़रूरी मिट्टी और पानी जानने के लिए कार्ड खोलें।',
      seeAllTech: 'सभी तकनीकें देखें',
      benefitLabel: 'लाभ:',
      needsLabel: 'आवश्यकता:',
      learnMore: 'विस्तार से जानें',
      whyHeading: 'KrishiFusion AI किसानों की मदद कैसे करता है',
      ctaTitle: 'क्या खेती से जुड़ा कोई सवाल है?',
      ctaSub: 'कृषि AI से पूछें और अपनी मिट्टी, पानी और बजट के अनुसार सलाह पाएं।',
      ctaBtn: 'कृषि AI खोलें',
    },
    chat: {
      title: 'कृषि AI से पूछें',
      subtitle: 'AI आपकी मिट्टी, पानी और ज़मीन पूछकर सही फसल सुझाएगा',
      newChat: 'नई बातचीत',
      quickTap: 'जवाब चुनें या सवाल दबाएं:',
      placeholder: 'फसल के बारे में पूछें, या अपनी मिट्टी, ज़िला, पानी बताएं...',
      send: 'भेजें',
      thinking: 'कृषि AI सोच रहा है...',
      listen: 'सुनें',
      stopAudio: 'आवाज़ रोकें',
      saveOffline: 'योजना ऑफ़लाइन सहेजें',
      saved: 'सहेजा गया!',
      compareProfit: 'लाभ की तुलना करें',
      water: 'पानी:',
      budgetNote: 'अनुमानित बजट:',
      nextSteps: 'अगले कदम',
      fit: 'उपयुक्तता',
      offlineMsg:
        'आप अभी ऑफ़लाइन हैं। नए सवालों के लिए इंटरनेट ज़रूरी है, लेकिन आप सहेजी गई योजनाएं और लाभ कैलकुलेटर देख सकते हैं।',
      greetingGeneral:
        'नमस्ते! बताइए आप क्या उगाना चाहते हैं या किस फसल की सलाह चाहिए। सही सुझाव देने के लिए मैं आपसे मिट्टी, पानी और ज़िले से जुड़े 1-2 आसान सवाल पूछूँगा।',
      greetingPlan:
        'नमस्ते! अपनी खेती योजना के खर्च, पानी, मिट्टी या जोखिम के बारे में कुछ भी पूछें।',
      starters: [
        'मेरे खेत के लिए सबसे अच्छी फसल बताएं',
        'क्या मैं धान के साथ मछली पालन कर सकता हूँ?',
        'कम पानी में कौन-सी फसल उगाएं?',
        'मक्का की कतारों के बीच क्या उगा सकते हैं?',
        'मैं सरसों उगाता हूँ, कमाई कैसे बढ़ाएं?',
      ],
    },
    askPage: {
      badge: 'Google Gemini द्वारा संचालित',
      title: 'कृषि AI से पूछें',
      subtitle:
        'किसी भी फसल या खेती की विधि के बारे में पूछें। कृषि AI अपने आप आपकी मिट्टी, पानी और बिहार के ज़िले के बारे में पूछकर सही सलाह देगा।',
    },
    techniques: {
      badge: 'ऑफ़लाइन उपलब्ध कृषि पुस्तकालय',
      title: 'एकीकृत और अंतरफसली खेती की तकनीकें',
      subtitle:
        'ICAR, कृषि विज्ञान केंद्र (KVK), बिहार कृषि विश्वविद्यालय और FAO पर आधारित भारत व विश्व की प्रमाणित खेती प्रणालियाँ।',
      searchPlaceholder: 'फसल, मछली, या ज़िला खोजें...',
      viewGuide: 'पूरा विवरण देखें',
      all: 'सभी',
      waterNeed: 'पानी की जरूरत:',
    },
    calculator: {
      badge: 'ऑफ़लाइन काम करता है • भारतीय रुपये (₹)',
      title: 'खेत लाभ कैलकुलेटर',
      notice:
        'केवल उदाहरण के लिए आंकड़े: अपने असली खर्च, उपज और मंडी भाव भरकर जांचें। वास्तविक कमाई मौसम और बाज़ार भाव पर निर्भर करती है।',
      singleProfit: 'पारंपरिक एकल फसल शुद्ध लाभ',
      intProfit: 'एकीकृत खेती शुद्ध लाभ',
      extraProfit: 'अतिरिक्त संभावित लाभ',
      chartTitle: 'वित्तीय तुलना (₹)',
      adjustTitle: 'अपने आंकड़े बदलें',
      simpleView: 'सरल दृश्य रखें',
      fullView: 'पूरा खर्च विवरण संपादित करें',
      tradTitle: '1. पारंपरिक एकल फसल',
      intTitle: '2. एकीकृत खेती',
    },
    saved: {
      badge: 'ऑफ़लाइन सहेजी गई योजनाएं',
      title: 'सहेजी गई खेती योजनाएं',
      subtitle: 'यहां सहेजी गई योजनाएं बिना इंटरनेट के भी खुलती हैं।',
      askBtn: 'कृषि AI से पूछें',
      emptyTitle: 'अभी कोई योजना सहेजी नहीं गई है।',
      emptyDesc:
        'कृषि AI से फसल सुझाव लें और उसे यहां रखने के लिए "योजना ऑफ़लाइन सहेजें" दबाएं।',
      openPlan: 'योजना खोलें',
      deleteBtn: 'हटाएं',
    },
    about: {
      badge: 'प्लेटफ़ॉर्म के बारे में',
      title: 'KrishiFusion AI — एक खेत। कई फसलें। ज़्यादा कमाई।',
      ctaTitle: 'क्या खेती से जुड़ा सवाल पूछना है?',
      ctaSub: 'कृषि AI से बात करें या लाभ कैलकुलेटर में तुलना करें।',
    },
    footer: {
      pagesTitle: 'मुख्य पृष्ठ',
      disclaimerTitle: 'कृषि सलाह अस्वीकरण',
      disclaimerText:
        'यहां दी गई सलाह और अनुमानित आंकड़े केवल निर्णय लेने में मदद के लिए हैं। उपज, बारिश या बाज़ार भाव की कोई गारंटी नहीं है। निवेश से पहले मिट्टी की जांच कराएं और अपने ज़िले के कृषि विज्ञान केंद्र (KVK) से सलाह लें।',
      copyright: 'बिहार के किसानों के लिए निर्मित।',
      offlineReady: 'सहेजी गई योजनाएं, कृषि पुस्तकालय और लाभ कैलकुलेटर ऑफ़लाइन काम करते हैं।',
    },
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return { lang: 'en', setLang: () => {}, toggleLang: () => {}, t: TRANSLATIONS.en };
  }
  return ctx;
}
