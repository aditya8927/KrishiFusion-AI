import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Bookmark,
  CloudSun,
  Calculator,
  HelpCircle,
  ShieldAlert,
  Clock,
  Droplets,
  Users,
  XCircle,
  ArrowRight,
  Info,
  Map,
  ListChecks,
  MessageCircle,
} from 'lucide-react';
import { formatINR, formatINRRange } from '../../shared/landUnits';
import { loadLastResult, savePlanToStorage } from '../utils/storage';
import { useSeoMeta } from '../utils/useSeoMeta';
import FieldVisualizerSVG from '../components/FieldVisualizerSVG';
import AskKrishiChat from '../components/AskKrishiChat';

function SuitabilityBadge({ level }) {
  const normalized = (level || 'Moderate').toLowerCase();
  if (normalized === 'high') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#F0FDF4] text-[#166534] border border-green-300">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Best Match (High)</span>
      </span>
    );
  }
  if (normalized === 'low') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-[#DC2626] border border-red-200">
        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Low Suitability</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-[#D97706] border border-amber-200">
      <Info className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Moderate Fit</span>
    </span>
  );
}

function RiskSeverityBadge({ severity }) {
  const s = (severity || 'Moderate').toLowerCase();
  if (s === 'high') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200">
        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
        <span>High Risk</span>
      </span>
    );
  }
  if (s === 'low') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#166534] bg-[#F0FDF4] px-2.5 py-0.5 rounded-full border border-green-200">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Low Risk</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Moderate Risk</span>
    </span>
  );
}

const VIEW_TABS = [
  { id: 'overview', label: 'Field Map & Overview', icon: Map },
  { id: 'steps', label: 'Steps & Timeline', icon: ListChecks },
  { id: 'risks', label: 'Risks & Weather', icon: ShieldAlert },
  { id: 'chat', label: 'Ask Krishi AI', icon: MessageCircle },
];

