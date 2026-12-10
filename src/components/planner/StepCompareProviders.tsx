import { FormEvent, useState } from 'react';
import { CheckCircle2, Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { getCategoryConfig } from '../../data/serviceCategories';
import { ProviderQuote, ServicePlan } from '../../types/servicePlan';
import {
  formatCurrency,
  generateId,
  parseQuotedPrice,
  summarizeProviders,
  updateProviderQuote,
} from '../../utils/planLogic';

interface StepCompareProvidersProps {
  plan: ServicePlan;
  onUpdatePlan: (updater: (current: ServicePlan) => ServicePlan) => void;
}

interface ProviderFormState {
  name: string;
  quotedPrice: string;
  priceType: ProviderQuote['priceType'];
  availability: string;
  warrantyTerms: string;
  licenseVerified: boolean;
  insuredVerified: boolean;
  includedScope: string;
  notes: string;
}

const INITIAL_FORM: ProviderFormState = {
  name: '',
  quotedPrice: '',
  priceType: 'estimate',
  availability: '',
  warrantyTerms: '',
  licenseVerified: false,
  insuredVerified: false,
  includedScope: '',
  notes: '',
};

function providerToFormState(provider: ProviderQuote): ProviderFormState {
  return {
    name: provider.name,
    quotedPrice: provider.quotedPrice !== null ? String(provider.quotedPrice) : '',
    priceType: provider.priceType,
    availability: provider.availability,
    warrantyTerms: provider.warrantyTerms,
    licenseVerified: provider.licenseVerified,
    insuredVerified: provider.insuredVerified,
    includedScope: provider.includedScope,
    notes: provider.notes,
  };
}

export function StepCompareProviders({ plan, onUpdatePlan }: StepCompareProvidersProps) {
  const [form, setForm] = useState<ProviderFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [editingProviderId, setEditingProviderId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<ProviderFormState>(INITIAL_FORM);
  const [editError, setEditError] = useState('');
  const category = getCategoryConfig(plan.categoryId);
  const summary = summarizeProviders(plan.providers);

  const handleAddProvider = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    if (!trimmedName) {
      setFormError('Enter a provider or company name to add them to your comparison.');
      return;
    }

    const newProvider: ProviderQuote = {
      id: generateId('prov'),
      name: trimmedName,
      quotedPrice: parseQuotedPrice(form.quotedPrice),
      priceType: form.priceType,
      availability: form.availability.trim(),
      warrantyTerms: form.warrantyTerms.trim(),
      licenseVerified: form.licenseVerified,
      insuredVerified: form.insuredVerified,
      includedScope: form.includedScope.trim(),
      notes: form.notes.trim(),
    };

    onUpdatePlan((current) => ({
      ...current,
      providers: [...current.providers, newProvider],
      selectedProviderId: current.selectedProviderId ?? newProvider.id,
    }));

    setForm(INITIAL_FORM);
    setFormError('');
  };

  const handleStartEditing = (provider: ProviderQuote) => {
    setEditingProviderId(provider.id);
    setEditForm(providerToFormState(provider));
    setEditError('');
  };

  const handleCancelEditing = () => {
    setEditingProviderId(null);
    setEditError('');
  };

  const handleSaveEditedProvider = (e: FormEvent, providerId: string) => {
    e.preventDefault();
    const trimmedName = editForm.name.trim();
    if (!trimmedName) {
      setEditError('Provider name is required.');
      return;
    }

    const updatedProvider: ProviderQuote = {
      id: providerId,
      name: trimmedName,
      quotedPrice: parseQuotedPrice(editForm.quotedPrice),
      priceType: editForm.priceType,
      availability: editForm.availability.trim(),
      warrantyTerms: editForm.warrantyTerms.trim(),
      licenseVerified: editForm.licenseVerified,
      insuredVerified: editForm.insuredVerified,
      includedScope: editForm.includedScope.trim(),
      notes: editForm.notes.trim(),
    };

    onUpdatePlan((current) => updateProviderQuote(current, updatedProvider));
    setEditingProviderId(null);
    setEditError('');
  };

  const handleSelectProvider = (providerId: string) => {
    onUpdatePlan((current) => ({
      ...current,
      selectedProviderId:
        current.selectedProviderId === providerId ? null : providerId,
    }));
  };

  const handleRemoveProvider = (providerId: string) => {
    if (editingProviderId === providerId) {
      setEditingProviderId(null);
      setEditError('');
    }
    onUpdatePlan((current) => ({
      ...current,
      providers: current.providers.filter((p) => p.id !== providerId),
      selectedProviderId:
        current.selectedProviderId === providerId ? null : current.selectedProviderId,
    }));
  };

  return (
    <div className="space-y-10">
      {/* Add Provider Quote Form */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13423C]">
            Log service provider quotes
          </h2>
          <p className="text-sm text-[#58615D] mt-1">
            Add 2 or 3 providers you contacted to compare pricing, availability, and credentials side by side.
          </p>
        </div>

        <form
          onSubmit={handleAddProvider}
          className="p-5 sm:p-6 rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]/55 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="provider-name" className="block text-sm font-medium text-[#13423C]">
                Provider or company name *
              </label>
              <input
                id="provider-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (formError) setFormError('');
                }}
                placeholder="e.g., Northside Plumbing Co."
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="provider-price" className="block text-sm font-medium text-[#13423C]">
                Quoted amount (₹)
              </label>
              <input
                id="provider-price"
                type="number"
                min="0"
                step="1"
                value={form.quotedPrice}
                onChange={(e) => setForm((prev) => ({ ...prev, quotedPrice: e.target.value }))}
                placeholder="e.g., 2500"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] tabular-nums focus:outline-none focus:border-[#13423C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="provider-price-type" className="block text-sm font-medium text-[#13423C]">
                Quote structure
              </label>
              <select
                id="provider-price-type"
                value={form.priceType}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    priceType: e.target.value as ProviderQuote['priceType'],
                  }))
                }
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
              >
                <option value="fixed">Flat / Fixed quote</option>
                <option value="estimate">Written estimate</option>
                <option value="hourly">Hourly + materials</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="provider-availability" className="block text-sm font-medium text-[#13423C]">
                Earliest availability
              </label>
              <input
                id="provider-availability"
                type="text"
                value={form.availability}
                onChange={(e) => setForm((prev) => ({ ...prev, availability: e.target.value }))}
                placeholder="e.g., Thursday 9am–11am"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="provider-warranty" className="block text-sm font-medium text-[#13423C]">
                Warranty or workmanship terms
              </label>
              <input
                id="provider-warranty"
                type="text"
                value={form.warrantyTerms}
                onChange={(e) => setForm((prev) => ({ ...prev, warrantyTerms: e.target.value }))}
                placeholder="e.g., 90-day labor warranty, 1-year parts"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="provider-scope" className="block text-sm font-medium text-[#13423C]">
                What is included in the quote?
              </label>
              <input
                id="provider-scope"
                type="text"
                value={form.includedScope}
                onChange={(e) => setForm((prev) => ({ ...prev, includedScope: e.target.value }))}
                placeholder="e.g., Diagnostic fee waived with repair; shutoff valve included"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="provider-notes" className="block text-sm font-medium text-[#13423C]">
                Communication &amp; reliability notes
              </label>
              <input
                id="provider-notes"
                type="text"
                value={form.notes}
                onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="e.g., Answered promptly, explained options clearly"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#1D2421] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.licenseVerified}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, licenseVerified: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#13423C]"
                />
                <span>License verified</span>
              </label>

              <label className="inline-flex items-center gap-2 text-sm text-[#1D2421] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.insuredVerified}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, insuredVerified: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#13423C]"
                />
                <span>Insurance confirmed</span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to comparison</span>
            </button>
          </div>

          {formError && (
            <p role="alert" className="text-sm font-medium text-[#C2462E]">
              {formError}
            </p>
          )}
        </form>
      </section>

      {/* Side-by-Side Comparison View */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-[#13423C]">
            Side-by-side comparison ({summary.totalCount})
          </h3>
          {summary.totalCount > 0 && (
            <p className="text-xs sm:text-sm text-[#58615D] tabular-nums">
              {summary.lowestPrice !== null
                ? `Quoted range: ${formatCurrency(summary.lowestPrice)}${
                    summary.highestPrice !== null && summary.highestPrice !== summary.lowestPrice
                      ? ` – ${formatCurrency(summary.highestPrice)}`
                      : ''
                  }`
                : 'No dollar amounts entered yet'}
              <span aria-hidden="true"> · </span>
              <span>{summary.verifiedCount} fully licensed &amp; insured</span>
            </p>
          )}
        </div>

        {plan.providers.length === 0 ? (
          <div className="rounded-xl border border-[#E6DDD0] bg-[#FBF9F5] p-8 text-center space-y-2">
            <p className="font-display text-lg font-semibold text-[#13423C]">
              No providers added yet
            </p>
            <p className="text-sm text-[#58615D] max-w-md mx-auto">
              Use the form above to record quotes as you speak with local pros. Even comparing two quotes makes scope differences immediately visible.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.providers.map((provider) => {
              const isPreferred = plan.selectedProviderId === provider.id;
              const isEditing = editingProviderId === provider.id;

              if (isEditing) {
                return (
                  <form
                    key={provider.id}
                    onSubmit={(e) => handleSaveEditedProvider(e, provider.id)}
                    aria-label={`Edit ${provider.name}`}
                    className={`p-5 rounded-xl border space-y-4 ${
                      isPreferred
                        ? 'bg-[#F4EFE6]/85 border-[#13423C]'
                        : 'bg-[#FBF9F5] border-[#13423C]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E6DDD0]">
                      <p className="text-xs font-semibold text-[#13423C]">
                        Editing provider{isPreferred ? ' · Preferred selection' : ''}
                      </p>
                      <button
                        type="button"
                        onClick={handleCancelEditing}
                        className="min-h-[44px] sm:min-h-0 px-2.5 py-2 sm:p-0 text-xs font-medium text-[#58615D] hover:text-[#13423C] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-name-${provider.id}`}
                          className="block text-xs font-medium text-[#13423C]"
                        >
                          Provider name *
                        </label>
                        <input
                          id={`edit-name-${provider.id}`}
                          type="text"
                          value={editForm.name}
                          onChange={(e) => {
                            setEditForm((prev) => ({ ...prev, name: e.target.value }));
                            if (editError) setEditError('');
                          }}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label
                            htmlFor={`edit-price-${provider.id}`}
                            className="block text-xs font-medium text-[#13423C]"
                          >
                            Quoted price (₹)
                          </label>
                          <input
                            id={`edit-price-${provider.id}`}
                            type="number"
                            min="0"
                            step="1"
                            value={editForm.quotedPrice}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, quotedPrice: e.target.value }))
                            }
                            placeholder="e.g., 2500"
                            className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] tabular-nums focus:outline-none focus:border-[#13423C]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor={`edit-price-type-${provider.id}`}
                            className="block text-xs font-medium text-[#13423C]"
                          >
                            Estimate type
                          </label>
                          <select
                            id={`edit-price-type-${provider.id}`}
                            value={editForm.priceType}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                priceType: e.target.value as ProviderQuote['priceType'],
                              }))
                            }
                            className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
                          >
                            <option value="fixed">Flat / Fixed quote</option>
                            <option value="estimate">Written estimate</option>
                            <option value="hourly">Hourly + materials</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label
                            htmlFor={`edit-availability-${provider.id}`}
                            className="block text-xs font-medium text-[#13423C]"
                          >
                            Availability
                          </label>
                          <input
                            id={`edit-availability-${provider.id}`}
                            type="text"
                            value={editForm.availability}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, availability: e.target.value }))
                            }
                            placeholder="e.g., Thursday 9am–11am"
                            className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor={`edit-warranty-${provider.id}`}
                            className="block text-xs font-medium text-[#13423C]"
                          >
                            Warranty details
                          </label>
                          <input
                            id={`edit-warranty-${provider.id}`}
                            type="text"
                            value={editForm.warrantyTerms}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, warrantyTerms: e.target.value }))
                            }
                            placeholder="e.g., 90-day labor warranty"
                            className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-scope-${provider.id}`}
                          className="block text-xs font-medium text-[#13423C]"
                        >
                          Included scope
                        </label>
                        <input
                          id={`edit-scope-${provider.id}`}
                          type="text"
                          value={editForm.includedScope}
                          onChange={(e) =>
                            setEditForm((prev) => ({ ...prev, includedScope: e.target.value }))
                          }
                          className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-notes-${provider.id}`}
                          className="block text-xs font-medium text-[#13423C]"
                        >
                          Notes
                        </label>
                        <input
                          id={`edit-notes-${provider.id}`}
                          type="text"
                          value={editForm.notes}
                          onChange={(e) =>
                            setEditForm((prev) => ({ ...prev, notes: e.target.value }))
                          }
                          className="w-full px-3 py-2 text-sm rounded-lg border border-[#D5C9B8] bg-[#FBF9F5] text-[#1D2421] focus:outline-none focus:border-[#13423C]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#1D2421] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editForm.licenseVerified}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                licenseVerified: e.target.checked,
                              }))
                            }
                            className="w-4 h-4 accent-[#13423C]"
                          />
                          <span>License verified</span>
                        </label>

                        <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#1D2421] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editForm.insuredVerified}
                            onChange={(e) =>
                              setEditForm((prev) => ({
                                ...prev,
                                insuredVerified: e.target.checked,
                              }))
                            }
                            className="w-4 h-4 accent-[#13423C]"
                          />
                          <span>Insurance confirmed</span>
                        </label>
                      </div>
                    </div>

                    {editError && (
                      <p role="alert" className="text-xs font-medium text-[#C2462E]">
                        {editError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-[#E6DDD0]">
                      <button
                        type="button"
                        onClick={handleCancelEditing}
                        className="min-h-[44px] sm:min-h-0 px-3.5 py-2 text-xs font-medium text-[#58615D] hover:text-[#13423C] border border-[#D5C9B8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold text-white bg-[#C2462E] hover:bg-[#A83A25] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Save changes
                      </button>
                    </div>
                  </form>
                );
              }

              return (
                <div
                  key={provider.id}
                  className={`p-5 rounded-xl border transition-colors flex flex-col justify-between gap-4 ${
                    isPreferred
                      ? 'bg-[#F4EFE6]/80 border-[#13423C]'
                      : 'bg-[#FBF9F5] border-[#E6DDD0]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-[#255E56] tabular-nums">
                          {provider.priceType === 'fixed'
                            ? 'Fixed quote'
                            : provider.priceType === 'hourly'
                            ? 'Hourly + materials'
                            : 'Written estimate'}
                          {isPreferred ? ' · Preferred selection' : ''}
                        </p>
                        <h4 className="font-display text-lg font-semibold text-[#13423C] mt-0.5">
                          {provider.name}
                        </h4>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-mono text-lg font-semibold text-[#13423C] tabular-nums">
                          {formatCurrency(provider.quotedPrice)}
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 gap-2 text-sm border-t border-[#E6DDD0] pt-3">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#58615D]">Availability</dt>
                        <dd className="text-[#1D2421] font-medium text-right">
                          {provider.availability || 'Not specified'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#58615D]">Credentials</dt>
                        <dd className="text-[#1D2421] font-medium text-right">
                          {provider.licenseVerified ? 'Licensed' : 'License unverified'}
                          {' · '}
                          {provider.insuredVerified ? 'Insured' : 'Insurance unverified'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#58615D]">Warranty</dt>
                        <dd className="text-[#1D2421] text-right">
                          {provider.warrantyTerms || 'Not specified'}
                        </dd>
                      </div>
                    </dl>

                    {(provider.includedScope || provider.notes) && (
                      <div className="border-t border-[#E6DDD0] pt-3 space-y-1.5 text-xs text-[#58615D] leading-relaxed">
                        {provider.includedScope && (
                          <p>
                            <span className="font-semibold text-[#13423C]">Scope: </span>
                            {provider.includedScope}
                          </p>
                        )}
                        {provider.notes && (
                          <p>
                            <span className="font-semibold text-[#13423C]">Notes: </span>
                            {provider.notes}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6DDD0]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectProvider(provider.id);
                      }}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isPreferred
                          ? 'bg-[#13423C] text-[#FBF9F5]'
                          : 'bg-[#F4EFE6] text-[#13423C] hover:bg-[#E6DDD0]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isPreferred ? 'Preferred choice' : 'Mark as preferred'}</span>
                    </button>

                    <div className="flex items-center justify-between sm:justify-end gap-3 flex-1 sm:flex-initial">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartEditing(provider);
                        }}
                        aria-label={`Edit ${provider.name}`}
                        className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-3.5 py-2 text-xs font-medium text-[#13423C] border border-[#E6DDD0] sm:border-transparent hover:bg-[#F4EFE6] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit Provider</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveProvider(provider.id);
                        }}
                        aria-label={`Remove ${provider.name}`}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 p-2.5 sm:p-2 text-[#58615D] hover:text-[#C2462E] rounded-lg transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Questions to ask providers */}
      <section className="rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]/55 p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#13423C]">
          <ShieldCheck className="w-4 h-4 text-[#255E56]" aria-hidden="true" />
          <h3 className="text-sm font-semibold">
            Questions to ask {category.label.toLowerCase()} providers before booking
          </h3>
        </div>
        <ul className="space-y-2 text-sm text-[#58615D]">
          {category.questionsToAskProviders.map((q) => (
            <li key={q}>· {q}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
