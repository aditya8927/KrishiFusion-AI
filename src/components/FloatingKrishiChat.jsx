import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, X, Sparkles } from 'lucide-react';
import AskKrishiChat from './AskKrishiChat';
import { loadFarmerDraft, loadLastResult } from '../utils/storage';

export default function FloatingKrishiChat() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Hide floating widget on Home and /ask-ai since the full chat is already on screen
  if (location.pathname === '/' || location.pathname === '/ask-ai') {
    return null;
  }

  const lastResult = loadLastResult();
  const farmerDraft = loadFarmerDraft();
  const farmerProfile = lastResult?.normalizedInput || farmerDraft || null;
  const topRecommendation = lastResult?.recommendations?.[0] || null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-[calc(100vw-2rem)] sm:w-[420px] max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl border-2 border-[#22C55E] bg-white">
          <div className="flex items-center justify-between px-4 py-3 bg-[#166534] text-white rounded-t-xl">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
              <span>Ask Krishi AI (Gemini)</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask Krishi AI chat"
              className="p-1.5 rounded-lg hover:bg-[#14532D]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-2">
            <AskKrishiChat
              farmerProfile={farmerProfile}
              planSummary={lastResult?.farmSummary || ''}
              selectedRecommendation={topRecommendation}
              compact
            />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 bg-[#166534] hover:bg-[#14532D] text-white font-bold px-5 py-3.5 rounded-full shadow-lg border-2 border-[#22C55E] transition-transform hover:scale-[1.02]"
          aria-label="Open Ask Krishi AI chatbot"
        >
          <Bot className="w-5 h-5 text-[#86EFAC]" aria-hidden="true" />
          <span className="text-sm sm:text-base">Ask Krishi AI</span>
        </button>
      )}
    </div>
  );
}
