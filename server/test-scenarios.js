import assert from 'node:assert/strict';
import http from 'node:http';
import app from './app.js';
import { validateFarmerInput, validateAndSanitizeAIResponse } from './validation.js';
import { generateRuleBasedRecommendation } from './fallbackEngine.js';

/**
 * Automated verification of KrishiFusion AI backend logic across the 6 required scenarios:
 * 1. 1 acre lowland, high water, moderate budget, Kharif
 * 2. Dry upland soil, low water, limited budget
 * 3. Farmer already grows mustard and wants additional income
 * 4. Insufficient soil/drainage information needing clarification
 * 5. Offline / non-AI fallback verification (explicit non-AI labeling)
 * 6. Invalid AI JSON response handling & input validation
 */
async function runTests() {
  console.log('Running KrishiFusion AI scenario tests...');

  // Scenario 1: 1 acre lowland, high water, moderate budget, Kharif
  const s1Input = validateFarmerInput({
    district: 'Darbhanga',
    landArea: 1,
    landUnit: 'acres',
    soilType: 'Clay Loam',
    landType: 'lowland',
    drainage: 'Moderate',
    waterAvailability: 'high',
    season: 'Kharif',
    budgetINR: 25000,
    objectives: ['Increase income', 'Explore fish farming'],
  });
  assert.equal(s1Input.valid, true);
  const s1Plan = generateRuleBasedRecommendation(s1Input.data, { available: false });
  assert.equal(s1Plan.isAiGenerated, false);
  assert.equal(s1Plan.status, 'offline_fallback');
  assert.ok(
    s1Plan.recommendations[0].name.toLowerCase().includes('fish') ||
      s1Plan.recommendations[0].name.toLowerCase().includes('rice'),
    `Expected rice/fish style recommendation for Scenario 1, got: ${s1Plan.recommendations[0].name}`
  );
  console.log('PASS Scenario 1:', s1Plan.recommendations[0].name);

  // Scenario 2: Dry upland soil, low water, limited budget
  const s2Input = validateFarmerInput({
    district: 'Gaya',
    landArea: 2,
    landUnit: 'bigha',
    bighaToAcre: 0.625,
    soilType: 'Sandy Loam',
    landType: 'upland',
    drainage: 'Good',
    waterAvailability: 'low',
    season: 'Rabi',
    budgetINR: 5000,
    objectives: ['Reduce water consumption', 'Reduce investment'],
  });
  assert.equal(s2Input.valid, true);
  assert.equal(s2Input.data.normalizedAcres, 1.25);
  const s2Plan = generateRuleBasedRecommendation(s2Input.data, { available: false });
  assert.ok(
    !s2Plan.recommendations[0].name.toLowerCase().includes('fish'),
    'Must NOT recommend fish farming when water is low on dry upland'
  );
  assert.ok(
    s2Plan.rejectedAlternatives.some((r) => r.toLowerCase().includes('water')),
    'Should explain water rejection for high-water systems'
  );
  console.log('PASS Scenario 2:', s2Plan.recommendations[0].name);

  // Scenario 3: Farmer already grows mustard and wants additional income
  const s3Input = validateFarmerInput({
    district: 'Muzaffarpur',
    landArea: 1,
    landUnit: 'acres',
    soilType: 'Loam',
    currentCrop: 'Mustard',
    landType: 'flat',
    waterAvailability: 'medium',
    season: 'Rabi',
    budgetINR: 12000,
    objectives: ['Increase income', 'Explore beekeeping'],
  });
  assert.equal(s3Input.valid, true);
  const s3Plan = generateRuleBasedRecommendation(s3Input.data, { available: false });
  assert.ok(
    s3Plan.recommendations[0].name.toLowerCase().includes('mustard'),
    `Expected mustard-integrated plan for Scenario 3, got: ${s3Plan.recommendations[0].name}`
  );
  console.log('PASS Scenario 3:', s3Plan.recommendations[0].name);

  // Scenario 4: Insufficient soil & drainage info -> triggers clarification questions
  const s4Input = validateFarmerInput({
    district: 'Patna',
    landArea: 1,
    landUnit: 'acres',
    soilType: "I don't know",
    drainage: "I don't know",
    landType: 'flat',
    waterAvailability: 'medium',
    season: 'Kharif',
    budgetINR: null,
  });
  assert.equal(s4Input.valid, true);
  const s4Plan = generateRuleBasedRecommendation(s4Input.data, { available: false });
  assert.ok(
    s4Plan.clarificationQuestions.length >= 2,
    'Should ask clarification questions when soil, drainage, and budget are unknown'
  );
  console.log('PASS Scenario 4: clarificationQuestions =', s4Plan.clarificationQuestions.length);

  // Scenario 5 & 6: HTTP API integration test (including invalid input + offline fallback when GEMINI_API_KEY is unset)
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.ok, true);

    // Invalid input -> 400
    const badRes = await fetch(`${baseUrl}/api/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ district: '', landArea: -5 }),
    });
    assert.equal(badRes.status, 400);

    // Scenario 6: Missing/invalid Gemini response rejection
    assert.throws(() => validateAndSanitizeAIResponse(null));
    assert.throws(() => validateAndSanitizeAIResponse({ recommendations: [] }));

    // HTML injection sanitization check
    const sanitized = validateAndSanitizeAIResponse({
      status: 'success',
      farmSummary: '<script>alert(1)</script>1 acre in Patna',
      assumptions: [],
      clarificationQuestions: [],
      recommendations: [
        {
          name: 'Maize + Beans',
          technique: 'Intercropping',
          activities: ['Maize', 'Beans'],
          suitability: 'High',
          reason: '<b>Suitable</b> for upland.',
          requiredConditions: ['Well-drained soil'],
          landAllocation: [{ activity: 'Maize + Beans', areaPercentage: 100, description: 'Alternating rows' }],
          financialEstimate: { currency: 'INR', investmentMin: 6000, investmentMax: 9000, assumptions: ['Sample'] },
          waterRequirement: 'Moderate',
          labourRequirement: 'Moderate',
          benefits: ['Dual harvest'],
          implementationSteps: ['Prepare ridges'],
          timeline: [{ period: 'Week 1', activity: 'Sow seeds' }],
          risks: [{ risk: 'Water shortage', severity: 'Moderate', mitigation: 'Mulch' }],
          unsuitableConditions: ['Waterlogged land'],
          references: ['ICAR-IIMR-MAIZE'],
        },
      ],
      rejectedAlternatives: [],
      disclaimer: 'Advisory only.',
    });
    assert.ok(!sanitized.farmSummary.includes('<script>'));
    assert.ok(!sanitized.recommendations[0].reason.includes('<b>'));
    console.log('PASS Scenario 5 & 6: API health, validation, fallback & XSS sanitization verified');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('Scenario test failed:', err);
  process.exit(1);
});
