import { Sparkles } from 'lucide-react';
import AskKrishiChat from '../components/AskKrishiChat';
import { loadFarmerDraft, loadLastResult } from '../utils/storage';
import { useSeoMeta } from '../utils/useSeoMeta';
import { useLanguage } from '../utils/LanguageContext';

export default function AskAiPage() {
  const { t } = useLanguage();

  useSeoMeta({
    title: 'Ask Krishi AI — Gemini Farming Assistant',
    description:
      'Chat with KrishiFusion AI about Bihar crops, soil type, water availability, fish integration, and low-budget farming suggestions.',
    canonicalPath: '/ask-ai',
  });

  const lastResult = loadLastResult();
  const farmerDraft = loadFarmerDraft();
  const farmerProfile = lastResult?.normalizedInput || farmerDraft || null;
  const topRecommendation = lastResult?.recommendations?.[0] || null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="bg-[#DCFCE7] border-2 border-[#86EFAC] rounded-2xl p-5 sm:p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166534] bg-white px-3 py-1 rounded-full border border-green-300 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
          <span>{t.askPage.badge}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">{t.askPage.title}</h1>
        <p className="text-sm sm:text-base text-gray-700 mt-1">{t.askPage.subtitle}</p>
      </div>

      <AskKrishiChat
        farmerProfile={farmerProfile}
        planSummary={lastResult?.farmSummary || ''}
        selectedRecommendation={topRecommendation}
      />
    </div>
  );
}
