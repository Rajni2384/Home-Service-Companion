import { FormEvent, useState } from 'react';
import { Check, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { getCategoryConfig } from '../../data/serviceCategories';
import { ServicePlan } from '../../types/servicePlan';
import { generateId, getPrepProgress } from '../../utils/planLogic';

interface StepPreparationProps {
  plan: ServicePlan;
  onUpdatePlan: (updater: (current: ServicePlan) => ServicePlan) => void;
}

export function StepPreparation({ plan, onUpdatePlan }: StepPreparationProps) {
  const [newItemLabel, setNewItemLabel] = useState('');
  const category = getCategoryConfig(plan.categoryId);
  const progress = getPrepProgress(plan);

  const toggleItem = (itemId: string) => {
    onUpdatePlan((current) => ({
      ...current,
      prepChecklist: current.prepChecklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      ),
    }));
  };

  const removeItem = (itemId: string) => {
    onUpdatePlan((current) => ({
      ...current,
      prepChecklist: current.prepChecklist.filter((item) => item.id !== itemId),
    }));
  };

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newItemLabel.trim();
    if (!trimmed) return;

    onUpdatePlan((current) => ({
      ...current,
      prepChecklist: [
        ...current.prepChecklist,
        {
          id: generateId('prep_custom'),
          label: trimmed,
          completed: false,
          isDefault: false,
        },
      ],
    }));
    setNewItemLabel('');
  };

  return (
    <div className="space-y-10">
      {/* Preparation Checklist */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13423C]">
              Visit preparation checklist
            </h2>
            <p className="text-sm text-[#58615D] mt-1">
              Tailored for {category.label.toLowerCase()}. Check off tasks as you ready your home.
            </p>
          </div>
          <div className="text-sm font-medium text-[#13423C] tabular-nums shrink-0">
            {progress.completed} of {progress.total} completed ({progress.percentage}%)
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="h-2 w-full rounded-full bg-[#E6DDD0] overflow-hidden"
          role="progressbar"
          aria-valuenow={progress.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#13423C] transition-[width] duration-200"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>

        {/* Checklist Items */}
        <div className="divide-y divide-[#E6DDD0] border border-[#E6DDD0] rounded-xl bg-[#FBF9F5]">
          {plan.prepChecklist.length === 0 ? (
            <p className="p-6 text-sm text-[#58615D]">
              No checklist items yet. Add a custom reminder below.
            </p>
          ) : (
            plan.prepChecklist.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-4 hover:bg-[#F4EFE6]/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex items-start gap-3.5 text-left flex-1 min-w-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#13423C] rounded-md"
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      item.completed
                        ? 'bg-[#13423C] border-[#13423C] text-white'
                        : 'bg-[#FBF9F5] border-[#D5C9B8]'
                    }`}
                  >
                    {item.completed && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </span>
                  <span
                    className={`text-sm leading-relaxed ${
                      item.completed ? 'line-through text-[#58615D]' : 'text-[#1D2421]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove checklist item: ${item.label}`}
                  className="p-2 text-[#58615D] hover:text-[#C2462E] rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Add Custom Item */}
        <form onSubmit={handleAddItem} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newItemLabel}
            onChange={(e) => setNewItemLabel(e.target.value)}
            placeholder="Add a custom preparation step (e.g., Move car from driveway)"
            aria-label="Custom preparation task"
            className="flex-1 px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
          />
          <button
            type="submit"
            disabled={!newItemLabel.trim()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FBF9F5] bg-[#13423C] hover:bg-[#0E332E] disabled:opacity-45 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add task</span>
          </button>
        </form>
      </section>

      {/* Safety Notes for this Category */}
      <section className="rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]/65 p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#C2462E]">
          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          <h3 className="text-sm font-semibold">
            {category.label} safety reminders
          </h3>
        </div>
        <ul className="space-y-2 text-sm text-[#58615D]">
          {category.safetyNotes.map((note) => (
            <li key={note} className="leading-relaxed">
              · {note}
            </li>
          ))}
        </ul>
      </section>

      {/* Access & Household Logistics */}
      <section className="border-t border-[#E6DDD0] pt-8 space-y-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13423C]">
            Access &amp; household logistics
          </h2>
          <p className="text-sm text-[#58615D] mt-1">
            Record details you may want to share before the technician arrives.
          </p>
        </div>

        <label className="flex items-center gap-3 p-4 rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] cursor-pointer">
          <input
            type="checkbox"
            checked={plan.accessNotes.shutoffOrPanelKnown}
            onChange={(e) =>
              onUpdatePlan((current) => ({
                ...current,
                accessNotes: {
                  ...current.accessNotes,
                  shutoffOrPanelKnown: e.target.checked,
                },
              }))
            }
            className="w-4 h-4 accent-[#13423C]"
          />
          <span className="text-sm font-medium text-[#1D2421]">
            I know where the main water shutoff / breaker panel is located and verified clear access.
          </span>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="parking-entry" className="block text-sm font-medium text-[#13423C]">
              Parking &amp; entry instructions
            </label>
            <input
              id="parking-entry"
              type="text"
              value={plan.accessNotes.parkingAndEntry}
              onChange={(e) =>
                onUpdatePlan((current) => ({
                  ...current,
                  accessNotes: {
                    ...current.accessNotes,
                    parkingAndEntry: e.target.value,
                  },
                }))
              }
              placeholder="e.g., Park in guest spot #4; call buzzer 202 on arrival"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pets-notes" className="block text-sm font-medium text-[#13423C]">
              Pets or household considerations
            </label>
            <input
              id="pets-notes"
              type="text"
              value={plan.accessNotes.petsOrHouseholdNotes}
              onChange={(e) =>
                onUpdatePlan((current) => ({
                  ...current,
                  accessNotes: {
                    ...current.accessNotes,
                    petsOrHouseholdNotes: e.target.value,
                  },
                }))
              }
              placeholder="e.g., Indoor cat—please close front door promptly"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="additional-access" className="block text-sm font-medium text-[#13423C]">
            Additional visit-day reminders
          </label>
          <textarea
            id="additional-access"
            rows={2}
            value={plan.accessNotes.additionalNotes}
            onChange={(e) =>
              onUpdatePlan((current) => ({
                ...current,
                accessNotes: {
                  ...current.accessNotes,
                  additionalNotes: e.target.value,
                },
              }))
            }
            placeholder="e.g., Shoe covers requested for upstairs carpet; work-from-home call at 2pm"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] placeholder:text-[#58615D]/65 focus:outline-none focus:border-[#13423C] focus:ring-1 focus:ring-[#13423C]"
          />
        </div>
      </section>
    </div>
  );
}
