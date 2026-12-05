import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, BookOpen, Cpu, CloudSun, WifiOff, ArrowRight } from 'lucide-react';
import { useSeoMeta } from '../utils/useSeoMeta';
import { useLanguage } from '../utils/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();
  useSeoMeta({
    title: 'About KrishiFusion AI',
    description:
      'Learn how KrishiFusion AI combines curated Bihar agricultural practices, Open-Meteo weather data, and Google Gemini AI to help smallholders diversify farm income.',
    canonicalPath: '/about',
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="kf-card p-6 sm:p-8 bg-[#F0FDF4] border-green-200">
        <div className="inline-flex items-center gap-2 text-[#166534] font-semibold text-sm mb-2">
          <Sprout className="w-4 h-4" aria-hidden="true" />
          <span>{t.about.badge}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2937] mb-3">
          {t.about.title}
        </h1>
        <p className="text-base text-gray-700 leading-relaxed">
          Most small and medium-scale farmers in Bihar cultivate small landholdings and depend on
          one main crop per season. KrishiFusion AI helps farmers evaluate practical intercropping,
          mixed cropping, aquaculture, beekeeping, and orchard integration models that match their
          exact water, soil, drainage, and budget conditions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="kf-card p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534] font-bold text-lg">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <h2>Knowledge-Grounded Recommendations</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Rather than guessing from generic global advice, KrishiFusion AI pairs Google Gemini
            models with a curated dataset grounded in ICAR, Krishi Vigyan Kendra (KVK), Bihar
            Agricultural University (BAU Sabour), and FAO farming practices.
          </p>
        </div>

        <div className="kf-card p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534] font-bold text-lg">
            <CloudSun className="w-5 h-5" aria-hidden="true" />
            <h2>Live Weather Context</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Uses Open-Meteo 7-day temperature and rainfall forecasts (using district coordinates or
            optional device location) so field guidance accounts for short-term rain or heat alongside
            Bihar’s Kharif, Rabi, and Zaid seasons.
          </p>
        </div>

        <div className="kf-card p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534] font-bold text-lg">
            <WifiOff className="w-5 h-5" aria-hidden="true" />
            <h2>Built for Low-Connectivity Rural Areas</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Works as a Progressive Web App (PWA). Farmers can open saved plans, browse the full
            agricultural techniques library, and run the profit calculator even without internet.
          </p>
        </div>

        <div className="kf-card p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534] font-bold text-lg">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <h2>Privacy & Safety First</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            No login or account required. Farm details and saved plans stay in your browser’s local
            storage. The AI refuses to recommend unsafe chemical mixtures or guarantee harvests, and
            explains clearly when single-crop farming is safer than complex integration.
          </p>
        </div>
      </div>

      <div className="kf-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Cpu className="w-6 h-6 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-bold text-[#1F2937]">Ready to ask a farming question?</h2>
            <p className="text-sm text-gray-600">
              Chat with Ask Krishi AI or compare costs in the Profit Calculator.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link
            to="/ask-ai"
            className="inline-flex items-center gap-1.5 bg-[#166534] text-white font-semibold px-4 py-2.5 rounded-xl text-sm"
          >
            <span>Ask Krishi AI</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/calculator"
            className="inline-flex items-center gap-1.5 border border-gray-300 text-[#1F2937] font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-gray-50"
          >
            <span>Profit Calculator</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
