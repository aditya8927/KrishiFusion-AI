import { Link } from 'react-router-dom';
import {
  Sprout,
  Compass,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Layers,
  ShieldCheck,
  Droplets,
  Globe,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { AGRICULTURAL_KNOWLEDGE } from '../../shared/agriculturalKnowledge';
import AskKrishiChat from '../components/AskKrishiChat';
import { useSeoMeta } from '../utils/useSeoMeta';
import { useLanguage } from '../utils/LanguageContext';

const POPULAR_IDS = [
  'rice-fish-integrated',
  'rice-duck-integrated',
  'maize-beans-intercropping',
  'mustard-beekeeping',
  'sugarcane-potato-intercropping',
  'mango-vegetables-agroforestry',
  'wheat-chickpea-intercropping',
  'vegetable-intercropping-systems',
];

const CATEGORY_STYLE = {
  'Aquaculture integration': {
    strip: 'border-t-4 border-t-[#0284C7]',
    badge: 'bg-sky-100 text-[#0369A1] border-sky-200',
  },
  'Integrated farming': {
    strip: 'border-t-4 border-t-[#16A34A]',
    badge: 'bg-emerald-100 text-[#166534] border-emerald-200',
  },
  Intercropping: {
    strip: 'border-t-4 border-t-[#22C55E]',
    badge: 'bg-[#DCFCE7] text-[#166534] border-green-300',
  },
  'Beekeeping integration': {
    strip: 'border-t-4 border-t-[#D97706]',
    badge: 'bg-amber-100 text-[#92400E] border-amber-200',
  },
  Agroforestry: {
    strip: 'border-t-4 border-t-[#15803D]',
    badge: 'bg-teal-100 text-[#115E59] border-teal-200',
  },
  'Mixed cropping': {
    strip: 'border-t-4 border-t-[#CA8A04]',
    badge: 'bg-yellow-100 text-[#854D0E] border-yellow-200',
  },
  'Sequential cropping': {
    strip: 'border-t-4 border-t-[#059669]',
    badge: 'bg-green-100 text-[#166534] border-green-200',
  },
};

export default function HomePage() {
  const { lang, t } = useLanguage();

  useSeoMeta({
    title: 'Smart Integrated Farming AI Assistant for Bihar Farmers',
    description:
      'Ask KrishiFusion AI about crops, soil, water availability, and integrated farming combinations tailored to your land in Bihar.',
    canonicalPath: '/',
  });

  const popularTechniques = POPULAR_IDS.map((id) =>
    AGRICULTURAL_KNOWLEDGE.find((item) => item.id === id)
  ).filter(Boolean);

  const howSteps = [
    {
      step: '1',
      title: t.home.how1Title,
      description: t.home.how1Desc,
      icon: MessageCircle,
      badgeClass: 'bg-[#166534] text-white',
      cardAccent: 'border-t-4 border-t-[#166534] bg-[#F0FDF4]',
      iconColor: 'text-[#166534]',
    },
    {
      step: '2',
      title: t.home.how2Title,
      description: t.home.how2Desc,
      icon: Sparkles,
      badgeClass: 'bg-[#D97706] text-white',
      cardAccent: 'border-t-4 border-t-[#D97706] bg-amber-50/70',
      iconColor: 'text-[#D97706]',
    },
    {
      step: '3',
      title: t.home.how3Title,
      description: t.home.how3Desc,
      icon: TrendingUp,
      badgeClass: 'bg-[#0284C7] text-white',
      cardAccent: 'border-t-4 border-t-[#0284C7] bg-sky-50/70',
      iconColor: 'text-[#0284C7]',
    },
  ];

  const benefits =
    lang === 'hi'
      ? [
          {
            title: 'ज़मीन का पूरा उपयोग करें',
            text: 'नई ज़मीन खरीदे बिना कतारों के बीच या मेड़ पर दूसरी फसल उगाएं।',
            icon: Layers,
            iconBox: 'bg-[#DCFCE7] text-[#166534]',
          },
          {
            title: 'एक खेत से कई कमाई',
            text: 'अनाज, दाल, सब्ज़ी, मछली या शहद से पूरे साल बेहतर आमदनी पाएं।',
            icon: TrendingUp,
            iconBox: 'bg-amber-100 text-[#B45309]',
          },
          {
            title: 'एक फसल पर निर्भरता कम करें',
            text: 'मौसम या बाज़ार भाव से एक फसल प्रभावित हो तो दूसरी सहारा देती है।',
            icon: ShieldCheck,
            iconBox: 'bg-emerald-100 text-[#15803D]',
          },
          {
            title: 'पानी और खाद बचाएं',
            text: 'दलहन फसलें मिट्टी में प्राकृतिक नाइट्रोजन बढ़ाती हैं और नमी बचाती हैं।',
            icon: Droplets,
            iconBox: 'bg-sky-100 text-[#0369A1]',
          },
          {
            title: 'देश-विदेश की प्रमाणित तकनीक',
            text: 'भारत, चीन, जापान और बांग्लादेश की सफल विधियाँ बिहार के अनुसार।',
            icon: Globe,
            iconBox: 'bg-teal-100 text-[#0F766E]',
          },
          {
            title: 'ईमानदार और व्यावहारिक सलाह',
            text: 'सूखी ज़मीन, बाढ़ या कम बजट में क्या नहीं करना है—यह भी स्पष्ट बताता है।',
            icon: CheckCircle2,
            iconBox: 'bg-lime-100 text-[#3F6212]',
          },
        ]
      : [
          {
            title: 'Use your land better',
            text: 'Grow companion crops between rows or on field bunds without buying more land.',
            icon: Layers,
            iconBox: 'bg-[#DCFCE7] text-[#166534]',
          },
          {
            title: 'Earn from more than one harvest',
            text: 'Combine grains, pulses, vegetables, fish, or honey for steadier cash flow.',
            icon: TrendingUp,
            iconBox: 'bg-amber-100 text-[#B45309]',
          },
          {
            title: 'Lower single-crop risk',
            text: 'If rain or market price hurts one crop, the second activity helps protect income.',
            icon: ShieldCheck,
            iconBox: 'bg-emerald-100 text-[#15803D]',
          },
          {
            title: 'Save water and fertilizer',
            text: 'Legumes enrich soil naturally and mulching reduces water loss.',
            icon: Droplets,
            iconBox: 'bg-sky-100 text-[#0369A1]',
          },
          {
            title: 'Proven global & Indian ideas',
            text: 'Practical ideas from India, China, Japan, and Bangladesh adapted for Bihar.',
            icon: Globe,
            iconBox: 'bg-teal-100 text-[#0F766E]',
          },
          {
            title: 'Honest, practical advice',
            text: 'Clear warnings when a method does not fit dry soil, flooding, or low budgets.',
            icon: CheckCircle2,
            iconBox: 'bg-lime-100 text-[#3F6212]',
          },
        ];

  return (
    <div>
      {/* Main Gemini AI Hero Section */}
      <section className="bg-[#DCFCE7] border-b-2 border-[#86EFAC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-white border border-green-300 text-[#166534] px-3.5 py-1.5 rounded-full text-sm font-bold shadow-xs">
              <Sprout className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
              <span>{t.home.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14532D] leading-tight">
              {t.home.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-[#1F2937] leading-relaxed">
              {t.home.heroSubtitle}
            </p>
          </div>

          <AskKrishiChat />

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/techniques"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F0FDF4] text-[#166534] border-2 border-[#166534] font-bold px-5 py-3 rounded-xl text-sm transition-colors"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>{t.home.browseTechniques}</span>
            </Link>
            <Link
              to="/calculator"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F0FDF4] text-[#166534] border border-green-300 font-bold px-5 py-3 rounded-xl text-sm transition-colors"
            >
              <span>{t.home.openCalculator}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" aria-labelledby="how-heading">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 id="how-heading" className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
            {t.home.howHeading}
          </h2>
          <p className="mt-1.5 text-base text-gray-600">{t.home.howSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {howSteps.map(({ step, title, description, icon: Icon, badgeClass, cardAccent, iconColor }) => (
            <div key={step} className={`kf-card p-6 space-y-3 ${cardAccent}`}>
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-bold text-base ${badgeClass}`}>
                  {step}
                </span>
                <Icon className={`w-6 h-6 ${iconColor}`} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1F2937]">{title}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Farming Combinations */}
      <section className="bg-[#ECFDF5] border-y border-green-200 py-12" aria-labelledby="popular-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 id="popular-heading" className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                {t.home.popularHeading}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-gray-700 max-w-2xl">
                {t.home.popularSub}
              </p>
            </div>
            <Link
              to="/techniques"
              className="inline-flex items-center gap-1.5 text-[#166534] font-bold text-sm hover:underline shrink-0"
            >
              <span>{t.home.seeAllTech}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularTechniques.map((tech) => {
              const style = CATEGORY_STYLE[tech.category] || CATEGORY_STYLE.Intercropping;
              return (
                <article
                  key={tech.id}
                  className={`kf-card p-5 flex flex-col justify-between bg-white ${style.strip}`}
                >
                  <div className="space-y-2.5">
                    <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border ${style.badge}`}>
                      {tech.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#1F2937]">{tech.shortName}</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{tech.shortDescription}</p>
                    <p className="text-xs text-gray-700">
                      <span className="font-bold text-[#166534]">{t.home.benefitLabel}</span>{' '}
                      {tech.benefits[0]}
                    </p>
                    <p className="text-xs text-gray-700">
                      <span className="font-bold text-[#D97706]">{t.home.needsLabel}</span>{' '}
                      {tech.suitableConditions[0]}
                    </p>
                  </div>

                  <Link
                    to={`/techniques/${tech.id}`}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-[#F0FDF4] border border-[#166534] text-[#166534] hover:bg-[#166534] hover:text-white text-sm font-bold transition-colors"
                  >
                    <span>{t.home.learnMore}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" aria-labelledby="benefits-heading">
        <div className="mb-8">
          <h2 id="benefits-heading" className="text-2xl sm:text-3xl font-extrabold text-[#14532D]">
            {t.home.whyHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map(({ title, text, icon: Icon, iconBox }) => (
            <div key={title} className="kf-card p-5 flex items-start gap-3.5 bg-white">
              <span className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 ${iconBox}`}>
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-[#1F2937]">{title}</h3>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-[#166534] border-b-4 border-[#22C55E] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold">{t.home.ctaTitle}</h3>
            <p className="text-green-100 text-sm sm:text-base mt-1">{t.home.ctaSub}</p>
          </div>
          <Link
            to="/ask-ai"
            className="inline-flex items-center gap-2 bg-[#22C55E] text-[#052E16] hover:bg-[#4ADE80] font-bold px-6 py-3.5 rounded-xl text-base shrink-0 transition-colors"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>{t.home.ctaBtn}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
