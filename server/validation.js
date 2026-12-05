import { normalizeLandToAcres } from '../shared/landUnits.js';

/**
 * Strip potential HTML/script characters and normalize whitespace for safe storage & display.
 */
export function sanitizeText(value, maxLength = 300) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeStringArray(arr, maxItems = 12, maxLen = 300) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => sanitizeText(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

/**
 * Validates and normalizes incoming farmer form data for /api/recommend.
 */
export function validateFarmerInput(body) {
  const errors = [];
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: ['Request payload must be a JSON object.'] };
  }

  const state = sanitizeText(body.state || 'Bihar', 60) || 'Bihar';
  const district = sanitizeText(body.district, 80);
  if (!district) {
    errors.push('District is required.');
  }

  const landAreaRaw = Number(body.landArea);
  if (!Number.isFinite(landAreaRaw) || landAreaRaw <= 0 || landAreaRaw > 5000) {
    errors.push('Land area must be a positive number up to 5000.');
  }

  const allowedUnits = ['acres', 'hectares', 'bigha'];
  const landUnit = sanitizeText(body.landUnit || 'acres', 20).toLowerCase();
  if (!allowedUnits.includes(landUnit)) {
    errors.push('Land unit must be acres, hectares, or bigha.');
  }

  const bighaToAcre = body.bighaToAcre ? Number(body.bighaToAcre) : 0.625;
  if (landUnit === 'bigha' && (!Number.isFinite(bighaToAcre) || bighaToAcre < 0.1 || bighaToAcre > 2.5)) {
    errors.push('Local bigha-to-acre conversion must be between 0.1 and 2.5 acres.');
  }

  const waterAvailability = sanitizeText(body.waterAvailability, 20).toLowerCase();
  if (!['low', 'medium', 'high'].includes(waterAvailability)) {
    errors.push('Water availability must be low, medium, or high.');
  }

  const season = sanitizeText(body.season, 20);
  if (!['Kharif', 'Rabi', 'Zaid'].includes(season)) {
    errors.push('Farming season must be Kharif, Rabi, or Zaid.');
  }

  const budgetINR = body.budgetINR === '' || body.budgetINR === null || body.budgetINR === undefined
    ? null
    : Number(body.budgetINR);
  if (budgetINR !== null && (!Number.isFinite(budgetINR) || budgetINR < 0 || budgetINR > 50000000)) {
    errors.push('Budget must be a non-negative number in INR.');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const normalizedLand = normalizeLandToAcres(landAreaRaw, landUnit, bighaToAcre);

  return {
    valid: true,
    data: {
      state,
      district,
      village: sanitizeText(body.village, 100),
      lat: Number.isFinite(Number(body.lat)) ? Number(body.lat) : null,
      lon: Number.isFinite(Number(body.lon)) ? Number(body.lon) : null,
      landArea: landAreaRaw,
      landUnit,
      bighaToAcre: landUnit === 'bigha' ? bighaToAcre : null,
      normalizedAcres: normalizedLand.acres,
      normalizedHectares: normalizedLand.hectares,
      landConversionNote: normalizedLand.conversionNote,
      soilType: sanitizeText(body.soilType || "I don't know", 60),
      currentCrop: sanitizeText(body.currentCrop || 'None', 80),
      landType: sanitizeText(body.landType || 'flat', 30).toLowerCase(),
      drainage: sanitizeText(body.drainage || "I don't know", 40),
      seasonalFlooding: sanitizeText(body.seasonalFlooding || 'no', 30),
      waterAvailability,
      irrigationSource: sanitizeText(body.irrigationSource || 'Rainfed / Mixed', 60),
      season,
      budgetINR,
      labourAvailability: sanitizeText(body.labourAvailability || 'Moderate (family + occasional hired)', 60),
      farmingExperience: sanitizeText(body.farmingExperience || 'Intermediate', 40),
      equipment: sanitizeText(body.equipment || '', 160),
      objectives: sanitizeStringArray(body.objectives, 10, 80),
      additionalNotes: sanitizeText(body.additionalNotes || '', 400),
    },
  };
}

