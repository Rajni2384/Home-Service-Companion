import { ServicePlan } from '../types/servicePlan';

const PLANS_STORAGE_KEY = 'hsc_service_plans_v1';
const ACTIVE_PLAN_KEY = 'hsc_active_plan_id_v1';

export function loadPlans(): ServicePlan[] {
  try {
    const raw = window.localStorage.getItem(PLANS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ServicePlan =>
        Boolean(item && typeof item.id === 'string' && typeof item.categoryId === 'string')
    );
  } catch {
    return [];
  }
}

export function savePlans(plans: ServicePlan[]): void {
  try {
    window.localStorage.setItem(PLANS_STORAGE_KEY, JSON.stringify(plans));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadActivePlanId(): string | null {
  try {
    return window.localStorage.getItem(ACTIVE_PLAN_KEY);
  } catch {
    return null;
  }
}

export function saveActivePlanId(planId: string | null): void {
  try {
    if (planId) {
      window.localStorage.setItem(ACTIVE_PLAN_KEY, planId);
    } else {
      window.localStorage.removeItem(ACTIVE_PLAN_KEY);
    }
  } catch {
    // Ignore storage errors gracefully
  }
}

export function clearStoredPlans(): void {
  try {
    window.localStorage.removeItem(PLANS_STORAGE_KEY);
    window.localStorage.removeItem(ACTIVE_PLAN_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
