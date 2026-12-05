import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Calculator, Info, ChevronDown, ChevronUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatINR } from '../../shared/landUnits';
import { useSeoMeta } from '../utils/useSeoMeta';
import { useLanguage } from '../utils/LanguageContext';

const PRESETS = [
  {
    id: 'rice-fish',
    label: 'Rice vs Rice + Fish (1 Acre)',
    values: {
      landAreaAcres: 1,
      tradSeedCost: 2500,
      tradFertilizerCost: 4500,
      tradIrrigationCost: 3000,
      tradLabourCost: 7500,
      tradInfraCost: 0,
      tradExtraActivityCost: 0,
      tradOtherExpenses: 1500,
      tradQty: 20,
      tradPrice: 2200,
      intSeedCost: 2400,
      intFertilizerCost: 3500,
      intIrrigationCost: 3200,
      intLabourCost: 9000,
      intInfraCost: 5000,
      intExtraActivityCost: 5500,
      intOtherExpenses: 1800,
      intPrimaryQty: 19,
      intPrimaryPrice: 2200,
      intSecondaryQty: 2.5,
      intSecondaryPrice: 12000,
    },
  },
  {
    id: 'maize-beans',
    label: 'Maize vs Maize + Beans (1 Acre)',
    values: {
      landAreaAcres: 1,
      tradSeedCost: 2200,
      tradFertilizerCost: 4000,
      tradIrrigationCost: 2500,
      tradLabourCost: 6000,
      tradInfraCost: 0,
      tradExtraActivityCost: 0,
      tradOtherExpenses: 1000,
      tradQty: 22,
      tradPrice: 2000,
      intSeedCost: 2200,
      intFertilizerCost: 3400,
      intIrrigationCost: 2500,
      intLabourCost: 7500,
      intInfraCost: 0,
      intExtraActivityCost: 1800,
      intOtherExpenses: 1200,
      intPrimaryQty: 21,
      intPrimaryPrice: 2000,
      intSecondaryQty: 4,
      intSecondaryPrice: 4500,
    },
  },
  {
    id: 'mustard-bees',
    label: 'Mustard vs Mustard + Honeybees (1 Acre)',
    values: {
      landAreaAcres: 1,
      tradSeedCost: 1000,
      tradFertilizerCost: 2800,
      tradIrrigationCost: 1800,
      tradLabourCost: 4500,
      tradInfraCost: 0,
      tradExtraActivityCost: 0,
      tradOtherExpenses: 900,
      tradQty: 7,
      tradPrice: 5400,
      intSeedCost: 1000,
      intFertilizerCost: 2800,
      intIrrigationCost: 1800,
      intLabourCost: 5500,
      intInfraCost: 4000,
      intExtraActivityCost: 4500,
      intOtherExpenses: 1200,
      intPrimaryQty: 7.5,
      intPrimaryPrice: 5400,
      intSecondaryQty: 0.8,
      intSecondaryPrice: 25000,
    },
  },
];

function safeNum(val) {
  const n = Number(val);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function NumberInput({ id, label, value, onChange, step = '100' }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-gray-700 mb-1">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm bg-white"
      />
    </div>
  );
}

