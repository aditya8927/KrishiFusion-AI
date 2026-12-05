const KEYS = {
  FARMER_DRAFT: 'krishifusion_farmer_draft_v1',
  LAST_RESULT: 'krishifusion_last_result_v1',
  SAVED_PLANS: 'krishifusion_saved_plans_v1',
};

export function loadFarmerDraft() {
  try {
    const raw = localStorage.getItem(KEYS.FARMER_DRAFT);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveFarmerDraft(draft) {
  try {
    localStorage.setItem(KEYS.FARMER_DRAFT, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLastResult() {
  try {
    const raw = localStorage.getItem(KEYS.LAST_RESULT);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveLastResult(result) {
  try {
    localStorage.setItem(KEYS.LAST_RESULT, JSON.stringify(result));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSavedPlans() {
  try {
    const raw = localStorage.getItem(KEYS.SAVED_PLANS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePlanToStorage(planResult) {
  const existing = loadSavedPlans();
  const id = `plan_${Date.now()}`;
  const topRec = planResult?.recommendations?.[0];
  const district = planResult?.normalizedInput?.district || 'Bihar';
  const entry = {
    id,
    savedAt: new Date().toISOString(),
    title: topRec ? `${topRec.name} — ${district}` : `Farm Plan — ${district}`,
    data: planResult,
  };
  const updated = [entry, ...existing].slice(0, 20);
  localStorage.setItem(KEYS.SAVED_PLANS, JSON.stringify(updated));
  return entry;
}

export function deleteSavedPlan(planId) {
  const existing = loadSavedPlans();
  const updated = existing.filter((p) => p.id !== planId);
  localStorage.setItem(KEYS.SAVED_PLANS, JSON.stringify(updated));
  return updated;
}
