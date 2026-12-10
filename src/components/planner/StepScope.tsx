import { SERVICE_CATEGORIES, getCategoryConfig } from '../../data/serviceCategories';
import {
  PropertyType,
  ServiceCategoryId,
  ServicePlan,
  UrgencyLevel,
} from '../../types/servicePlan';
import { switchPlanCategory } from '../../utils/planLogic';
import { CategoryIcon } from '../CategoryIcon';

interface StepScopeProps {
  plan: ServicePlan;
  onUpdatePlan: (updater: (current: ServicePlan) => ServicePlan) => void;
}

const PROPERTY_OPTIONS: Array<{ value: PropertyType; label: string }> = [
  { value: 'house', label: 'Single-family house' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'condo', label: 'Condo' },
];

const URGENCY_OPTIONS: Array<{ value: UrgencyLevel; label: string; hint: string }> = [
  { value: 'urgent', label: 'Urgent', hint: '24–48 hours' },
  { value: 'soon', label: 'Soon', hint: 'This week' },
  { value: 'routine', label: 'Flexible', hint: 'Routine planning' },
];

export function StepScope({ plan, onUpdatePlan }: StepScopeProps) {
  const category = getCategoryConfig(plan.categoryId);

  const handleCategoryChange = (categoryId: ServiceCategoryId) => {
    onUpdatePlan((current) => switchPlanCategory(current, categoryId));
  };

  const handleDiagnosticAnswer = (questionId: string, value: string) => {
    onUpdatePlan((current) => ({
      ...current,
      requirements: {
        ...current.requirements,
        diagnosticAnswers: {
          ...current.requirements.diagnosticAnswers,
          [questionId]: value,
        },
      },
    }));
  };

  return (
    <div className="space-y-10">
      {/* Service Category Selection */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13423C]">
            1. What kind of home service do you need?
          </h2>
          <p className="text-sm text-[#58615D] mt-1">
            Selecting a category tailors your requirement prompts and visit preparation checklist.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SERVICE_CATEGORIES.map((item) => {
            const isSelected = item.id === plan.categoryId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCategoryChange(item.id)}
                aria-pressed={isSelected}
                className={`text-left p-4 rounded-xl border transition-colors duration-150 flex items-start gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C] ${
                  isSelected
                    ? 'bg-[#13423C] text-[#FBF9F5] border-[#13423C]'
                    : 'bg-[#FBF9F5] text-[#1D2421] border-[#E6DDD0] hover:border-[#13423C]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#255E56] text-[#FBF9F5]' : 'bg-[#F4EFE6] text-[#13423C]'
                  }`}
                >
                  <CategoryIcon categoryId={item.id} className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p
                    className={`text-xs mt-0.5 leading-snug ${
                      isSelected ? 'text-[#FBF9F5]/80' : 'text-[#58615D]'
                    }`}
                  >
                    {item.typicalVisitWindow}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Core Scope Details */}
      <section className="border-t border-[#E6DDD0] pt-8 space-y-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13423C]">
            2. Describe the job &amp; household context
          </h2>
          <p className="text-sm text-[#58615D] mt-1">
            Give your plan a recognizable name and note timing or budget guardrails.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="plan-title" className="block text-sm font-medium text-[#13423C]">
              Plan title
            </label>
            <input
              id="plan-title"
              type="text"
              value={plan.title}
              onChange={(e) =>
                onUpdatePlan((current) => ({ ...current, title: e.target.value }))
              }
              placeholder={`e.g., Kitchen sink leak or ${category.label} checkup`}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="property-type" className="block text-sm font-medium text-[#13423C]">
              Property type
            </label>
            <select
              id="property-type"
              value={plan.requirements.propertyType}
              onChange={(e) =>
                onUpdatePlan((current) => ({
                  ...current,
                  requirements: {
                    ...current.requirements,
                    propertyType: e.target.value as PropertyType,
                  },
                }))
              }
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
            >
              {PROPERTY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-[#13423C]">Urgency</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {URGENCY_OPTIONS.map((option) => {
              const isSelected = plan.requirements.urgency === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    onUpdatePlan((current) => ({
                      ...current,
                      requirements: {
                        ...current.requirements,
                        urgency: option.value,
                      },
                    }))
                  }
                  aria-pressed={isSelected}
                  className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F4EFE6] border-[#13423C] text-[#13423C]'
                      : 'bg-[#FBF9F5] border-[#E6DDD0] text-[#58615D] hover:border-[#D5C9B8]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#13423C]">{option.label}</p>
                  <p className="text-xs text-[#58615D] mt-0.5">{option.hint}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="target-window" className="block text-sm font-medium text-[#13423C]">
              Preferred visit days or hours
            </label>
            <input
              id="target-window"
              type="text"
              value={plan.requirements.targetWindow}
              onChange={(e) =>
                onUpdatePlan((current) => ({
                  ...current,
                  requirements: {
                    ...current.requirements,
                    targetWindow: e.target.value,
                  },
                }))
              }
              placeholder="e.g., Weekday mornings 9am–12pm"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="budget-cap" className="block text-sm font-medium text-[#13423C]">
              Target budget range (optional)
            </label>
            <input
              id="budget-cap"
              type="text"
              value={plan.requirements.budgetCap}
              onChange={(e) =>
                onUpdatePlan((current) => ({
                  ...current,
                  requirements: {
                    ...current.requirements,
                    budgetCap: e.target.value,
                  },
                }))
              }
              placeholder="e.g., ₹2,000 – ₹5,000"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="scope-description" className="block text-sm font-medium text-[#13423C]">
            What needs to be done?
          </label>
          <textarea
            id="scope-description"
            rows={3}
            value={plan.requirements.description}
            onChange={(e) =>
              onUpdatePlan((current) => ({
                ...current,
                requirements: {
                  ...current.requirements,
                  description: e.target.value,
                },
              }))
            }
            placeholder="Summarize the issue, room location, and any visible symptoms or goals..."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
          />
        </div>
      </section>

      {/* Category-Specific Guided Requirement Prompts */}
      <section className="border-t border-[#E6DDD0] pt-8 space-y-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13423C]">
            3. {category.label} requirement prompts
          </h2>
          <p className="text-sm text-[#58615D] mt-1">
            Answering these helps providers give accurate estimates without guesswork.
          </p>
        </div>

        <div className="space-y-5">
          {category.diagnosticQuestions.map((question) => {
            const currentVal = plan.requirements.diagnosticAnswers[question.id] ?? '';
            return (
              <div
                key={question.id}
                className="p-5 rounded-xl bg-[#F4EFE6]/55 border border-[#E6DDD0] space-y-3"
              >
                <label
                  htmlFor={`diag-${question.id}`}
                  className="block text-sm font-semibold text-[#13423C]"
                >
                  {question.prompt}
                </label>

                {question.options && question.options.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {question.options.map((opt) => {
                      const active = currentVal === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleDiagnosticAnswer(question.id, opt)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#13423C] text-[#FBF9F5] border-[#13423C]'
                              : 'bg-[#FBF9F5] text-[#58615D] border-[#D5C9B8] hover:border-[#13423C] hover:text-[#13423C]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                <input
                  id={`diag-${question.id}`}
                  type="text"
                  value={currentVal}
                  onChange={(e) => handleDiagnosticAnswer(question.id, e.target.value)}
                  placeholder={question.placeholder}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
                />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
