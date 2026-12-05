import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sprout, WifiOff, Sparkles, Languages } from 'lucide-react';
import { useOnlineStatus } from '../utils/useOnlineStatus';
import { useLanguage } from '../utils/LanguageContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isOnline = useOnlineStatus();
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/ask-ai', label: t.nav.askAi },
    { to: '/techniques', label: t.nav.techniques },
    { to: '/calculator', label: t.nav.calculator },
    { to: '/saved-plans', label: t.nav.savedPlans },
    { to: '/about', label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#166534] text-white border-b-4 border-[#22C55E] shadow-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-[#166534] focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Skip to main content
      </a>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-white font-extrabold text-lg tracking-tight shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#22C55E] text-[#052E16]">
              <Sprout className="w-5 h-5" aria-hidden="true" />
            </span>
            <span>
              KrishiFusion <span className="text-[#86EFAC]">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#14532D] text-[#86EFAC] font-bold border border-[#22C55E]/40'
                      : 'text-green-50 hover:bg-[#14532D] hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right controls: Language Toggle + Offline warning (only when offline) + CTA */}
          <div className="flex items-center gap-2">
            {!isOnline && (
              <span
                className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-[#92400E]"
                role="status"
                aria-live="polite"
              >
                <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.nav.offline}</span>
              </span>
            )}

            {/* English / Hindi Switcher */}
            <div
              className="inline-flex items-center bg-[#14532D] border border-[#22C55E]/50 rounded-xl p-0.5"
              role="group"
              aria-label="Choose language"
            >
              <Languages className="w-3.5 h-3.5 text-[#86EFAC] ml-2 mr-1 hidden sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  lang === 'en' ? 'bg-[#22C55E] text-[#052E16]' : 'text-green-100 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  lang === 'hi' ? 'bg-[#22C55E] text-[#052E16]' : 'text-green-100 hover:text-white'
                }`}
              >
                हिंदी
              </button>
            </div>

            <Link
              to="/ask-ai"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#4ADE80] text-[#052E16] font-bold text-sm px-4 py-2 rounded-xl transition-colors whitespace-nowrap shadow-sm"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.askAiCta}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl bg-[#14532D] border border-[#22C55E]/40 text-white hover:bg-[#15803D] min-w-[44px] min-h-[44px]"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#22C55E]/30 bg-[#14532D] px-4 py-3 space-y-1.5"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl text-base font-medium ${
                  isActive
                    ? 'bg-[#166534] text-[#86EFAC] font-bold border border-[#22C55E]/40'
                    : 'text-green-50 hover:bg-[#166534]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/ask-ai"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full mt-2 bg-[#22C55E] text-[#052E16] font-bold py-3.5 px-4 rounded-xl text-base"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>{t.nav.askAiCta}</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
