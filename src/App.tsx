import { useState } from 'react';
import { AboutSafetyPage } from './components/AboutSafetyPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { HowThisWorksPage } from './components/HowThisWorksPage';
import { PlanWorkflowPage } from './components/planner/PlanWorkflowPage';
import { useServicePlans } from './hooks/useServicePlans';
import { PageRoute, ServiceCategoryId } from './types/servicePlan';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const {
    plans,
    activePlan,
    startNewPlan,
    openExistingPlan,
    updateActivePlan,
    deletePlan,
    clearAllSavedPlans,
  } = useServicePlans();

  const navigateTo = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlanService = (categoryId?: ServiceCategoryId) => {
    startNewPlan(categoryId);
    setRoute('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumePlan = (planId: string) => {
    openExistingPlan(planId);
    setRoute('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1D2421]">
      <Header
        currentRoute={route}
        onNavigate={navigateTo}
        onStartNewPlan={() => handlePlanService()}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            plans={plans}
            onStartNewPlan={handlePlanService}
            onResumePlan={handleResumePlan}
            onDeletePlan={deletePlan}
            onNavigate={navigateTo}
          />
        )}

        {route === 'how-it-works' && (
          <HowThisWorksPage onStartNewPlan={handlePlanService} />
        )}

        {route === 'about-safety' && (
          <AboutSafetyPage
            plans={plans}
            onClearAllPlans={clearAllSavedPlans}
            onStartNewPlan={() => handlePlanService()}
          />
        )}

        {route === 'planner' && (
          <PlanWorkflowPage
            plan={activePlan}
            onUpdatePlan={updateActivePlan}
            onStartNewPlan={() => handlePlanService()}
            onExitToHome={() => navigateTo('home')}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onStartNewPlan={() => handlePlanService()}
      />
    </div>
  );
}
