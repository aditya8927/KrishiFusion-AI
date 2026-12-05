/**
 * Land measurement conversion helpers for Bihar farmers.
 * Supports Acres, Hectares, and Bigha (with configurable local kattha/bigha-to-acre conversion).
 * In Bihar, 1 standard Bigha is commonly 20 Kattha (~0.625 acres in many central/north districts,
 * though it varies locally from ~0.4 to ~0.75 acres). Always ask for local conversion when Bigha is selected.
 */
export const DEFAULT_BIGHA_TO_ACRE = 0.625; // Common Bihar standard (~20 kattha ≈ 27,220 sq ft ≈ 0.625 acre)
export const HECTARE_TO_ACRE = 2.47105;

export function normalizeLandToAcres(area, unit, bighaInAcres = DEFAULT_BIGHA_TO_ACRE) {
  const numericArea = Number(area);
  if (!Number.isFinite(numericArea) || numericArea <= 0) {
    return { acres: 0, hectares: 0, conversionNote: 'Invalid land area' };
  }

  const normalizedUnit = String(unit || 'acres').toLowerCase().trim();
  let acres = numericArea;
  let conversionNote = `${numericArea} acre(s)`;

  if (normalizedUnit === 'hectares' || normalizedUnit === 'hectare' || normalizedUnit === 'ha') {
    acres = numericArea * HECTARE_TO_ACRE;
    conversionNote = `${numericArea} hectare(s) ≈ ${acres.toFixed(2)} acres (1 ha = 2.471 acres)`;
  } else if (normalizedUnit === 'bigha') {
    const factor = Number(bighaInAcres);
    const validFactor = Number.isFinite(factor) && factor > 0.1 && factor <= 2.5 ? factor : DEFAULT_BIGHA_TO_ACRE;
    acres = numericArea * validFactor;
    conversionNote = `${numericArea} bigha ≈ ${acres.toFixed(2)} acres (using local conversion: 1 bigha = ${validFactor} acres)`;
  } else {
    conversionNote = `${numericArea} acre(s) (${(numericArea / HECTARE_TO_ACRE).toFixed(2)} ha)`;
  }

  return {
    acres: Number(acres.toFixed(3)),
    hectares: Number((acres / HECTARE_TO_ACRE).toFixed(3)),
    conversionNote,
  };
}

export function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return 'Not estimated';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

export function formatINRRange(min, max) {
  if ((min === null || min === undefined) && (max === null || max === undefined)) {
    return 'Requires local price/input confirmation';
  }
  if (min !== null && min !== undefined && (max === null || max === undefined)) {
    return `From ${formatINR(min)}`;
  }
  if ((min === null || min === undefined) && max !== null && max !== undefined) {
    return `Up to ${formatINR(max)}`;
  }
  return `${formatINR(min)} – ${formatINR(max)}`;
}
