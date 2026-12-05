import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Send,
  Volume2,
  VolumeX,
  Loader2,
  WifiOff,
  Bot,
  Sparkles,
  Bookmark,
  Calculator,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { useOnlineStatus } from '../utils/useOnlineStatus';
import { useLanguage } from '../utils/LanguageContext';
import { savePlanToStorage } from '../utils/storage';

export default function AskKrishiChat({
  farmerProfile,
  planSummary,
  selectedRecommendation,
  compact = false,
}) {
  const isOnline = useOnlineStatus();
  const { lang, t } = useLanguage();
  const hasPlan = Boolean(selectedRecommendation?.name);

  const buildGreeting = () => ({
    role: 'assistant',
    text: hasPlan ? t.chat.greetingPlan : t.chat.greetingGeneral,
    quickReplies: t.chat.starters,
    recommendationCard: null,
  });

  const [messages, setMessages] = useState([buildGreeting]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState(null);
  const [activeModel, setActiveModel] = useState('');
  const [savedCardIdx, setSavedCardIdx] = useState(null);

  // Update the starter greeting automatically when language switches before conversation starts
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        return [buildGreeting()];
      }
      return prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, hasPlan]);

  const supportsSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const handleSpeak = (text, idx) => {
    if (!supportsSpeech) return;
    window.speechSynthesis.cancel();
    if (speakingIdx === idx) {
      setSpeakingIdx(null);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingIdx(null);
    utterance.onerror = () => setSpeakingIdx(null);
    setSpeakingIdx(idx);
    window.speechSynthesis.speak(utterance);
  };

  const handleSaveCard = (card, idx) => {
    savePlanToStorage({
      status: 'success',
      isAiGenerated: true,
      modelUsed: activeModel || 'gemini-flash',
      generatedAt: new Date().toISOString(),
      farmSummary: card.summary,
      normalizedInput: farmerProfile || { district: 'Bihar', landConversionNote: 'Chat recommendation' },
      recommendations: [
        {
          name: card.name,
          technique: card.technique,
          activities: [card.name],
          suitability: card.suitability || 'Moderate',
          reason: card.summary,
          requiredConditions: [],
          landAllocation: [],
          financialEstimate: { currency: 'INR', assumptions: [card.estimatedBudgetINR || 'Verify local prices'] },
          waterRequirement: card.waterRequirement,
          labourRequirement: 'Depends on plot size',
          benefits: [],
          implementationSteps: card.nextSteps || [],
          timeline: [],
          risks: [],
          unsuitableConditions: [],
          references: ['Ask Krishi AI (Gemini)'],
        },
      ],
      disclaimer: 'Advisory estimate from Ask Krishi AI. Please confirm with your local KVK.',
    });
    setSavedCardIdx(idx);
    setTimeout(() => setSavedCardIdx(null), 3000);
  };

  const resetChat = () => {
    if (supportsSpeech) window.speechSynthesis.cancel();
    setMessages([buildGreeting()]);
    setInput('');
  };

  const sendQuestion = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const historySnapshot = messages.slice(-10).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');

    if (!isOnline) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: t.chat.offlineMsg,
          quickReplies: [],
          recommendationCard: null,
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          language: lang,
          farmerProfile,
          planSummary,
          selectedRecommendation,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach Ask Krishi AI.');
      }
      if (data.modelUsed) setActiveModel(data.modelUsed);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply,
          quickReplies: Array.isArray(data.quickReplies) ? data.quickReplies : [],
          recommendationCard: data.recommendationCard || null,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: err.message || 'Ask Krishi AI is temporarily unavailable. Please try again shortly.',
          quickReplies: [],
          recommendationCard: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const latestMsg = messages[messages.length - 1];
  const activeQuickReplies =
    latestMsg?.role === 'assistant' && Array.isArray(latestMsg.quickReplies)
      ? latestMsg.quickReplies
      : [];

  return (
    <section aria-labelledby="chat-heading" className="kf-card p-4 sm:p-6 space-y-4 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap border-b border-green-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#166534] text-white">
            <Bot className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="chat-heading" className="text-lg font-extrabold text-[#14532D]">
              {t.chat.title}
            </h2>
            <p className="text-xs text-gray-600">{t.chat.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#166534] bg-[#DCFCE7] px-2.5 py-1 rounded-full border border-green-300">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{activeModel ? `Gemini (${activeModel})` : 'Gemini AI'}</span>
          </span>
          {messages.length > 1 && (
            <button
              type="button"
              onClick={resetChat}
              className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-[#166534] px-2.5 py-1 rounded-lg border border-gray-200 hover:bg-green-50"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.chat.newChat}</span>
            </button>
          )}
          {!isOnline && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.offline}</span>
            </span>
          )}
        </div>
      </div>

      {/* Conversation Messages */}
      <div
        className={`space-y-3 overflow-y-auto pr-1 py-2 ${
          compact ? 'max-h-72' : 'min-h-[260px] max-h-[460px]'
        }`}
      >
        {messages.map((msg, idx) => (
          <div key={idx} className="space-y-2">
            <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-[#166534] text-white font-medium'
                    : 'bg-[#F0FDF4] text-[#1F2937] border border-green-200'
                }`}
              >
                <p>{msg.text}</p>
                {msg.role === 'assistant' && supportsSpeech && (
                  <button
                    type="button"
                    onClick={() => handleSpeak(msg.text, idx)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#166534] hover:underline"
                    aria-label={speakingIdx === idx ? t.chat.stopAudio : t.chat.listen}
                  >
                    {speakingIdx === idx ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.chat.stopAudio}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.chat.listen}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {msg.recommendationCard && (
              <div className="bg-white border-2 border-[#22C55E] rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wide text-[#166534] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                      {msg.recommendationCard.technique}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#14532D] mt-1">
                      {msg.recommendationCard.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[#F0FDF4] text-[#166534] border border-green-300">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {msg.recommendationCard.suitability} {t.chat.fit}
                    </span>
                  </span>
                </div>

                <p className="text-sm text-gray-700">{msg.recommendationCard.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-2.5">
                    <span className="font-bold text-[#0369A1]">{t.chat.water} </span>
                    <span className="text-gray-800">{msg.recommendationCard.waterRequirement}</span>
                  </div>
                  {msg.recommendationCard.estimatedBudgetINR && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5">
                      <span className="font-bold text-[#92400E]">{t.chat.budgetNote} </span>
                      <span className="text-gray-800">{msg.recommendationCard.estimatedBudgetINR}</span>
                    </div>
                  )}
                </div>

                {msg.recommendationCard.nextSteps?.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-[#166534] uppercase mb-1">
                      {t.chat.nextSteps}
                    </p>
                    <ol className="list-decimal pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                      {msg.recommendationCard.nextSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSaveCard(msg.recommendationCard, idx)}
                    className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold px-3.5 py-2 rounded-xl"
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{savedCardIdx === idx ? t.chat.saved : t.chat.saveOffline}</span>
                  </button>
                  <Link
                    to="/calculator"
                    state={{ recommendation: { name: msg.recommendationCard.name }, acres: 1 }}
                    className="inline-flex items-center gap-1.5 bg-[#F0FDF4] border border-[#166534] text-[#166534] text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-[#DCFCE7]"
                  >
                    <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.chat.compareProfit}</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-sm font-semibold text-[#166534] bg-[#F0FDF4] border border-green-200 rounded-2xl px-4 py-3 w-fit">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>{t.chat.thinking}</span>
          </div>
        )}
      </div>

      {/* Dynamic Quick-Reply Buttons */}
      {!loading && activeQuickReplies.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <p className="text-xs font-bold text-[#166534] uppercase tracking-wide">
            {t.chat.quickTap}
          </p>
          <div className="flex flex-wrap gap-2">
            {(compact ? activeQuickReplies.slice(0, 4) : activeQuickReplies).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl bg-[#DCFCE7] hover:bg-[#22C55E] text-[#14532D] hover:text-[#052E16] border border-green-300 text-left transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="flex gap-2 pt-2 border-t border-green-100"
      >
        <label htmlFor={compact ? 'floating-krishi-input' : 'krishi-chat-input'} className="sr-only">
          {t.chat.placeholder}
        </label>
        <div className="relative flex-1">
          <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" aria-hidden="true" />
          <input
            id={compact ? 'floating-krishi-input' : 'krishi-chat-input'}
            type="text"
            placeholder={t.chat.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border-2 border-green-200 focus:border-[#166534] pl-10 pr-4 py-3 text-sm sm:text-base bg-white"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] disabled:bg-gray-300 text-white font-bold px-5 py-3 rounded-xl text-sm sm:text-base shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{t.chat.send}</span>
        </button>
      </form>
    </section>
  );
}