/**
 * Validates and sanitizes AI JSON response against the required KrishiFusion AI schema.
 */
export function validateAndSanitizeAIResponse(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('AI response is not a valid JSON object.');
  }

  if (!Array.isArray(raw.recommendations) || raw.recommendations.length === 0) {
    throw new Error('AI response did not include any recommendations.');
  }

  const normalizeNumOrNull = (val) => {
    if (val === null || val === undefined || val === '') return null;
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? Math.round(n) : null;
  };

  const allowedSuitability = ['High', 'Moderate', 'Low'];
  const normalizeSuitability = (val) => {
    const s = sanitizeText(val, 20);
    const matched = allowedSuitability.find((item) => item.toLowerCase() === s.toLowerCase());
    return matched || 'Moderate';
  };

  const recommendations = raw.recommendations.slice(0, 3).map((rec) => {
    const fin = rec.financialEstimate && typeof rec.financialEstimate === 'object' ? rec.financialEstimate : {};
    return {
      name: sanitizeText(rec.name, 140) || 'Recommended Farming Plan',
      technique: sanitizeText(rec.technique, 80) || 'Integrated Farming',
      activities: sanitizeStringArray(rec.activities, 8, 80),
      suitability: normalizeSuitability(rec.suitability),
      reason: sanitizeText(rec.reason, 900) || 'Matched to your local farm conditions.',
      requiredConditions: sanitizeStringArray(rec.requiredConditions, 8, 200),
      landAllocation: Array.isArray(rec.landAllocation)
        ? rec.landAllocation.slice(0, 6).map((item) => ({
            activity: sanitizeText(item?.activity, 80),
            areaPercentage: Math.max(0, Math.min(100, Number(item?.areaPercentage) || 0)),
            description: sanitizeText(item?.description, 220),
          }))
        : [],
      financialEstimate: {
        currency: 'INR',
        investmentMin: normalizeNumOrNull(fin.investmentMin),
        investmentMax: normalizeNumOrNull(fin.investmentMax),
        revenueMin: normalizeNumOrNull(fin.revenueMin),
        revenueMax: normalizeNumOrNull(fin.revenueMax),
        profitMin: normalizeNumOrNull(fin.profitMin),
        profitMax: normalizeNumOrNull(fin.profitMax),
        assumptions: sanitizeStringArray(fin.assumptions, 6, 200),
      },
      waterRequirement: sanitizeText(rec.waterRequirement, 140),
      labourRequirement: sanitizeText(rec.labourRequirement, 140),
      benefits: sanitizeStringArray(rec.benefits, 8, 200),
      implementationSteps: sanitizeStringArray(rec.implementationSteps, 10, 260),
      timeline: Array.isArray(rec.timeline)
        ? rec.timeline.slice(0, 10).map((t) => ({
            period: sanitizeText(t?.period, 60),
            activity: sanitizeText(t?.activity, 240),
          }))
        : [],
      risks: Array.isArray(rec.risks)
        ? rec.risks.slice(0, 8).map((r) => ({
            risk: sanitizeText(r?.risk, 120),
            severity: sanitizeText(r?.severity, 30) || 'Moderate',
            mitigation: sanitizeText(r?.mitigation, 260),
          }))
        : [],
      unsuitableConditions: sanitizeStringArray(rec.unsuitableConditions, 6, 200),
      references: sanitizeStringArray(rec.references, 6, 180),
    };
  });

  return {
    status: sanitizeText(raw.status, 30) || 'success',
    farmSummary: sanitizeText(raw.farmSummary, 600),
    assumptions: sanitizeStringArray(raw.assumptions, 8, 220),
    clarificationQuestions: sanitizeStringArray(raw.clarificationQuestions, 6, 220),
    recommendations,
    rejectedAlternatives: sanitizeStringArray(raw.rejectedAlternatives, 6, 280),
    disclaimer:
      sanitizeText(raw.disclaimer, 500) ||
      'Advisory estimate only. Crop performance, rainfall, and local mandi prices vary. Please verify with your district Krishi Vigyan Kendra (KVK).',
  };
}
