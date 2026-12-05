import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Droplets,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  LocateFixed,
  WifiOff,
  AlertCircle,
  Loader2,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { BIHAR_DISTRICTS } from '../../shared/biharDistricts';
import { normalizeLandToAcres } from '../../shared/landUnits';
import { loadFarmerDraft, saveFarmerDraft, saveLastResult } from '../utils/storage';
import { useOnlineStatus } from '../utils/useOnlineStatus';
import { useSeoMeta } from '../utils/useSeoMeta';

const POPULAR_DISTRICTS = ['Patna', 'Darbhanga', 'Muzaffarpur', 'Gaya', 'Purnia', 'Bhagalpur'];

const OBJECTIVE_OPTIONS = [
  'Increase income',
  'Reduce investment',
  'Reduce water consumption',
  'Improve soil health',
  'Reduce farming risks',
  'Grow multiple crops',
  'Explore fish farming',
  'Explore livestock integration',
  'Explore beekeeping',
  'Achieve faster returns',
];

const LOADING_MESSAGES = [
  'Analyzing farm conditions...',
  'Checking crop compatibility...',
  'Evaluating farming techniques...',
  'Preparing your personalized plan...',
];

const INITIAL_FORM = {
  state: 'Bihar',
  district: 'Patna',
  village: '',
  lat: null,
  lon: null,
  landArea: '1',
  landUnit: 'acres',
  bighaToAcre: '0.625',
  soilType: "I don't know",
  currentCrop: 'None',
  landType: 'flat',
  drainage: 'Moderate',
  seasonalFlooding: 'no',
  waterAvailability: 'medium',
  irrigationSource: 'Tube-well / Borewell',
  season: 'Kharif',
  budgetINR: '15000',
  labourAvailability: 'Moderate (family + occasional hired)',
  farmingExperience: 'Intermediate',
  equipment: '',
  objectives: ['Increase income', 'Reduce farming risks'],
  additionalNotes: '',
};

const STEP_TITLES = [
  'Where is your farm?',
  'Tell us about your land',
  'Water, season & budget',
  'What are your main goals?',
  'Review & get your plan',
];