export default function CalculatorPage() {
  const { t } = useLanguage();
  useSeoMeta({
    title: 'Profit Calculator',
    description:
      'Compare traditional single-crop farming profit vs integrated farming ROI, net profit, and break-even price in Indian Rupees.',
    canonicalPath: '/calculator',
  });

  const location = useLocation();
  const initialAcres = Number(location.state?.acres) || 1;
  const linkedPlanName = location.state?.recommendation?.name || '';

  const [activePreset, setActivePreset] = useState('rice-fish');
  const [values, setValues] = useState({
    ...PRESETS[0].values,
    landAreaAcres: initialAcres,
  });
  const [showDetailed, setShowDetailed] = useState(false);

  const setField = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setValues({ ...preset.values, landAreaAcres: initialAcres });
  };

  const metrics = useMemo(() => {
    const tradInvestment =
      safeNum(values.tradSeedCost) +
      safeNum(values.tradFertilizerCost) +
      safeNum(values.tradIrrigationCost) +
      safeNum(values.tradLabourCost) +
      safeNum(values.tradInfraCost) +
      safeNum(values.tradExtraActivityCost) +
      safeNum(values.tradOtherExpenses);

    const tradRevenue = safeNum(values.tradQty) * safeNum(values.tradPrice);
    const tradProfit = tradRevenue - tradInvestment;
    const tradRoi = tradInvestment > 0 ? (tradProfit / tradInvestment) * 100 : null;
    const tradBreakEven = safeNum(values.tradQty) > 0 ? tradInvestment / safeNum(values.tradQty) : null;

    const intInvestment =
      safeNum(values.intSeedCost) +
      safeNum(values.intFertilizerCost) +
      safeNum(values.intIrrigationCost) +
      safeNum(values.intLabourCost) +
      safeNum(values.intInfraCost) +
      safeNum(values.intExtraActivityCost) +
      safeNum(values.intOtherExpenses);

    const intRevenue =
      safeNum(values.intPrimaryQty) * safeNum(values.intPrimaryPrice) +
      safeNum(values.intSecondaryQty) * safeNum(values.intSecondaryPrice);
    const intProfit = intRevenue - intInvestment;
    const intRoi = intInvestment > 0 ? (intProfit / intInvestment) * 100 : null;

    const netPrimaryCost = Math.max(
      0,
      intInvestment - safeNum(values.intSecondaryQty) * safeNum(values.intSecondaryPrice)
    );
    const intBreakEvenPrimary =
      safeNum(values.intPrimaryQty) > 0 ? netPrimaryCost / safeNum(values.intPrimaryQty) : null;

    return {
      tradInvestment,
      tradRevenue,
      tradProfit,
      tradRoi,
      tradBreakEven,
      intInvestment,
      intRevenue,
      intProfit,
      intRoi,
      intBreakEvenPrimary,
      additionalIncome: intProfit - tradProfit,
      investmentDifference: intInvestment - tradInvestment,
    };
  }, [values]);

  const chartData = [
    { name: 'Investment', Traditional: metrics.tradInvestment, Integrated: metrics.intInvestment },
    { name: 'Revenue', Traditional: metrics.tradRevenue, Integrated: metrics.intRevenue },
    { name: 'Net Profit', Traditional: metrics.tradProfit, Integrated: metrics.intProfit },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 text-[#166534] font-semibold text-sm mb-1">
          <Calculator className="w-4 h-4" aria-hidden="true" />
          <span>{t.calculator.badge}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
          {t.calculator.title}
        </h1>
        {linkedPlanName && (
          <p className="text-sm text-[#166534] font-semibold mt-1">Plan: {linkedPlanName}</p>
        )}
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
              activePreset === p.id
                ? 'bg-[#166534] text-white border-[#166534]'
                : 'bg-white text-[#1F2937] border-gray-300 hover:bg-gray-50'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Illustrative Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#92400E]">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#D97706]" aria-hidden="true" />
        <p>{t.calculator.notice}</p>
      </div>

      {/* Key Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="kf-card p-5 bg-amber-50/70 border-amber-200">
          <p className="text-xs font-semibold text-[#92400E]">{t.calculator.singleProfit}</p>
          <p className="text-2xl font-extrabold text-[#1F2937] mt-1">{formatINR(metrics.tradProfit)}</p>
          <p className="text-xs text-gray-700 mt-1">
            ROI: {metrics.tradRoi !== null ? `${metrics.tradRoi.toFixed(0)}%` : 'N/A'} • Break-even:{' '}
            {metrics.tradBreakEven !== null ? `${formatINR(metrics.tradBreakEven)}/unit` : 'N/A'}
          </p>
        </div>

        <div className="kf-card p-5 bg-[#DCFCE7] border-green-300">
          <p className="text-xs text-[#166534] font-bold">{t.calculator.intProfit}</p>
          <p className="text-2xl font-extrabold text-[#14532D] mt-1">{formatINR(metrics.intProfit)}</p>
          <p className="text-xs text-[#166534] mt-1">
            ROI: {metrics.intRoi !== null ? `${metrics.intRoi.toFixed(0)}%` : 'N/A'} • Break-even:{' '}
            {metrics.intBreakEvenPrimary !== null
              ? `${formatINR(metrics.intBreakEvenPrimary)}/unit`
              : 'N/A'}
          </p>
        </div>

        <div className="rounded-2xl p-5 bg-[#166534] text-white border-b-4 border-[#22C55E] shadow-sm">
          <p className="text-xs text-green-100 font-semibold">{t.calculator.extraProfit}</p>
          <p className="text-2xl font-extrabold mt-1">
            {metrics.additionalIncome >= 0 ? '+' : ''}
            {formatINR(metrics.additionalIncome)}
          </p>
          <p className="text-xs text-green-100 mt-1">
            Extra cost needed: {metrics.investmentDifference >= 0 ? '+' : ''}
            {formatINR(metrics.investmentDifference)}
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="kf-card p-5">
        <h2 className="text-base font-bold text-[#14532D] mb-3">Visual Comparison (₹)</h2>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: 8, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D1FAE5" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#1F2937' }} />
              <YAxis tick={{ fontSize: 12, fill: '#1F2937' }} />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Legend />
              <Bar dataKey="Traditional" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Integrated" fill="#16A34A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Toggle Detailed Inputs */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1F2937]">Adjust Your Numbers</h2>
        <button
          type="button"
          onClick={() => setShowDetailed((v) => !v)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] hover:underline"
        >
          {showDetailed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <span>{showDetailed ? 'Use Simple View' : 'Edit Full Cost Breakdown'}</span>
        </button>
      </div>

      {/* Clean Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traditional Column */}
        <section className="kf-card p-5 space-y-4">
          <h3 className="text-base font-bold text-[#1F2937]">1. Traditional Single Crop</h3>
          <div className="grid grid-cols-2 gap-3">
            <NumberInput id="trad-seed" label="Seeds (₹)" value={values.tradSeedCost} onChange={(v) => setField('tradSeedCost', v)} />
            <NumberInput id="trad-fert" label="Fertilizer (₹)" value={values.tradFertilizerCost} onChange={(v) => setField('tradFertilizerCost', v)} />
            <NumberInput id="trad-lab" label="Labour (₹)" value={values.tradLabourCost} onChange={(v) => setField('tradLabourCost', v)} />
            <NumberInput id="trad-irr" label="Irrigation (₹)" value={values.tradIrrigationCost} onChange={(v) => setField('tradIrrigationCost', v)} />
            {showDetailed && (
              <>
                <NumberInput id="trad-infra" label="Bund / Infra (₹)" value={values.tradInfraCost} onChange={(v) => setField('tradInfraCost', v)} />
                <NumberInput id="trad-other" label="Other Costs (₹)" value={values.tradOtherExpenses} onChange={(v) => setField('tradOtherExpenses', v)} />
              </>
            )}
            <NumberInput id="trad-qty" label="Expected Yield (Units)" value={values.tradQty} onChange={(v) => setField('tradQty', v)} step="0.5" />
            <NumberInput id="trad-price" label="Selling Price (₹/Unit)" value={values.tradPrice} onChange={(v) => setField('tradPrice', v)} step="50" />
          </div>
          <p className="text-xs font-semibold text-gray-600 bg-[#FAFAF7] p-3 rounded-xl flex justify-between">
            <span>Cost: {formatINR(metrics.tradInvestment)}</span>
            <span>Sales: {formatINR(metrics.tradRevenue)}</span>
          </p>
        </section>

        {/* Integrated Column */}
        <section className="kf-card p-5 space-y-4 border-green-200">
          <h3 className="text-base font-bold text-[#166534]">2. Integrated Farming</h3>
          <div className="grid grid-cols-2 gap-3">
            <NumberInput id="int-seed" label="Main Seeds (₹)" value={values.intSeedCost} onChange={(v) => setField('intSeedCost', v)} />
            <NumberInput id="int-extra" label="Fish / Bean / Bee Cost (₹)" value={values.intExtraActivityCost} onChange={(v) => setField('intExtraActivityCost', v)} />
            <NumberInput id="int-infra" label="Bund / Trench / Hive Box (₹)" value={values.intInfraCost} onChange={(v) => setField('intInfraCost', v)} />
            <NumberInput id="int-lab" label="Labour (₹)" value={values.intLabourCost} onChange={(v) => setField('intLabourCost', v)} />
            {showDetailed && (
              <>
                <NumberInput id="int-fert" label="Fertilizer & Manure (₹)" value={values.intFertilizerCost} onChange={(v) => setField('intFertilizerCost', v)} />
                <NumberInput id="int-irr" label="Irrigation (₹)" value={values.intIrrigationCost} onChange={(v) => setField('intIrrigationCost', v)} />
                <NumberInput id="int-other" label="Other Costs (₹)" value={values.intOtherExpenses} onChange={(v) => setField('intOtherExpenses', v)} />
              </>
            )}
            <NumberInput id="int-p-qty" label="Main Crop Yield" value={values.intPrimaryQty} onChange={(v) => setField('intPrimaryQty', v)} step="0.5" />
            <NumberInput id="int-p-price" label="Main Crop Price (₹)" value={values.intPrimaryPrice} onChange={(v) => setField('intPrimaryPrice', v)} step="50" />
            <NumberInput id="int-s-qty" label="2nd Harvest Yield" value={values.intSecondaryQty} onChange={(v) => setField('intSecondaryQty', v)} step="0.5" />
            <NumberInput id="int-s-price" label="2nd Harvest Price (₹)" value={values.intSecondaryPrice} onChange={(v) => setField('intSecondaryPrice', v)} step="100" />
          </div>
          <p className="text-xs font-semibold text-[#166534] bg-[#F0FDF4] p-3 rounded-xl flex justify-between">
            <span>Cost: {formatINR(metrics.intInvestment)}</span>
            <span>Sales: {formatINR(metrics.intRevenue)}</span>
          </p>
        </section>
      </div>
    </div>
  );
}
