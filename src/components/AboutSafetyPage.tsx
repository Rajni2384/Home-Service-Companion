import { useState } from 'react';
import { ArrowRight, Download, ShieldCheck, Trash2 } from 'lucide-react';
import { ServicePlan } from '../types/servicePlan';

interface AboutSafetyPageProps {
  plans: ServicePlan[];
  onClearAllPlans: () => void;
  onStartNewPlan: () => void;
}

export function AboutSafetyPage({
  plans,
  onClearAllPlans,
  onStartNewPlan,
}: AboutSafetyPageProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearedFeedback, setClearedFeedback] = useState(false);

  const handleExportJson = () => {
    const payload = JSON.stringify(plans, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'home-service-companion-plans.json';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleConfirmClear = () => {
    onClearAllPlans();
    setConfirmClear(false);
    setClearedFeedback(true);
    window.setTimeout(() => setClearedFeedback(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <section className="space-y-4 max-w-3xl">
        <p className="text-sm font-medium text-[#255E56]">About / Safety &amp; Privacy</p>
        <h1
          className="font-display text-3xl sm:text-4xl font-semibold text-[#13423C] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          Independent planning built for homeowners, not lead brokers.
        </h1>
        <p className="text-base text-[#58615D] leading-relaxed">
          Home Service Companion is an independent planning workspace. It does not sell contractor leads, push paid listings, or send your home details to external servers. Its single job is to help your household prepare thoughtfully and compare options on fair terms.
        </p>
      </section>

      {/* Home & Visit Safety Checklist */}
      <section
        aria-labelledby="safety-heading"
        className="border-t border-[#E6DDD0] pt-10 space-y-6"
      >
        <div className="flex items-center gap-2.5 text-[#13423C]">
          <ShieldCheck className="w-5 h-5 text-[#255E56]" aria-hidden="true" />
          <h2 id="safety-heading" className="font-display text-2xl font-semibold">
            Household safety &amp; provider vetting practices
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-[#F4EFE6]/55 border border-[#E6DDD0] space-y-2">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              01. Verify licensing and liability coverage
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              For plumbing, electrical, and HVAC work, ask for the company&apos;s trade license number and proof of general liability insurance before confirming work inside your home.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F4EFE6]/55 border border-[#E6DDD0] space-y-2">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              02. Confirm written scope before work starts
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              Request a clear written breakdown separating diagnostic fees, labor, materials, and cleanup. Keep your own scope notes handy so expectations match.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F4EFE6]/55 border border-[#E6DDD0] space-y-2">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              03. Know your shutoffs and emergency disconnects
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              Locate your main water valve, gas shutoff, and electrical breaker panel ahead of time. Clear a safe walking path so technicians do not have to move household items.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F4EFE6]/55 border border-[#E6DDD0] space-y-2">
            <h3 className="font-display text-lg font-semibold text-[#13423C]">
              04. Protect pets, valuables, and household privacy
            </h3>
            <p className="text-sm text-[#58615D] leading-relaxed">
              Secure pets in a quiet room away from propped doors, store sensitive documents or medications out of sight, and arrange for a trusted adult to be home during visits.
            </p>
          </div>
        </div>
      </section>

      {/* Local-First Privacy Controls */}
      <section
        aria-labelledby="privacy-heading"
        className="border-t border-[#E6DDD0] pt-10 space-y-6"
      >
        <div className="space-y-2 max-w-3xl">
          <h2 id="privacy-heading" className="font-display text-2xl font-semibold text-[#13423C]">
            Local-first privacy &amp; data controls
          </h2>
          <p className="text-sm sm:text-base text-[#58615D] leading-relaxed">
            No accounts, logins, analytics trackers, or cloud databases are connected to this application. Every service plan, checklist, and provider quote you enter is stored strictly in your browser&apos;s <code className="font-mono text-xs bg-[#F4EFE6] px-1.5 py-0.5 rounded">localStorage</code> on this device.
          </p>
        </div>

        <div className="rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#13423C] tabular-nums">
              Currently stored on this browser: {plans.length}{' '}
              {plans.length === 1 ? 'service plan' : 'service plans'}
            </p>
            <p className="text-xs text-[#58615D]">
              Export a backup JSON file anytime or clear all locally saved plans from this browser.
            </p>
            {clearedFeedback && (
              <p className="text-xs font-medium text-[#255E56] pt-1">
                All local service plans have been cleared.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportJson}
              disabled={plans.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#13423C] border border-[#D5C9B8] hover:border-[#13423C] disabled:opacity-45 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export JSON</span>
            </button>

            {confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="px-3.5 py-2 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
                >
                  Yes, clear all
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3.5 py-2 text-sm font-medium text-[#58615D] border border-[#E6DDD0] rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                disabled={plans.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#C2462E] border border-[#E6DDD0] hover:bg-[#FBECE8] disabled:opacity-45 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Clear local data</span>
              </button>
            )}
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onStartNewPlan}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer"
          >
            <span>Plan a Service</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
