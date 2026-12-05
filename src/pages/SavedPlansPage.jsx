import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, ArrowRight, Sparkles, Calendar } from 'lucide-react';
import { deleteSavedPlan, loadSavedPlans, saveLastResult } from '../utils/storage';
import { useSeoMeta } from '../utils/useSeoMeta';
import { useLanguage } from '../utils/LanguageContext';

export default function SavedPlansPage() {
  const { t } = useLanguage();
  useSeoMeta({
    title: 'Saved Farming Plans',
    description: 'Access your saved KrishiFusion AI farming plans offline anytime.',
    canonicalPath: '/saved-plans',
    noIndex: true,
  });

  const navigate = useNavigate();
  const [plans, setPlans] = useState(() => loadSavedPlans());

  const handleOpen = (entry) => {
    saveLastResult(entry.data);
    navigate('/results', { state: { result: entry.data } });
  };

  const handleDelete = (id) => {
    setPlans(deleteSavedPlan(id));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[#166534] font-semibold text-sm mb-1">
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span>{t.saved.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">{t.saved.title}</h1>
          <p className="text-sm text-gray-600 mt-1">{t.saved.subtitle}</p>
        </div>

        <Link
          to="/ask-ai"
          className="inline-flex items-center gap-2 bg-[#166534] text-white font-semibold px-4 py-2.5 rounded-xl text-sm self-start"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>{t.saved.askBtn}</span>
        </Link>
      </div>

      {plans.length === 0 ? (
        <div className="kf-card p-8 text-center space-y-4">
          <p className="text-base font-semibold text-[#1F2937]">{t.saved.emptyTitle}</p>
          <p className="text-sm text-gray-600">{t.saved.emptyDesc}</p>
          <Link
            to="/ask-ai"
            className="inline-flex items-center gap-2 bg-[#166534] text-white font-semibold px-5 py-3 rounded-xl text-sm"
          >
            <span>{t.saved.askBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {plans.map((entry) => {
            const farmer = entry.data?.normalizedInput || {};
            const topRec = entry.data?.recommendations?.[0];
            return (
              <article key={entry.id} className="kf-card p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{new Date(entry.savedAt).toLocaleDateString('en-IN')}</span>
                    </span>
                    <span
                      className={`font-semibold px-2.5 py-0.5 rounded-full ${
                        entry.data?.isAiGenerated
                          ? 'bg-[#F0FDF4] text-[#166534]'
                          : 'bg-amber-50 text-[#D97706]'
                      }`}
                    >
                      {entry.data?.isAiGenerated ? 'Gemini AI' : 'Offline Advisory'}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#1F2937]">{entry.title}</h2>
                  <p className="text-xs text-gray-600">
                    {farmer.landConversionNote || ''} • {farmer.season || ''} season •{' '}
                    {farmer.waterAvailability || ''} water
                  </p>
                  {topRec?.reason && (
                    <p className="text-sm text-gray-700 line-clamp-2">{topRec.reason}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handleOpen(entry)}
                    className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532d] text-white font-semibold px-4 py-2 rounded-xl text-sm"
                  >
                    <span>Open Plan</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    aria-label={`Delete saved plan ${entry.title}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:bg-red-50 px-3 py-2 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
