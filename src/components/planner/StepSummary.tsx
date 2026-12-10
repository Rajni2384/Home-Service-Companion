import { useCallback, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Printer } from 'lucide-react';
import { getCategoryConfig } from '../../data/serviceCategories';
import { PlanStatus, ServicePlan } from '../../types/servicePlan';
import {
  buildPrintableBriefHtml,
  formatCurrency,
  formatPlanSummaryText,
  getPlanDisplayTitle,
  getPrepProgress,
  getStatusLabel,
  getUrgencyLabel,
} from '../../utils/planLogic';

interface StepSummaryProps {
  plan: ServicePlan;
  onUpdatePlan: (updater: (current: ServicePlan) => ServicePlan) => void;
}

const STATUS_OPTIONS: Array<{ value: PlanStatus; label: string }> = [
  { value: 'draft', label: 'In Progress' },
  { value: 'ready', label: 'Ready for Visit' },
  { value: 'completed', label: 'Completed' },
];

export function StepSummary({ plan, onUpdatePlan }: StepSummaryProps) {
  const [copied, setCopied] = useState(false);
  const [printableBriefUrl, setPrintableBriefUrl] = useState<string | null>(null);
  const category = getCategoryConfig(plan.categoryId);
  const prep = getPrepProgress(plan);
  const selectedProvider = plan.providers.find((p) => p.id === plan.selectedProviderId) ?? null;

  useEffect(() => {
    return () => {
      if (printableBriefUrl) {
        URL.revokeObjectURL(printableBriefUrl);
      }
    };
  }, [printableBriefUrl]);

  const handleCopyBrief = async () => {
    const text = formatPlanSummaryText(plan);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is restricted
      setCopied(false);
    }
  };

  const handlePrintBrief = useCallback(() => {
    let beforePrintFired = false;
    const onBeforePrint = () => {
      beforePrintFired = true;
    };
    window.addEventListener('beforeprint', onBeforePrint, { once: true });

    try {
      window.print();
    } catch {
      // Ignore if browser restricts direct print calls
    } finally {
      window.removeEventListener('beforeprint', onBeforePrint);
    }

    const isEmbeddedFrame = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    if (!beforePrintFired && isEmbeddedFrame) {
      const html = buildPrintableBriefHtml(plan);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      setPrintableBriefUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });

      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [plan]);

  useEffect(() => {
    let isEmbeddedFrame = false;
    try {
      isEmbeddedFrame = window.self !== window.top;
    } catch {
      isEmbeddedFrame = true;
    }
    if (!isEmbeddedFrame) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        handlePrintBrief();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrintBrief]);

  return (
    <div className="space-y-8">
      {/* Header & Action Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E6DDD0]">
        <div>
          <p className="text-xs font-medium text-[#255E56]">
            {category.label} · Household Service Brief · Status: {getStatusLabel(plan.status)}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#13423C] mt-1">
            {getPlanDisplayTitle(plan)}
          </h2>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2 no-print">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#13423C] bg-[#F4EFE6] hover:bg-[#E6DDD0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#255E56]" aria-hidden="true" />
                  <span>Copied brief</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy summary</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrintBrief}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#FBF9F5] bg-[#13423C] hover:bg-[#0E332E] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print brief</span>
            </button>
          </div>
          {printableBriefUrl && (
            <a
              href={printableBriefUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#13423C] underline underline-offset-2 hover:text-[#C2462E]"
            >
              <span>Open printable brief in new tab</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Plan Status Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#F4EFE6]/65 border border-[#E6DDD0] no-print">
        <div>
          <p className="text-sm font-semibold text-[#13423C]">Plan status</p>
          <p className="text-xs text-[#58615D]">
            Update this as you move from gathering quotes to completing the visit.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#FBF9F5] border border-[#E6DDD0] w-full sm:w-auto">
          {STATUS_OPTIONS.map((option) => {
            const active = plan.status === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  onUpdatePlan((current) => ({ ...current, status: option.value }))
                }
                className={`flex-1 sm:flex-initial text-center px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#13423C] text-[#FBF9F5]'
                    : 'text-[#58615D] hover:text-[#13423C]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Requirements Summary */}
        <section className="p-6 rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#13423C]">
            Service scope &amp; requirements
          </h3>

          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#58615D]">Property</dt>
              <dd className="font-medium text-[#1D2421] capitalize">
                {plan.requirements.propertyType}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#58615D]">Urgency</dt>
              <dd className="font-medium text-[#1D2421]">
                {getUrgencyLabel(plan.requirements.urgency)}
              </dd>
            </div>
            {plan.requirements.targetWindow && (
              <div className="flex justify-between gap-4">
                <dt className="text-[#58615D]">Preferred window</dt>
                <dd className="font-medium text-[#1D2421] text-right">
                  {plan.requirements.targetWindow}
                </dd>
              </div>
            )}
            {plan.requirements.budgetCap && (
              <div className="flex justify-between gap-4">
                <dt className="text-[#58615D]">Target budget</dt>
                <dd className="font-medium text-[#1D2421] tabular-nums">
                  {plan.requirements.budgetCap}
                </dd>
              </div>
            )}
          </dl>

          <div className="pt-3 border-t border-[#E6DDD0] space-y-2">
            <p className="text-xs font-semibold text-[#13423C]">Description</p>
            <p className="text-sm text-[#58615D] leading-relaxed">
              {plan.requirements.description.trim() || 'No scope description entered yet.'}
            </p>
          </div>

          {category.diagnosticQuestions.some(
            (q) => plan.requirements.diagnosticAnswers[q.id]
          ) && (
            <div className="pt-3 border-t border-[#E6DDD0] space-y-2">
              <p className="text-xs font-semibold text-[#13423C]">Diagnostic notes</p>
              <ul className="space-y-1.5 text-sm text-[#58615D]">
                {category.diagnosticQuestions.map((q) => {
                  const ans = plan.requirements.diagnosticAnswers[q.id];
                  if (!ans) return null;
                  return (
                    <li key={q.id}>
                      <span className="font-medium text-[#1D2421]">{q.prompt}: </span>
                      {ans}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* Preparation & Access Summary */}
        <section className="p-6 rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              Visit readiness
            </h3>
            <span className="text-xs font-medium text-[#255E56] tabular-nums">
              {prep.completed}/{prep.total} tasks complete
            </span>
          </div>

          <ul className="space-y-2 text-sm">
            {plan.prepChecklist.map((item) => (
              <li
                key={item.id}
                className={`flex items-start gap-2 ${
                  item.completed ? 'text-[#58615D] line-through' : 'text-[#1D2421]'
                }`}
              >
                <span className="font-mono text-xs mt-0.5">
                  [{item.completed ? 'x' : ' '}]
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          {(plan.accessNotes.parkingAndEntry ||
            plan.accessNotes.petsOrHouseholdNotes ||
            plan.accessNotes.additionalNotes ||
            plan.accessNotes.shutoffOrPanelKnown) && (
            <div className="pt-3 border-t border-[#E6DDD0] space-y-1.5 text-sm text-[#58615D]">
              <p className="text-xs font-semibold text-[#13423C]">Access &amp; safety</p>
              {plan.accessNotes.shutoffOrPanelKnown && (
                <p>· Main shutoff / breaker panel location verified.</p>
              )}
              {plan.accessNotes.parkingAndEntry && (
                <p>· Parking &amp; entry: {plan.accessNotes.parkingAndEntry}</p>
              )}
              {plan.accessNotes.petsOrHouseholdNotes && (
                <p>· Household / pets: {plan.accessNotes.petsOrHouseholdNotes}</p>
              )}
              {plan.accessNotes.additionalNotes && (
                <p>· Notes: {plan.accessNotes.additionalNotes}</p>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Provider Comparison, Selected Provider & Decision Notes */}
      <section className="p-6 rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] space-y-5">
        <h3 className="font-display text-lg font-semibold text-[#13423C]">
          Provider comparison &amp; decision
        </h3>

        {selectedProvider ? (
          <div className="p-4 rounded-lg bg-[#F4EFE6] border border-[#13423C]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#255E56]">Preferred provider</p>
              <p className="font-display text-lg font-semibold text-[#13423C]">
                {selectedProvider.name}
              </p>
              <p className="text-xs text-[#58615D]">
                Availability: {selectedProvider.availability || 'TBD'}
                {' · '}
                Warranty: {selectedProvider.warrantyTerms || 'Not specified'}
              </p>
              <p className="text-xs text-[#58615D]">
                Licence status: {selectedProvider.licenseVerified ? 'Verified' : 'Not verified'}
                {' · '}
                Insurance status: {selectedProvider.insuredVerified ? 'Confirmed' : 'Not confirmed'}
              </p>
            </div>
            <p className="font-mono text-xl font-semibold text-[#13423C] tabular-nums">
              {formatCurrency(selectedProvider.quotedPrice)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-[#58615D]">
            {plan.providers.length > 0
              ? 'No preferred provider selected yet. Return to Step 3 to mark your preferred choice.'
              : 'No provider quotes recorded yet. You can still use this brief when requesting estimates.'}
          </p>
        )}

        {plan.providers.length > 0 && (
          <div className="space-y-2.5 pt-2 border-t border-[#E6DDD0]">
            <p className="text-xs font-semibold text-[#13423C]">
              Compared providers ({plan.providers.length})
            </p>
            <div className="divide-y divide-[#E6DDD0] border border-[#E6DDD0] rounded-lg">
              {plan.providers.map((provider) => {
                const isPreferred = provider.id === plan.selectedProviderId;
                return (
                  <div
                    key={provider.id}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                  >
                    <div className="space-y-0.5">
                      <p className="font-semibold text-[#13423C]">
                        {provider.name}
                        {isPreferred ? ' (Preferred)' : ''}
                      </p>
                      <p className="text-xs text-[#58615D]">
                        {provider.priceType === 'fixed'
                          ? 'Fixed quote'
                          : provider.priceType === 'hourly'
                          ? 'Hourly + materials'
                          : 'Written estimate'}
                        {' · '}
                        Availability: {provider.availability || 'TBD'}
                        {' · '}
                        Licence status: {provider.licenseVerified ? 'Verified' : 'Not verified'}
                        {' · '}
                        Insurance status: {provider.insuredVerified ? 'Confirmed' : 'Not confirmed'}
                        {provider.warrantyTerms ? ` · Warranty: ${provider.warrantyTerms}` : ''}
                      </p>
                      {provider.includedScope && (
                        <p className="text-xs text-[#58615D]">
                          Scope: {provider.includedScope}
                        </p>
                      )}
                    </div>
                    <p className="font-mono text-sm font-semibold text-[#13423C] tabular-nums shrink-0">
                      {formatCurrency(provider.quotedPrice)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="decision-notes" className="block text-sm font-medium text-[#13423C]">
            Final decision &amp; booking notes
          </label>
          <textarea
            id="decision-notes"
            rows={3}
            value={plan.decisionNotes}
            onChange={(e) =>
              onUpdatePlan((current) => ({ ...current, decisionNotes: e.target.value }))
            }
            placeholder="Record confirmed appointment date, technician name, or payment terms once booked..."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C] print:hidden"
          />
          <p className="hidden print:block text-sm text-[#111111] whitespace-pre-wrap">
            {plan.decisionNotes.trim() || 'No booking notes recorded yet.'}
          </p>
        </div>
      </section>
    </div>
  );
}