export default function PlannerPage() {
  useSeoMeta({
    title: 'AI Farm Planner',
    description:
      'Enter your Bihar district, land size, water availability, season, and budget to receive a personalized AI integrated farming plan.',
    canonicalPath: '/planner',
  });

  const navigate = useNavigate();
  const isOnline = useOnlineStatus();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(() => ({ ...INITIAL_FORM, ...(loadFarmerDraft() || {}) }));
  const [districtSearch, setDistrictSearch] = useState('');
  const [gpsStatus, setGpsStatus] = useState('');
  const [showMoreLand, setShowMoreLand] = useState(false);
  const [showMoreResources, setShowMoreResources] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    saveFarmerDraft(form);
  }, [form]);

  useEffect(() => {
    if (!isSubmitting) return;
    const timer = setInterval(() => {
      setLoadingMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isSubmitting]);

  const filteredDistricts = useMemo(() => {
    const q = districtSearch.trim().toLowerCase();
    if (!q) return BIHAR_DISTRICTS;
    return BIHAR_DISTRICTS.filter(
      (d) => d.name.toLowerCase().includes(q) || d.zone.toLowerCase().includes(q)
    );
  }, [districtSearch]);

  const normalizedLandPreview = useMemo(() => {
    return normalizeLandToAcres(
      form.landArea,
      form.landUnit,
      Number(form.bighaToAcre) || 0.625
    );
  }, [form.landArea, form.landUnit, form.bighaToAcre]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleObjective = (obj) => {
    setForm((prev) => {
      const exists = prev.objectives.includes(obj);
      return {
        ...prev,
        objectives: exists
          ? prev.objectives.filter((item) => item !== obj)
          : [...prev.objectives, obj],
      };
    });
  };

  const handleRequestGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('GPS is not supported on this device. Using your selected district.');
      return;
    }
    setGpsStatus('Checking location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          lat: Number(pos.coords.latitude.toFixed(4)),
          lon: Number(pos.coords.longitude.toFixed(4)),
        }));
        setGpsStatus('Location saved for local weather.');
      },
      () => {
        setForm((prev) => ({ ...prev, lat: null, lon: null }));
        setGpsStatus('Location skipped. Using your selected Bihar district.');
      },
      { timeout: 8000 }
    );
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1 && !form.district.trim()) {
      nextErrors.district = 'Please select your district.';
    }
    if (targetStep === 2) {
      const areaNum = Number(form.landArea);
      if (!Number.isFinite(areaNum) || areaNum <= 0) {
        nextErrors.landArea = 'Enter a land area greater than 0.';
      }
      if (form.landUnit === 'bigha') {
        const bighaFactor = Number(form.bighaToAcre);
        if (!Number.isFinite(bighaFactor) || bighaFactor < 0.1 || bighaFactor > 2.5) {
          nextErrors.bighaToAcre = 'Enter local bigha size in acres (0.1 to 2.5).';
        }
      }
    }
    if (targetStep === 3 && form.budgetINR !== '' && (Number(form.budgetINR) < 0 || Number.isNaN(Number(form.budgetINR)))) {
      nextErrors.budgetINR = 'Budget cannot be negative.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;
    if (!isOnline) {
      setSubmitError(
        'You are offline. New Gemini AI recommendations need an internet connection. You can still view Saved Plans.'
      );
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);
    setLoadingMsgIdx(0);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          landArea: Number(form.landArea),
          bighaToAcre: form.landUnit === 'bigha' ? Number(form.bighaToAcre) : null,
          budgetINR: form.budgetINR === '' ? null : Number(form.budgetINR),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.details?.join(' ') || data.error || 'Could not generate farming plan.');
      }

      saveLastResult(data);
      navigate('/results', { state: { result: data } });
    } catch (err) {
      setSubmitError(err.message || 'Could not reach server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Clean Progress Header */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold text-[#166534]">Step {step} of 5</span>
          <span className="text-gray-500 font-medium">{STEP_TITLES[step - 1]}</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={5}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                if (n < step || validateStep(step)) setStep(n);
              }}
              aria-label={`Go to step ${n}: ${STEP_TITLES[n - 1]}`}
              className={`h-2.5 rounded-full transition-colors ${
                n <= step ? 'bg-[#166534]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {!isOnline && (
        <div
          role="alert"
          className="mb-5 bg-amber-50 border border-amber-300 text-[#92400E] rounded-2xl p-4 flex items-start gap-3 text-sm"
        >
          <WifiOff className="w-5 h-5 shrink-0 mt-0.5 text-[#D97706]" aria-hidden="true" />
          <p>
            <strong>Offline mode:</strong> Your entries are saved on this phone, and you can
            submit them as soon as internet returns.
          </p>
        </div>
      )}

      <div className="kf-card p-5 sm:p-8 space-y-6">
        {/* STEP 1: LOCATION */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#1F2937]">Where is your farm?</h1>
              <p className="text-sm text-gray-600 mt-1">
                We use your district to match local soil, flood patterns, and weather.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Quick-pick popular districts
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_DISTRICTS.map((dist) => (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => updateField('district', dist)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                      form.district === dist
                        ? 'bg-[#166534] text-white border-[#166534]'
                        : 'bg-[#FAFAF7] text-[#1F2937] border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {dist}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="district-search" className="block text-sm font-semibold text-[#1F2937]">
                Or search all 38 Bihar districts
              </label>
              <input
                id="district-search"
                type="text"
                placeholder="Type district name..."
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
              />
              <label htmlFor="district-select" className="sr-only">
                Select Bihar district
              </label>
              <select
                id="district-select"
                value={form.district}
                onChange={(e) => updateField('district', e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white font-medium"
              >
                {filteredDistricts.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name} ({d.zone})
                  </option>
                ))}
              </select>
              {errors.district && <p className="text-sm text-[#DC2626]">{errors.district}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="state-input" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  State
                </label>
                <input
                  id="state-input"
                  type="text"
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                />
              </div>
              <div>
                <label htmlFor="village-input" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Village / Block (Optional)
                </label>
                <input
                  id="village-input"
                  type="text"
                  placeholder="Optional"
                  value={form.village}
                  onChange={(e) => updateField('village', e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F0FDF4] border border-green-200 rounded-xl p-4">
              <div className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#166534]">Local weather check (Optional)</p>
                  <p className="text-xs text-gray-700">
                    {gpsStatus || 'Share GPS for exact village weather, or skip to use district weather.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRequestGps}
                className="inline-flex items-center justify-center gap-1.5 bg-white border border-[#166534] text-[#166534] font-semibold text-sm px-4 py-2.5 rounded-xl shrink-0"
              >
                <LocateFixed className="w-4 h-4" aria-hidden="true" />
                <span>Use GPS</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: LAND INFORMATION */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#1F2937]">Tell us about your land</h1>
              <p className="text-sm text-gray-600 mt-1">
                Choose &ldquo;I don&apos;t know&rdquo; anytime if you are unsure about soil or drainage.
              </p>
            </div>

            {/* Land Size + Large Unit Buttons */}
            <div className="space-y-3">
              <label htmlFor="land-area" className="block text-sm font-semibold text-[#1F2937]">
                How big is your plot?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  id="land-area"
                  type="number"
                  min="0.05"
                  step="0.05"
                  value={form.landArea}
                  onChange={(e) => updateField('landArea', e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-lg font-bold bg-white"
                />
                <div className="grid grid-cols-3 gap-2" role="group" aria-label="Land unit">
                  {[
                    { id: 'acres', label: 'Acres' },
                    { id: 'bigha', label: 'Bigha' },
                    { id: 'hectares', label: 'Hectares' },
                  ].map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => updateField('landUnit', u.id)}
                      className={`py-3 px-2 rounded-xl text-sm font-bold border transition-colors ${
                        form.landUnit === u.id
                          ? 'bg-[#166534] text-white border-[#166534]'
                          : 'bg-white text-[#1F2937] border-gray-300'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>
              {errors.landArea && <p className="text-sm text-[#DC2626]">{errors.landArea}</p>}
            </div>

            {form.landUnit === 'bigha' && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
                <label htmlFor="bigha-conversion" className="block text-sm font-semibold text-[#1F2937]">
                  How many acres is 1 Bigha in your area?
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: '0.40 acre', val: '0.4' },
                    { label: '0.625 acre (20 Kattha)', val: '0.625' },
                    { label: '0.75 acre', val: '0.75' },
                  ].map((p) => (
                    <button
                      key={p.val}
                      type="button"
                      onClick={() => updateField('bighaToAcre', p.val)}
                      className={`text-xs px-3 py-2 rounded-lg border font-semibold ${
                        form.bighaToAcre === p.val
                          ? 'bg-[#166534] text-white border-[#166534]'
                          : 'bg-white text-gray-700 border-gray-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <input
                  id="bigha-conversion"
                  type="number"
                  min="0.1"
                  max="2.5"
                  step="0.01"
                  value={form.bighaToAcre}
                  onChange={(e) => updateField('bighaToAcre', e.target.value)}
                  className="w-40 rounded-xl border border-gray-300 px-3 py-2 text-base bg-white"
                />
                {errors.bighaToAcre && <p className="text-sm text-[#DC2626]">{errors.bighaToAcre}</p>}
              </div>
            )}

            {normalizedLandPreview.acres > 0 && (
              <p className="text-xs font-semibold text-[#166534] bg-[#F0FDF4] px-3.5 py-2 rounded-xl border border-green-200">
                Converted size: {normalizedLandPreview.conversionNote}
              </p>
            )}

            {/* Land Type Visual Tap Cards */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#1F2937]">What is your field level like?</p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'lowland', title: 'Lowland', sub: 'Holds water / Chaur' },
                  { id: 'flat', title: 'Flat Land', sub: 'Normal level field' },
                  { id: 'upland', title: 'Upland', sub: 'Higher, drier Dih' },
                  { id: 'sloped', title: 'Sloped', sub: 'Uneven / tilted' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('landType', opt.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors ${
                      form.landType === opt.id
                        ? 'bg-[#F0FDF4] border-[#166534] text-[#166534] ring-2 ring-[#166534]/20'
                        : 'bg-white border-gray-300 text-[#1F2937]'
                    }`}
                  >
                    <p className="font-bold text-sm">{opt.title}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="soil-type" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Soil Type
                </label>
                <select
                  id="soil-type"
                  value={form.soilType}
                  onChange={(e) => updateField('soilType', e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                >
                  <option value="I don't know">I don&apos;t know</option>
                  <option value="Alluvial">Alluvial (Plains soil)</option>
                  <option value="Clay">Clay (Heavy / Chikni)</option>
                  <option value="Clay Loam">Clay Loam</option>
                  <option value="Loam">Loam (Doemat)</option>
                  <option value="Sandy Loam">Sandy Loam (Light / Baluahi)</option>
                  <option value="Red Loam">Red / Upland Soil</option>
                </select>
              </div>
              <div>
                <label htmlFor="current-crop" className="block text-sm font-semibold text-[#1F2937] mb-1">
                  Current Crop (if any)
                </label>
                <input
                  id="current-crop"
                  type="text"
                  placeholder="e.g., Mustard, Rice, None"
                  value={form.currentCrop}
                  onChange={(e) => updateField('currentCrop', e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                />
              </div>
            </div>

            {/* Optional Drainage & Flooding */}
            <button
              type="button"
              onClick={() => setShowMoreLand((v) => !v)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] hover:underline"
            >
              {showMoreLand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>{showMoreLand ? 'Hide drainage & flood options' : 'Add drainage & flood details (optional)'}</span>
            </button>

            {showMoreLand && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label htmlFor="drainage" className="block text-sm font-semibold text-[#1F2937] mb-1">
                    Drainage
                  </label>
                  <select
                    id="drainage"
                    value={form.drainage}
                    onChange={(e) => updateField('drainage', e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                  >
                    <option value="Moderate">Moderate</option>
                    <option value="Good">Good (drains fast)</option>
                    <option value="Poor / Waterlogging">Poor (water stays)</option>
                    <option value="I don't know">I don&apos;t know</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="flooding" className="block text-sm font-semibold text-[#1F2937] mb-1">
                    Seasonal Flooding?
                  </label>
                  <select
                    id="flooding"
                    value={form.seasonalFlooding}
                    onChange={(e) => updateField('seasonalFlooding', e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                  >
                    <option value="no">No</option>
                    <option value="occasional">Occasional monsoon flood</option>
                    <option value="yes">Yes, floods every year</option>
                    <option value="I don't know">I don&apos;t know</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: WATER, SEASON & BUDGET */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#1F2937]">Water, season & budget</h1>
              <p className="text-sm text-gray-600 mt-1">
                This makes sure we only suggest options you can comfortably afford and water.
              </p>
            </div>

            {/* Water Availability Cards */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#1F2937] flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>How much water is available?</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'low', title: 'Low Water', sub: 'Mostly rainfed / dry', active: 'bg-amber-50 border-[#D97706] text-[#92400E] ring-2 ring-amber-400/30' },
                  { id: 'medium', title: 'Medium Water', sub: 'Borewell / canal access', active: 'bg-[#DCFCE7] border-[#166534] text-[#166534] ring-2 ring-[#22C55E]/30' },
                  { id: 'high', title: 'High Water', sub: 'Plenty / pond / wet plot', active: 'bg-sky-50 border-[#0284C7] text-[#0369A1] ring-2 ring-sky-400/30' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('waterAvailability', opt.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors ${
                      form.waterAvailability === opt.id
                        ? opt.active
                        : 'bg-white border-gray-300 text-[#1F2937]'
                    }`}
                  >
                    <p className="font-bold text-sm">{opt.title}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Season Cards */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#1F2937]">Which season are you planning for?</p>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'Kharif', sub: 'Monsoon (Jun–Oct)', active: 'bg-[#0284C7] text-white border-[#0284C7]' },
                  { id: 'Rabi', sub: 'Winter (Nov–Mar)', active: 'bg-[#166534] text-white border-[#166534]' },
                  { id: 'Zaid', sub: 'Summer (Mar–Jun)', active: 'bg-[#D97706] text-white border-[#D97706]' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => updateField('season', s.id)}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      form.season === s.id
                        ? s.active
                        : 'bg-white text-[#1F2937] border-gray-300'
                    }`}
                  >
                    <p className="font-bold text-sm">{s.id}</p>
                    <p className={`text-xs mt-0.5 ${form.season === s.id ? 'text-white/90' : 'text-gray-600'}`}>
                      {s.sub}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Quick Presets + Custom Input */}
            <div className="space-y-2">
              <label htmlFor="budget-input" className="block text-sm font-semibold text-[#1F2937]">
                Available Budget (₹ INR)
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '₹5,000', val: '5000' },
                  { label: '₹10,000', val: '10000' },
                  { label: '₹20,000', val: '20000' },
                  { label: '₹40,000', val: '40000' },
                  { label: 'Not sure', val: '' },
                ].map((b) => (
                  <button
                    key={b.label}
                    type="button"
                    onClick={() => updateField('budgetINR', b.val)}
                    className={`text-xs px-3.5 py-2 rounded-xl border font-semibold ${
                      form.budgetINR === b.val
                        ? 'bg-[#166534] text-white border-[#166534]'
                        : 'bg-[#FAFAF7] text-gray-700 border-gray-300'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              <input
                id="budget-input"
                type="number"
                min="0"
                step="500"
                placeholder="Enter custom ₹ amount (or leave blank)"
                value={form.budgetINR}
                onChange={(e) => updateField('budgetINR', e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
              />
              {errors.budgetINR && <p className="text-sm text-[#DC2626]">{errors.budgetINR}</p>}
            </div>

            <button
              type="button"
              onClick={() => setShowMoreResources((v) => !v)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] hover:underline"
            >
              {showMoreResources ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>
                {showMoreResources
                  ? 'Hide irrigation, labour & equipment'
                  : 'Add irrigation, labour & tools (optional)'}
              </span>
            </button>

            {showMoreResources && (
              <div className="space-y-4 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="irrigation-source" className="block text-sm font-semibold text-[#1F2937] mb-1">
                      Irrigation Source
                    </label>
                    <select
                      id="irrigation-source"
                      value={form.irrigationSource}
                      onChange={(e) => updateField('irrigationSource', e.target.value)}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                    >
                      <option value="Tube-well / Borewell">Tube-well / Borewell</option>
                      <option value="Canal">Canal</option>
                      <option value="Pond / River / Chaur">Pond / River / Chaur</option>
                      <option value="Rainfed only">Rainfed only</option>
                      <option value="Mixed sources">Mixed sources</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="labour-select" className="block text-sm font-semibold text-[#1F2937] mb-1">
                      Labour Availability
                    </label>
                    <select
                      id="labour-select"
                      value={form.labourAvailability}
                      onChange={(e) => updateField('labourAvailability', e.target.value)}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                    >
                      <option value="Family labour only (limited)">Family labour only</option>
                      <option value="Moderate (family + occasional hired)">Family + occasional hired</option>
                      <option value="High (hired labour easily available)">Hired labour available</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="experience-select" className="block text-sm font-semibold text-[#1F2937] mb-1">
                      Experience Level
                    </label>
                    <select
                      id="experience-select"
                      value={form.farmingExperience}
                      onChange={(e) => updateField('farmingExperience', e.target.value)}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                    >
                      <option value="Beginner">Beginner / Trying new crop</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Experienced">Experienced farmer</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="equipment-input" className="block text-sm font-semibold text-[#1F2937] mb-1">
                      Equipment (Optional)
                    </label>
                    <input
                      id="equipment-input"
                      type="text"
                      placeholder="e.g., Water pump, sprayer"
                      value={form.equipment}
                      onChange={(e) => updateField('equipment', e.target.value)}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: OBJECTIVES */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#1F2937]">What are your main goals?</h1>
              <p className="text-sm text-gray-600 mt-1">Tap all that apply to you.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {OBJECTIVE_OPTIONS.map((obj) => {
                const selected = form.objectives.includes(obj);
                return (
                  <button
                    key={obj}
                    type="button"
                    onClick={() => toggleObjective(obj)}
                    aria-pressed={selected}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left text-sm font-semibold transition-colors ${
                      selected
                        ? 'bg-[#F0FDF4] border-[#166534] text-[#166534]'
                        : 'bg-white border-gray-300 text-[#1F2937]'
                    }`}
                  >
                    <span>{obj}</span>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                        selected ? 'bg-[#166534] border-[#166534] text-white' : 'border-gray-300'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="notes-input" className="block text-sm font-semibold text-[#1F2937] mb-1">
                Anything else we should know? (Optional)
              </label>
              <textarea
                id="notes-input"
                rows={3}
                placeholder="e.g., Nearest market is 6 km away, or I have existing mango trees..."
                value={form.additionalNotes}
                onChange={(e) => updateField('additionalNotes', e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base bg-white"
              />
            </div>
          </div>
        )}

        {/* STEP 5: REVIEW & GENERATE */}
        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#1F2937]">Ready to get your plan</h1>
              <p className="text-sm text-gray-600 mt-1">
                Check your details below and tap Generate.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAFAF7] border border-gray-200 rounded-xl p-4 text-sm">
              <div>
                <dt className="text-gray-500 text-xs">District</dt>
                <dd className="font-bold text-[#1F2937]">
                  {form.district}, {form.state}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Plot Size</dt>
                <dd className="font-bold text-[#1F2937]">{normalizedLandPreview.conversionNote}</dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Land & Soil</dt>
                <dd className="font-bold text-[#1F2937] capitalize">
                  {form.landType} • {form.soilType}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Season & Water</dt>
                <dd className="font-bold text-[#1F2937] capitalize">
                  {form.season} • {form.waterAvailability} water
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Budget</dt>
                <dd className="font-bold text-[#1F2937]">
                  {form.budgetINR ? `₹${Number(form.budgetINR).toLocaleString('en-IN')}` : 'Not specified'}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Current Crop</dt>
                <dd className="font-bold text-[#1F2937]">{form.currentCrop || 'None'}</dd>
              </div>
            </dl>

            {submitError && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-[#DC2626] rounded-xl p-4 flex items-start gap-2.5 text-sm"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            {isSubmitting ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#F0FDF4] border border-green-200 rounded-2xl p-6 text-center space-y-3"
              >
                <Loader2 className="w-8 h-8 text-[#166534] animate-spin mx-auto" aria-hidden="true" />
                <p className="text-base font-bold text-[#166534]">
                  {LOADING_MESSAGES[loadingMsgIdx]}
                </p>
                <p className="text-xs text-gray-600">
                  Please wait a moment while we prepare your personalized plan.
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!isOnline}
                className={`w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-bold text-base transition-colors ${
                  isOnline
                    ? 'bg-[#166534] hover:bg-[#14532d] text-white'
                    : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                <span>Generate My AI Farming Plan</span>
              </button>
            )}
          </div>
        )}

        {/* Bottom Step Controls */}
        <div className="pt-4 border-t border-gray-200 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-300 text-[#1F2937] font-semibold text-sm hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          ) : (
            <span />
          )}

          {step < 5 && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#166534] hover:bg-[#14532d] text-white font-semibold text-sm"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
