import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/serviceCategories';
import { ServiceCategoryId } from '../types/servicePlan';
import { CategoryIcon } from './CategoryIcon';

interface HowThisWorksPageProps {
  onStartNewPlan: (categoryId?: ServiceCategoryId) => void;
}

export function HowThisWorksPage({ onStartNewPlan }: HowThisWorksPageProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<ServiceCategoryId>('plumbing');
  const [imageError, setImageError] = useState(false);

  const selectedCategory =
    SERVICE_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? SERVICE_CATEGORIES[0];

  const workflowSteps = [
    {
      number: '01',
      title: 'Scope & Requirements',
      detail:
        'Pick one of seven household service categories, record your property type and urgency, and answer guided diagnostic questions that surface the facts contractors ask first.',
    },
    {
      number: '02',
      title: 'Visit Preparation',
      detail:
        'Work through a checklist tailored to the trade—from clearing under-sink cabinets or breaker panels to noting parking, entry instructions, and pet containment.',
    },
    {
      number: '03',
      title: 'Provider Comparison',
      detail:
        'Log estimates from multiple providers in one structured view. Compare quoted amounts, pricing models, availability, license/insurance verification, and warranty terms.',
    },
    {
      number: '04',
      title: 'Plan Summary & Decision',
      detail:
        'Review your complete household service brief, copy a clean text summary to send when confirming an appointment, or print a checklist for visit day.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <p className="text-sm font-medium text-[#255E56]">How Home Service Companion works</p>
          <h1
            className="font-display text-3xl sm:text-4xl font-semibold text-[#13423C] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Four steady steps from an unclear household task to a confident visit.
          </h1>
          <p className="text-base text-[#58615D] leading-relaxed max-w-2xl">
            Most service frustration happens before work begins—unclear scopes, forgotten questions, or estimates that leave out key details. This workspace structures those decisions in plain language.
          </p>
          <div>
            <button
              type="button"
              onClick={() => onStartNewPlan()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
            >
              <span>Plan a Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[240px] rounded-2xl overflow-hidden border border-[#E6DDD0] bg-[#F4EFE6]">
            {!imageError ? (
              <img
                src="/src/assets/images/home_maintenance_craft_1796647841551.jpg"
                alt="Organized oak home workbench with linen project notebook and brass wrench"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 text-center text-sm text-[#58615D]">
                Calm home preparation workspace
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4 Workflow Stages */}
      <section aria-labelledby="stages-heading" className="border-t border-[#E6DDD0] pt-12">
        <h2
          id="stages-heading"
          className="font-display text-2xl sm:text-3xl font-semibold text-[#13423C] mb-8"
        >
          Inside every service plan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workflowSteps.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-xl bg-[#F4EFE6]/55 border border-[#E6DDD0] space-y-2.5"
            >
              <p className="font-mono text-xs font-medium text-[#C2462E] tabular-nums">
                Step {step.number}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#13423C]">
                {step.title}
              </h3>
              <p className="text-sm text-[#58615D] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Category Preparation Preview */}
      <section aria-labelledby="preview-heading" className="border-t border-[#E6DDD0] pt-12 space-y-6">
        <div className="space-y-2">
          <h2
            id="preview-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#13423C]"
          >
            Preview guidance by service category
          </h2>
          <p className="text-sm sm:text-base text-[#58615D]">
            Inspect the preparation checklist and vetting questions tailored for each trade.
          </p>
        </div>

        {/* Interactive category selector tabs */}
        <div
          role="tablist"
          aria-label="Service category preview"
          className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#F4EFE6] border border-[#E6DDD0]"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = category.id === selectedCategoryId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#13423C] text-[#FBF9F5]'
                    : 'text-[#58615D] hover:text-[#13423C] hover:bg-[#FBF9F5]/70'
                }`}
              >
                <CategoryIcon categoryId={category.id} className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Preview Panel */}
        <div className="rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6DDD0]">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#13423C]">
                {selectedCategory.label}
              </h3>
              <p className="text-sm text-[#58615D] mt-1">
                {selectedCategory.shortSummary} Typical visit window: {selectedCategory.typicalVisitWindow}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartNewPlan(selectedCategory.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Plan {selectedCategory.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#13423C]">
                Default visit preparation checklist
              </h4>
              <ul className="space-y-2.5">
                {selectedCategory.defaultPrepChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#58615D]">
                    <Check className="w-4 h-4 text-[#255E56] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#13423C]">
                Smart questions to ask providers
              </h4>
              <ul className="space-y-2.5">
                {selectedCategory.questionsToAskProviders.map((question) => (
                  <li key={question} className="text-sm text-[#58615D] leading-relaxed">
                    · {question}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