export default function ResultsPage() {
  useSeoMeta({
    title: 'Your Farming Plan',
    description: 'Personalized integrated farming recommendations from KrishiFusion AI.',
    canonicalPath: '/results',
    noIndex: true,
  });

  const location = useLocation();
  const result = location.state?.result || loadLastResult();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [savedToast, setSavedToast] = useState(false);

  if (!result || !Array.isArray(result.recommendations) || result.recommendations.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1F2937]">No Farming Plan Yet</h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Ask Krishi AI for a personalized crop suggestion, or open a saved plan offline.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Link
            to="/ask-ai"
            className="inline-flex items-center justify-center gap-2 bg-[#166534] text-white font-semibold px-5 py-3 rounded-xl"
          >
            <span>Open Ask Krishi AI</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/saved-plans"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 text-[#1F2937] font-semibold px-5 py-3 rounded-xl"
          >
            <span>Saved Plans</span>
          </Link>
        </div>
      </div>
    );
  }

  const recommendations = result.recommendations;
  const activeRec = recommendations[selectedIdx] || recommendations[0];
  const farmer = result.normalizedInput || {};
  const weather = result.weather || {};

  const handleSaveOffline = () => {
    savePlanToStorage(result);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Status & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            {result.isAiGenerated ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#F0FDF4] text-[#166534] border border-green-300">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Gemini AI Plan</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-[#D97706] border border-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Offline Rule-Based Advisory (Non-AI)</span>
              </span>
            )}
            <span className="text-xs text-gray-500">
              {farmer.district}, {farmer.state} • {farmer.landConversionNote}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
            Recommended Plan for Your Farm
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleSaveOffline}
            className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#14532d] text-white font-semibold px-4 py-2.5 rounded-xl text-sm"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span>{savedToast ? 'Saved!' : 'Save Offline'}</span>
          </button>
          <Link
            to="/calculator"
            state={{ recommendation: activeRec, acres: farmer.normalizedAcres || 1 }}
            className="inline-flex items-center gap-2 bg-white border border-[#166534] text-[#166534] hover:bg-[#F0FDF4] font-semibold px-4 py-2.5 rounded-xl text-sm"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <span>Profit Calculator</span>
          </Link>
        </div>
      </div>

      {/* Fallback Notice when offline/no API key */}
      {!result.isAiGenerated && (
        <div role="alert" className="bg-amber-50 border border-amber-300 rounded-2xl p-4 text-sm text-[#92400E] flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#D97706]" aria-hidden="true" />
          <p>
            <strong>Offline non-AI mode:</strong> {result.fallbackReason} Showing curated rule-based
            guidance from our local Bihar dataset.
          </p>
        </div>
      )}

      {/* Clarification Questions (if soil/drainage unknown) */}
      {Array.isArray(result.clarificationQuestions) && result.clarificationQuestions.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-1.5">
          <p className="font-bold text-sm text-[#D97706] flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Check these details before starting:</span>
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-800 space-y-1">
            {result.clarificationQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Option Selector (if 2-3 ranked options) */}
      {recommendations.length > 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Recommended farming options">
          {recommendations.map((rec, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={selectedIdx === idx}
              onClick={() => setSelectedIdx(idx)}
              className={`text-left p-4 rounded-2xl border transition-colors ${
                selectedIdx === idx
                  ? 'bg-[#F0FDF4] border-[#166534] ring-2 ring-[#166534]/20'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
                {idx === 0 ? 'Best Option' : `Alternative ${idx}`}
              </span>
              <p className="font-bold text-[#1F2937] text-base mt-0.5">{rec.name}</p>
              <p className="text-xs text-[#166534] font-semibold mt-1">{rec.suitability} Fit</p>
            </button>
          ))}
        </div>
      )}

      {/* Active Recommendation Hero Summary Card */}
      <section className="kf-card p-5 sm:p-7 space-y-5 border-l-4 border-l-[#22C55E] bg-white">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wide text-[#166534] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
              {activeRec.technique}
            </span>
            <h2 className="text-2xl font-extrabold text-[#14532D] mt-1">{activeRec.name}</h2>
          </div>
          <SuitabilityBadge level={activeRec.suitability} />
        </div>

        <p className="text-base text-gray-700 leading-relaxed">{activeRec.reason}</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
            <p className="text-xs font-semibold text-[#92400E]">Est. Investment</p>
            <p className="text-sm sm:text-base font-bold text-[#1F2937] mt-0.5">
              {formatINRRange(
                activeRec.financialEstimate?.investmentMin,
                activeRec.financialEstimate?.investmentMax
              )}
            </p>
          </div>
          <div className="bg-[#DCFCE7] border border-green-300 rounded-xl p-3.5">
            <p className="text-xs font-semibold text-[#166534]">Est. Gross Income</p>
            <p className="text-sm sm:text-base font-bold text-[#14532D] mt-0.5">
              {formatINRRange(
                activeRec.financialEstimate?.revenueMin,
                activeRec.financialEstimate?.revenueMax
              )}
            </p>
          </div>
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5">
            <p className="text-xs font-semibold text-[#0369A1] flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
              <span>Water Need</span>
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#1F2937] mt-0.5">
              {activeRec.waterRequirement}
            </p>
          </div>
          <div className="bg-[#F0FDF4] border border-green-200 rounded-xl p-3.5">
            <p className="text-xs font-semibold text-[#166534] flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
              <span>Labour Need</span>
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#1F2937] mt-0.5">
              {activeRec.labourRequirement}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Section Tabs so mobile screens stay uncluttered */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Plan details">
        {VIEW_TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === id
                ? 'bg-[#166534] text-white border-[#166534]'
                : 'bg-white text-[#1F2937] border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & FIELD MAP */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <FieldVisualizerSVG recommendation={activeRec} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#F0FDF4] border border-green-200 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-sm text-[#166534]">Why This Helps</h3>
              <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1.5">
                {activeRec.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-sm text-[#1F2937]">What Your Land Needs</h3>
              <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1.5">
                {activeRec.requiredConditions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-sm text-[#D97706]">When Not to Use</h3>
              <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1.5">
                {activeRec.unsuitableConditions.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Farm Profile Quick Recap */}
          <div className="kf-card p-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-gray-500 block">Soil</span>
              <strong className="text-[#1F2937]">{farmer.soilType || 'Unknown'}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Season</span>
              <strong className="text-[#1F2937]">{farmer.season}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Water</span>
              <strong className="text-[#1F2937] capitalize">{farmer.waterAvailability}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Budget</span>
              <strong className="text-[#1F2937]">
                {farmer.budgetINR !== null && farmer.budgetINR !== undefined
                  ? formatINR(farmer.budgetINR)
                  : 'Not set'}
              </strong>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STEPS & TIMELINE */}
      {activeTab === 'steps' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="kf-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#166534] flex items-center gap-2">
              <Clock className="w-5 h-5" aria-hidden="true" />
              <span>Season Timeline</span>
            </h2>
            <ol className="space-y-3 border-l-2 border-green-200 pl-4 ml-2">
              {(activeRec.timeline || []).map((stepItem, i) => (
                <li key={i} className="relative">
                  <span
                    className="absolute -left-[23px] top-1.5 w-3 h-3 rounded-full bg-[#166534]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-bold text-[#166534] uppercase">{stepItem.period}</p>
                  <p className="text-sm text-[#1F2937]">{stepItem.activity}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="kf-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#1F2937]">Step-by-Step Guide</h2>
            <ol className="space-y-2.5 text-sm text-gray-700 list-decimal pl-5">
              {(activeRec.implementationSteps || []).map((st, i) => (
                <li key={i} className="leading-relaxed">{st}</li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {/* TAB 3: RISKS & WEATHER */}
      {activeTab === 'risks' && (
        <div className="space-y-6">
          {/* Weather Box */}
          <div className="kf-card p-5 bg-[#F0FDF4] border-green-200 space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-bold text-base text-[#166534] flex items-center gap-2">
                <CloudSun className="w-5 h-5" aria-hidden="true" />
                <span>7-Day Local Weather ({farmer.district})</span>
              </h2>
              {weather.fetchedAt && (
                <span className="text-xs text-gray-600">
                  Updated: {new Date(weather.fetchedAt).toLocaleString('en-IN')}
                </span>
              )}
            </div>
            {weather.available ? (
              <p className="text-sm text-gray-800">
                <strong>{weather.currentTemperatureC}°C</strong> ({weather.condition}) • Next 7 days
                forecast rain: <strong>{weather.forecast7DayRainMm} mm</strong>. {weather.outlook}
              </p>
            ) : (
              <p className="text-sm text-gray-700">
                Weather data unavailable right now ({weather.reason}). Using your entered season and
                water availability.
              </p>
            )}
          </div>

          {/* Risk Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(activeRec.risks || []).map((r, idx) => (
              <div key={idx} className="kf-card p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[#1F2937]">{r.risk}</h3>
                  <RiskSeverityBadge severity={r.severity} />
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <span className="font-semibold text-[#166534]">What to do: </span>
                  {r.mitigation}
                </p>
              </div>
            ))}
          </div>

          {/* Rejected Alternatives */}
          {Array.isArray(result.rejectedAlternatives) && result.rejectedAlternatives.length > 0 && (
            <div className="kf-card p-5 space-y-2">
              <h3 className="font-bold text-sm text-[#1F2937] flex items-center gap-2">
                <XCircle className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                <span>Why Other Options Were Skipped</span>
              </h3>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {result.rejectedAlternatives.map((rej, i) => (
                  <li key={i}>{rej}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: ASK KRISHI AI */}
      {activeTab === 'chat' && (
        <AskKrishiChat
          farmerProfile={farmer}
          planSummary={result.farmSummary}
          selectedRecommendation={activeRec}
        />
      )}

      {/* Compact Disclaimer */}
      <p className="text-xs text-gray-600 bg-white border border-gray-200 rounded-xl p-4">
        {result.disclaimer}
      </p>
    </div>
  );
}
