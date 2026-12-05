import { AGRICULTURAL_KNOWLEDGE } from '../shared/agriculturalKnowledge.js';

/**
 * Deterministic, rule-based offline fallback recommendation engine.
 * Only used when Gemini AI API key is missing, rate-limited, or unreachable.
 * Explicitly marked as non-AI rule-based recommendation so the app never
 * pretends a failed AI call succeeded.
 */
export function generateRuleBasedRecommendation(farmer, weather, failureReason = '') {
  const acres = Math.max(0.25, farmer.normalizedAcres || 1);
  const water = farmer.waterAvailability;
  const season = farmer.season;
  const landType = farmer.landType;
  const currentCrop = (farmer.currentCrop || '').toLowerCase();
  const budget = farmer.budgetINR;
  const unknownSoil =
    !farmer.soilType ||
    farmer.soilType.toLowerCase().includes("don't know") ||
    farmer.soilType.toLowerCase().includes('unknown');
  const unknownDrainage =
    !farmer.drainage ||
    farmer.drainage.toLowerCase().includes("don't know") ||
    farmer.drainage.toLowerCase().includes('unknown');

  const clarificationQuestions = [];
  if (unknownSoil) {
    clarificationQuestions.push(
      'What does your soil feel like when wet (sticky heavy clay, soft dark loam, or loose sandy soil)? A local KVK soil test helps confirm nutrients.'
    );
  }
  if (unknownDrainage) {
    clarificationQuestions.push(
      'Does rainwater drain away within 24 hours after heavy rain, or does water stay standing in the field for several days?'
    );
  }
  if (budget === null) {
    clarificationQuestions.push(
      'Roughly how much budget (in INR) can you invest in seeds, bund work, and inputs this season?'
    );
  }

  const scored = AGRICULTURAL_KNOWLEDGE.map((tech) => {
    let score = 0;
    const reasons = [];

    if (tech.seasons.includes(season)) {
      score += 4;
      reasons.push(`Fits ${season} season`);
    } else {
      score -= 4;
    }

    if (tech.waterRequirements.includes(water)) {
      score += 4;
      reasons.push(`Matches ${water} water availability`);
    } else if (water === 'low' && tech.waterRequirements.includes('high') && !tech.waterRequirements.includes('low')) {
      score -= 10;
    }

    if (tech.landTypes.includes(landType)) {
      score += 3;
      reasons.push(`Suitable for ${landType} land`);
    }

    if (currentCrop && currentCrop !== 'none') {
      if (tech.name.toLowerCase().includes(currentCrop) || tech.description.toLowerCase().includes(currentCrop)) {
        score += 6;
        reasons.push(`Directly builds on your current ${farmer.currentCrop} crop`);
      }
    }

    if (budget !== null && budget > 0) {
      const scaledMin = Math.round(tech.minBudgetINR * Math.min(acres, 1));
      if (budget >= scaledMin) {
        score += 2;
      } else {
        score -= 4;
      }
    }

    if (farmer.objectives.some((o) => o.toLowerCase().includes('fish')) && tech.id === 'rice-fish-integrated') {
      score += water === 'high' ? 4 : -2;
    }
    if (farmer.objectives.some((o) => o.toLowerCase().includes('bee')) && tech.id === 'mustard-beekeeping') {
      score += 4;
    }

    return { tech, score, reasons };
  }).sort((a, b) => b.score - a.score);

  const selected = scored.slice(0, 3);
  const rejected = scored
    .filter((entry) => !selected.includes(entry) && entry.score < 2)
    .slice(0, 3)
    .map((entry) => {
      if (water === 'low' && entry.tech.waterRequirements.includes('high') && !entry.tech.waterRequirements.includes('low')) {
        return `${entry.tech.shortName}: Rejected because your water availability is low and this system requires standing water or heavy irrigation.`;
      }
      if (!entry.tech.seasons.includes(season)) {
        return `${entry.tech.shortName}: Not prioritized for ${season} season (better suited for ${entry.tech.seasons.join('/')}).`;
      }
      return `${entry.tech.shortName}: Lower match for your land type (${landType}), budget, or water profile.`;
    });

  const recommendations = selected.map(({ tech, score }, idx) => {
    const invMin = Math.round(tech.minBudgetINR * acres * 0.85);
    const invMax = Math.round(tech.minBudgetINR * acres * 1.45);
    const suitability = idx === 0 && score >= 6 ? 'High' : score >= 3 ? 'Moderate' : 'Low';

    return {
      name: tech.name,
      technique: tech.category,
      activities: tech.shortName.split('+').map((s) => s.trim()),
      suitability,
      reason: `${tech.shortDescription} Selected in offline rule-based mode based on ${season} season, ${water} water, and ${landType} land in ${farmer.district}.`,
      requiredConditions: tech.suitableConditions,
      landAllocation:
        tech.id === 'rice-fish-integrated'
          ? [
              { activity: 'Main Paddy Area', areaPercentage: 85, description: 'Transplanted paddy on inner bunded plot' },
              { activity: 'Fish Refuge Trench & Bunds', areaPercentage: 15, description: 'Deepened trench for fish shelter & raised bunds' },
            ]
          : tech.id === 'mustard-beekeeping'
            ? [
                { activity: 'Mustard Crop Field', areaPercentage: 96, description: 'Main flowering mustard crop' },
                { activity: 'Field-Edge Bee Yard', areaPercentage: 4, description: 'Shaded dry edge for 4–5 bee boxes per acre' },
              ]
            : [
                { activity: tech.shortName.split('+')[0]?.trim() || 'Primary Crop', areaPercentage: 70, description: 'Main crop rows / canopy' },
                { activity: tech.shortName.split('+')[1]?.trim() || 'Companion Activity', areaPercentage: 30, description: 'Inter-row / companion strip on same field' },
              ],
      financialEstimate: {
        currency: 'INR',
        investmentMin: invMin,
        investmentMax: invMax,
        revenueMin: Math.round(invMin * 1.6),
        revenueMax: Math.round(invMax * 2.3),
        profitMin: Math.round(invMin * 0.5),
        profitMax: Math.round(invMax * 1.1),
        assumptions: [
          'Offline illustrative range scaled to your land area; verify seed, fingerling/hive, and mandi rates locally.',
          'Assumes normal weather and timely crop management without severe flood/drought loss.',
        ],
      },
      waterRequirement: water === 'high' ? 'High standing water / assured irrigation' : water === 'medium' ? 'Moderate scheduled irrigation' : 'Low water / moisture-conservation focused',
      labourRequirement: farmer.labourAvailability || 'Family labour plus seasonal peak help',
      benefits: tech.benefits,
      implementationSteps: tech.implementationOverview,
      timeline: [
        { period: 'Week 1–2', activity: 'Land preparation, bund checking, and soil organic matter application' },
        { period: 'Week 3–4', activity: 'Seed / planting material selection and main crop sowing or transplanting' },
        { period: 'Month 2', activity: 'Establish companion crop, fish fingerlings, or bee boxes as applicable' },
        { period: 'Month 3–4', activity: 'Weeding, water/pest monitoring, and staggered early harvest of companion produce' },
        { period: 'Harvest Stage', activity: 'Main crop and integrated produce harvesting, grading, and local mandi sale' },
      ],
      risks: [
        {
          risk: 'Water shortage or irregular rain',
          severity: water === 'low' ? 'High' : 'Moderate',
          mitigation: 'Keep field bunds repaired, use organic mulching, and prefer short-duration drought-hardy varieties.',
        },
        {
          risk: 'Flooding or waterlogging',
          severity: farmer.seasonalFlooding === 'yes' ? 'High' : 'Low',
          mitigation: 'Provide screened overflow outlets and avoid flood-sensitive crops in low pockets.',
        },
        {
          risk: 'Pest and disease or input compatibility',
          severity: 'Moderate',
          mitigation: 'Avoid toxic broad-spectrum sprays if integrating fish, ducks, or honeybees; consult KVK.',
        },
        {
          risk: 'Investment limitations & market price fluctuation',
          severity: 'Moderate',
          mitigation: 'Start on a small demonstration portion (0.25–0.5 acre) first and sell via local FPO/haat.',
        },
      ],
      unsuitableConditions: tech.limitations,
      references: tech.references.map((r) => `${r.id}: ${r.title}`),
    };
  });

  return {
    status: 'offline_fallback',
    isAiGenerated: false,
    fallbackReason: failureReason || 'Gemini AI service is currently unavailable.',
    farmSummary: `${farmer.landConversionNote} in ${farmer.district}, ${farmer.state} (${farmer.landType} land, ${farmer.season} season, ${water} water availability).`,
    assumptions: [
      'Generated using KrishiFusion offline rule-based agricultural dataset because live Gemini AI could not be reached.',
      weather?.available
        ? `Includes live Open-Meteo 7-day weather snapshot (${weather.currentTemperatureC}°C, ${weather.forecast7DayRainMm} mm 7-day forecast rain).`
        : 'Weather API unavailable; relying on farmer-entered season and water inputs.',
    ],
    clarificationQuestions,
    recommendations,
    rejectedAlternatives: rejected,
    disclaimer:
      'OFFLINE NON-AI ADVISORY: Live Gemini AI was unavailable. These results come from locally stored rule-based agricultural guidelines and illustrative INR estimates. Verify with your local KVK before investing.',
  };
}
