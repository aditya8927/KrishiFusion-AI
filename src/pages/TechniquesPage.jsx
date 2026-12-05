import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ArrowRight, Globe, Droplets } from 'lucide-react';
import { AGRICULTURAL_KNOWLEDGE, TECHNIQUE_CATEGORIES } from '../../shared/agriculturalKnowledge';
import { useSeoMeta } from '../utils/useSeoMeta';
import { useLanguage } from '../utils/LanguageContext';

export default function TechniquesPage() {
  const { t } = useLanguage();
  useSeoMeta({
    title: 'Farming Techniques Library',
    description:
      'Explore proven integrated farming, intercropping, aquaculture, beekeeping, and agroforestry techniques adapted for Bihar farmers.',
    canonicalPath: '/techniques',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return AGRICULTURAL_KNOWLEDGE.filter((tech) => {
      const catMatch = selectedCategory === 'All' || tech.category === selectedCategory;
      const textMatch =
        !q ||
        tech.name.toLowerCase().includes(q) ||
        tech.shortDescription.toLowerCase().includes(q) ||
        tech.biharRelevance.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[#166534] font-semibold text-sm mb-1">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{t.techniques.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
            {t.techniques.title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 max-w-2xl">
            {t.techniques.subtitle}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" aria-hidden="true" />
          <label htmlFor="technique-search" className="sr-only">
            {t.techniques.searchPlaceholder}
          </label>
          <input
            id="technique-search"
            type="text"
            placeholder={t.techniques.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 pl-10 pr-4 py-2.5 text-sm bg-white"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by farming category">
        {['All', ...TECHNIQUE_CATEGORIES].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
              selectedCategory === category
                ? 'bg-[#166534] text-white border-[#166534]'
                : 'bg-white text-[#1F2937] border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Techniques Grid */}
      {filtered.length === 0 ? (
        <div className="kf-card p-8 text-center text-gray-600">
          No techniques matched your search. Try selecting &ldquo;All&rdquo; categories.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tech) => (
            <article key={tech.id} className="kf-card p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F0FDF4] text-[#166534] border border-green-200">
                    {tech.category}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    {tech.seasons.join(', ')}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#1F2937]">{tech.name}</h2>
                <p className="text-sm text-gray-700 leading-relaxed">{tech.shortDescription}</p>

                <div className="text-xs text-gray-600 space-y-1.5 pt-1">
                  <p className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#166534] shrink-0" aria-hidden="true" />
                    <span>{tech.originRegions[0]}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                    <span>Water need: {tech.waterRequirements.join(' or ')}</span>
                  </p>
                </div>
              </div>

              <Link
                to={`/techniques/${tech.id}`}
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#F0FDF4] hover:bg-[#166534] text-[#166534] hover:text-white border border-green-200 font-semibold text-sm transition-colors"
              >
                <span>{t.techniques.viewGuide}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
