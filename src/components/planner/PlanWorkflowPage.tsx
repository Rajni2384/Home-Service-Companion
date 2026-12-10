import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getCategoryConfig } from '../../data/serviceCategories';
import { ServicePlan, WorkflowStep } from '../../types/servicePlan';
import { getPlanDisplayTitle } from '../../utils/planLogic';
import { StepCompareProviders } from './StepCompareProviders';
import { StepPreparation } from './StepPreparation';
import { StepScope } from './StepScope';
import { StepSummary } from './StepSummary';

interface PlanWorkflowPageProps {
  plan: ServicePlan | null;
  onUpdatePlan: (updater: (current: ServicePlan) => ServicePlan) => void;
  onStartNewPlan: () => void;
  onExitToHome: () => void;
}

const WORKFLOW_STEPS: Array<{ step: WorkflowStep; label: string }> = [
  { step: 1, label: 'Scope & Requirements' },
  { step: 2, label: 'Visit Preparation' },
  { step: 3, label: 'Compare Providers' },
  { step: 4, label: 'Summary & Decision' },
];

export function PlanWorkflowPage({
  plan,
  onUpdatePlan,
  onStartNewPlan,
  onExitToHome,
}: PlanWorkflowPageProps) {
  if (!plan) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-semibold text-[#13423C]">
          No active service plan selected
        </h1>
        <p className="text-sm text-[#58615D]">
          Start a fresh plan or choose a saved plan from Home.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onStartNewPlan}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
          >
            Start new plan
          </button>
          <button
            type="button"
            onClick={onExitToHome}
            className="px-5 py-2.5 text-sm font-medium text-[#13423C] border border-[#D5C9B8] rounded-lg cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const category = getCategoryConfig(plan.categoryId);

  const goToStep = (step: WorkflowStep) => {
    onUpdatePlan((current) => ({ ...current, currentStep: step }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Workflow Context Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div className="space-y-1 min-w-0">
          <button
            type="button"
            onClick={onExitToHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#58615D] hover:text-[#13423C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to saved plans</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#13423C] truncate">
            {getPlanDisplayTitle(plan)}
          </h1>
          <p className="text-xs text-[#58615D] tabular-nums">
            {category.label} · Step {plan.currentStep} of 4 · Saved automatically in browser
          </p>
        </div>
      </div>

      {/* 4-Step Interactive Stepper */}
      <nav aria-label="Plan workflow steps" className="no-print">
        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-xl bg-[#F4EFE6] border border-[#E6DDD0]">
          {WORKFLOW_STEPS.map((item) => {
            const isActive = plan.currentStep === item.step;
            const isPast = plan.currentStep > item.step;
            return (
              <li key={item.step}>
                <button
                  type="button"
                  onClick={() => goToStep(item.step)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-[#13423C] text-[#FBF9F5]'
                      : isPast
                      ? 'bg-[#FBF9F5] text-[#13423C] hover:bg-[#FBF9F5]/80'
                      : 'text-[#58615D] hover:text-[#13423C] hover:bg-[#FBF9F5]/60'
                  }`}
                >
                  <span
                    className={`font-mono text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0 tabular-nums ${
                      isActive
                        ? 'bg-[#C2462E] text-white'
                        : isPast
                        ? 'bg-[#E6DDD0] text-[#13423C]'
                        : 'bg-[#E6DDD0]/70 text-[#58615D]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="text-xs sm:text-sm font-medium truncate">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Active Step Content */}
      <div className="rounded-2xl border border-[#E6DDD0] bg-[#FBF9F5] p-5 sm:p-8 print:border-0 print:p-0 print:bg-white">
        {plan.currentStep === 1 && (
          <StepScope plan={plan} onUpdatePlan={onUpdatePlan} />
        )}
        {plan.currentStep === 2 && (
          <StepPreparation plan={plan} onUpdatePlan={onUpdatePlan} />
        )}
        {plan.currentStep === 3 && (
          <StepCompareProviders plan={plan} onUpdatePlan={onUpdatePlan} />
        )}
        {plan.currentStep === 4 && (
          <StepSummary plan={plan} onUpdatePlan={onUpdatePlan} />
        )}
      </div>

      {/* Bottom Step Navigation */}
      <div className="flex items-center justify-between gap-4 pt-2 no-print">
        <div>
          {plan.currentStep > 1 && (
            <button
              type="button"
              onClick={() => goToStep((plan.currentStep - 1) as WorkflowStep)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#13423C] bg-[#F4EFE6] hover:bg-[#E6DDD0] rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous step</span>
            </button>
          )}
        </div>

        <div>
          {plan.currentStep < 4 ? (
            <button
              type="button"
              onClick={() => goToStep((plan.currentStep + 1) as WorkflowStep)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
            >
              <span>Continue to Step {plan.currentStep + 1}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onExitToHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] bg-[#13423C] hover:bg-[#0E332E] rounded-lg transition-colors cursor-pointer"
            >
              <span>Done — Return to Home</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
