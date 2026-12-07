import { useCallback, useEffect, useMemo, useState } from 'react';
import { ServiceCategoryId, ServicePlan } from '../types/servicePlan';
import { createNewPlan } from '../utils/planLogic';
import {
  clearStoredPlans,
  loadActivePlanId,
  loadPlans,
  saveActivePlanId,
  savePlans,
} from '../utils/storage';

export function useServicePlans() {
  const [plans, setPlans] = useState<ServicePlan[]>(() => loadPlans());
  const [activePlanId, setActivePlanId] = useState<string | null>(() => loadActivePlanId());

  useEffect(() => {
    savePlans(plans);
  }, [plans]);

  useEffect(() => {
    saveActivePlanId(activePlanId);
  }, [activePlanId]);

  const activePlan = useMemo(() => {
    if (!activePlanId) return null;
    return plans.find((plan) => plan.id === activePlanId) ?? null;
  }, [plans, activePlanId]);

  const startNewPlan = useCallback((categoryId: ServiceCategoryId = 'other'): ServicePlan => {
    const freshPlan = createNewPlan(categoryId);
    setPlans((prev) => [freshPlan, ...prev]);
    setActivePlanId(freshPlan.id);
    return freshPlan;
  }, []);

  const openExistingPlan = useCallback((planId: string) => {
    setActivePlanId(planId);
  }, []);

  const updateActivePlan = useCallback(
    (updater: (current: ServicePlan) => ServicePlan) => {
      if (!activePlanId) return;
      setPlans((prev) =>
        prev.map((plan) => {
          if (plan.id !== activePlanId) return plan;
          const updated = updater(plan);
          return {
            ...updated,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [activePlanId]
  );

  const deletePlan = useCallback(
    (planId: string) => {
      setPlans((prev) => prev.filter((plan) => plan.id !== planId));
      if (activePlanId === planId) {
        setActivePlanId(null);
      }
    },
    [activePlanId]
  );

  const clearAllSavedPlans = useCallback(() => {
    clearStoredPlans();
    setPlans([]);
    setActivePlanId(null);
  }, []);

  return {
    plans,
    activePlan,
    activePlanId,
    startNewPlan,
    openExistingPlan,
    updateActivePlan,
    deletePlan,
    clearAllSavedPlans,
  };
}
