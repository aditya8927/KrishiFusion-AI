import { Link } from 'react-router-dom';
import { Sprout, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../utils/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#ECFDF5] border-t-2 border-[#86EFAC] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project info */}
          <div>
            <div className="flex items-center gap-2 text-[#166534] font-bold text-lg mb-2">
              <Sprout className="w-5 h-5" aria-hidden="true" />
              <span>KrishiFusion AI</span>
            </div>
            <p className="text-sm font-medium text-[#166534] mb-2">{t.home.tagline}</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t.home.heroSubtitle}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h2 className="text-sm font-semibold text-[#1F2937] uppercase tracking-wide mb-3">
              {t.footer.pagesTitle}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-600 hover:text-[#166534] underline-offset-4 hover:underline">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/ask-ai" className="text-gray-600 hover:text-[#166534] underline-offset-4 hover:underline">
                  {t.nav.askAi}
                </Link>
              </li>
              <li>
                <Link to="/techniques" className="text-gray-600 hover:text-[#166534] underline-offset-4 hover:underline">
                  {t.nav.techniques}
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="text-gray-600 hover:text-[#166534] underline-offset-4 hover:underline">
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link to="/saved-plans" className="text-gray-600 hover:text-[#166534] underline-offset-4 hover:underline">
                  {t.nav.savedPlans}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-[#166534] underline-offset-4 hover:underline">
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Agricultural Advisory Disclaimer */}
          <div className="bg-white border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2 text-[#D97706] font-semibold text-sm mb-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.footer.disclaimerTitle}</span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">{t.footer.disclaimerText}</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-green-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} KrishiFusion AI. {t.footer.copyright}</p>
          <p>{t.footer.offlineReady}</p>
        </div>
      </div>
    </footer>
  );
}
