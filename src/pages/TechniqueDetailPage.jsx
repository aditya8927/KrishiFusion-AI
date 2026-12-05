import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  MapPin,
  Sparkles,
  Globe,
} from 'lucide-react';
import { AGRICULTURAL_KNOWLEDGE } from '../../shared/agriculturalKnowledge';
import { useSeoMeta } from '../utils/useSeoMeta';

export default function TechniqueDetailPage() {
  const { id } = useParams();
  const tech = AGRICULTURAL_KNOWLEDGE.find((item) => item.id === id);

  useSeoMeta({
    title: tech ? tech.name : 'Technique Not Found',
    description: tech?.shortDescription || 'Farming technique details on KrishiFusion AI.',
    canonicalPath: `/techniques/${id}`,
  });

  if (!tech) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1F2937]">Technique Not Found</h1>
        <Link
          to="/techniques"
          className="inline-flex items-center gap-2 bg-[#166534] text-white px-5 py-3 rounded-xl font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Techniques Library</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <Link
        to="/techniques"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>All Farming Techniques</span>
      </Link>

      <article className="kf-card p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-gray-100 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F0FDF4] text-[#166534] border border-green-200">
              {tech.category}
            </span>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">
              Seasons: {tech.seasons.join(', ')}
            </span>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-[#0369A1]">
              Water: {tech.waterRequirements.join(' / ')}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] pt-1">{tech.name}</h1>
          <p className="text-sm text-gray-600 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#166534] shrink-0" aria-hidden="true" />
            <span>Practiced in: {tech.originRegions.join(' • ')}</span>
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#1F2937]">Overview</h2>
          <p className="text-base text-gray-700 leading-relaxed">{tech.description}</p>
          <p className="text-xs font-medium text-[#166534] bg-[#F0FDF4] border border-green-200 rounded-xl px-3.5 py-2.5">
            Practice status: {tech.practiceStatus}
          </p>
        </section>

        <section className="bg-[#FAFAF7] border border-gray-200 rounded-xl p-4 space-y-1.5">
          <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#166534]" aria-hidden="true" />
            <span>Relevance to Bihar</span>
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">{tech.biharRelevance}</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="bg-[#F0FDF4] border border-green-200 rounded-xl p-4 space-y-2">
            <h2 className="text-base font-bold text-[#166534] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Suitable Conditions</span>
            </h2>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1.5">
              {tech.suitableConditions.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>

          <section className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
            <h2 className="text-base font-bold text-[#D97706] flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              <span>Limitations & When Not to Use</span>
            </h2>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1.5">
              {tech.limitations.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#1F2937]">Potential Benefits</h2>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1.5">
            {tech.benefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#1F2937]">Implementation Overview</h2>
          <ol className="list-decimal pl-5 text-sm text-gray-700 space-y-2">
            {tech.implementationOverview.map((step, i) => (
              <li key={i} className="leading-relaxed">{step}</li>
            ))}
          </ol>
        </section>

        {tech.references?.length > 0 && (
          <section className="pt-4 border-t border-gray-100 space-y-2">
            <h2 className="text-sm font-bold text-[#1F2937] uppercase tracking-wide">
              Agricultural References
            </h2>
            <ul className="space-y-1.5">
              {tech.references.map((ref) => (
                <li key={ref.id}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#166534] hover:underline"
                  >
                    <span>{ref.title}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="pt-2">
          <Link
            to="/ask-ai"
            className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#14532d] text-white font-semibold px-6 py-3 rounded-xl text-sm"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Ask Krishi AI if this suits your farm</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
