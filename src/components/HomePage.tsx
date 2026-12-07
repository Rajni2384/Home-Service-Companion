import { useState } from 'react';
import { ArrowRight, CheckCircle2, Trash2 } from 'lucide-react';
import { CATEGORY_MAP, SERVICE_CATEGORIES } from '../data/serviceCategories';
import { PageRoute, ServiceCategoryId, ServicePlan } from '../types/servicePlan';
import {
  formatShortDate,
  getPlanDisplayTitle,
  getPrepProgress,
  getStatusLabel,
} from '../utils/planLogic';
import { CategoryIcon } from './CategoryIcon';

interface HomePageProps {
  plans: ServicePlan[];
  onStartNewPlan: (categoryId?: ServiceCategoryId) => void;
  onResumePlan: (planId: string) => void;
  onDeletePlan: (planId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({
  plans,
  onStartNewPlan,
  onResumePlan,
  onDeletePlan,
  onNavigate,
}: HomePageProps) {
  const [imageError, setImageError] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  return (
    <div className="space-y-16 sm:space-y-20 pb-8">
      {/* Split Hero Section */}
      <section className="pt-8 sm:pt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-sm font-medium text-[#255E56] mb-3">
                Household service preparation &amp; comparison
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#13423C] leading-[1.12] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Plan every home service visit before anyone rings the bell.
              </h1>
              <p className="text-base sm:text-lg text-[#58615D] leading-relaxed max-w-xl mb-8">
                Clarify what needs attention, prepare your home safely for the technician, and compare provider quotes side by side—saved privately in your browser.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onStartNewPlan()}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C2462E]"
                >
                  <span>Plan a Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="inline-flex items-center px-5 py-3 text-sm sm:text-base font-medium text-[#13423C] bg-[#F4EFE6] hover:bg-[#E6DDD0] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C]"
                >
                  How This Works
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#E6DDD0] bg-[#F4EFE6]">
                {!imageError ? (
                  <img
                    src="/src/assets/images/hero_home_interior_1796647840627.jpg"
                    alt="Calm, sunlit living space with warm ivory walls and forest-teal accents"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F4EFE6] to-[#E6DDD0]">
                    <div className="w-12 h-12 rounded-xl bg-[#13423C] text-[#FBF9F5] flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-semibold text-[#13423C]">
                      Structured Home Care
                    </p>
                    <p className="text-sm text-[#58615D] mt-1 max-w-xs">
                      Organize repair details, prep checklists, and quotes in one calm workspace.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Service Categories Quick Entry */}
      <section aria-labelledby="categories-heading" className="border-y border-[#E6DDD0] bg-[#F4EFE6]/55 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2
                id="categories-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#13423C]"
                style={{ textWrap: 'balance' }}
              >
                Choose a service category to begin
              </h2>
              <p className="text-sm sm:text-base text-[#58615D] mt-1.5">
                Select what you need help with to start a tailored plan at step one.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onStartNewPlan(category.id)}
                className="group text-left p-5 rounded-xl bg-[#FBF9F5] border border-[#E6DDD0] hover:border-[#13423C] transition-colors duration-150 flex flex-col justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C]"
              >
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F4EFE6] text-[#13423C] group-hover:bg-[#13423C] group-hover:text-[#FBF9F5] transition-colors duration-150 flex items-center justify-center">
                    <CategoryIcon categoryId={category.id} className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#13423C]">
                    {category.label}
                  </h3>
                  <p className="text-sm text-[#58615D] leading-relaxed">
                    {category.shortSummary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#E6DDD0]/80 text-xs font-medium text-[#255E56] group-hover:text-[#C2462E] transition-colors">
                  <span>Start {category.label} plan</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Saved Service Plans (from localStorage) */}
      <section aria-labelledby="saved-plans-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="saved-plans-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#13423C]"
            >
              Your saved service plans
            </h2>
            <p className="text-sm text-[#58615D] mt-1">
              Stored locally in this browser. Pick up where you left off anytime.
            </p>
          </div>
          {plans.length > 0 && (
            <button
              type="button"
              onClick={() => onStartNewPlan()}
              className="self-start sm:self-auto px-4 py-2 text-sm font-medium text-[#13423C] border border-[#D5C9B8] hover:border-[#13423C] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              New blank plan
            </button>
          )}
        </div>

        {plans.length === 0 ? (
          <div className="rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]/45 p-8 sm:p-10 text-center">
            <h3 className="font-display text-xl font-semibold text-[#13423C]">
              No saved service plans yet
            </h3>
            <p className="text-sm text-[#58615D] mt-2 max-w-md mx-auto leading-relaxed">
              When you start planning a repair, cleaning, or inspection, your checklist, notes, and provider comparisons save automatically here.
            </p>
            <button
              type="button"
              onClick={() => onStartNewPlan()}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
            >
              <span>Create your first plan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E6DDD0] border border-[#E6DDD0] rounded-xl bg-[#FBF9F5]">
            {plans.map((plan) => {
              const category = CATEGORY_MAP[plan.categoryId] ?? CATEGORY_MAP.other;
              const prep = getPrepProgress(plan);
              const isConfirming = confirmDeleteId === plan.id;

              return (
                <div
                  key={plan.id}
                  className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2.5 text-xs text-[#58615D] tabular-nums">
                      <span className="font-medium text-[#255E56]">{category.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>Step {plan.currentStep} of 4</span>
                      <span aria-hidden="true">·</span>
                      <span>{getStatusLabel(plan.status)}</span>
                      <span aria-hidden="true">·</span>
                      <span>Updated {formatShortDate(plan.updatedAt)}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#13423C] truncate">
                      {getPlanDisplayTitle(plan)}
                    </h3>

                    <p className="text-sm text-[#58615D] tabular-nums">
                      Prep checklist: {prep.completed} of {prep.total} completed
                      <span aria-hidden="true"> · </span>
                      {plan.providers.length}{' '}
                      {plan.providers.length === 1 ? 'provider' : 'providers'} compared
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {isConfirming ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#58615D]">Remove plan?</span>
                        <button
                          type="button"
                          onClick={() => {
                            onDeletePlan(plan.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-3 py-2 text-xs font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-2 text-xs font-medium text-[#58615D] hover:text-[#13423C] rounded-lg border border-[#E6DDD0] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(plan.id)}
                          aria-label={`Delete ${getPlanDisplayTitle(plan)}`}
                          className="p-2.5 text-[#58615D] hover:text-[#C2462E] hover:bg-[#FBECE8] rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onResumePlan(plan.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#FBF9F5] bg-[#13423C] hover:bg-[#0E332E] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Resume plan</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Editorial 3-part Value Breakdown */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#E6DDD0] pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              01. Understand your requirements
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              Answer category-specific prompts so you can describe symptoms, shutoffs, or surface details clearly when requesting quotes.
            </p>
          </div>
          <div className="space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              02. Prepare for the visit
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              Use tailored preparation checklists and access notes to keep work areas safe, clear, and ready before a technician arrives.
            </p>
          </div>
          <div className="space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              03. Compare providers fairly
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              Place quotes, availability windows, licensing checks, and warranty terms side by side so price is never your only data point.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
