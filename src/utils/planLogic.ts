import { getCategoryConfig } from '../data/serviceCategories';
import {
  PrepChecklistItem,
  ProviderQuote,
  ServiceCategoryId,
  ServicePlan,
  UrgencyLevel,
} from '../types/servicePlan';

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function buildDefaultChecklist(categoryId: ServiceCategoryId): PrepChecklistItem[] {
  const config = getCategoryConfig(categoryId);
  return config.defaultPrepChecklist.map((label, index) => ({
    id: generateId(`prep_${index}`),
    label,
    completed: false,
    isDefault: true,
  }));
}

export function createNewPlan(categoryId: ServiceCategoryId = 'other'): ServicePlan {
  const now = new Date().toISOString();
  const config = getCategoryConfig(categoryId);

  return {
    id: generateId('plan'),
    title: categoryId === 'other' ? '' : `${config.label} Visit Plan`,
    categoryId,
    currentStep: 1,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    requirements: {
      description: '',
      propertyType: 'house',
      urgency: 'soon',
      targetWindow: '',
      budgetCap: '',
      diagnosticAnswers: {},
    },
    prepChecklist: buildDefaultChecklist(categoryId),
    accessNotes: {
      shutoffOrPanelKnown: false,
      parkingAndEntry: '',
      petsOrHouseholdNotes: '',
      additionalNotes: '',
    },
    providers: [],
    selectedProviderId: null,
    decisionNotes: '',
  };
}

export function switchPlanCategory(
  plan: ServicePlan,
  nextCategoryId: ServiceCategoryId
): ServicePlan {
  if (plan.categoryId === nextCategoryId) return plan;

  const previousConfig = getCategoryConfig(plan.categoryId);
  const nextConfig = getCategoryConfig(nextCategoryId);

  const customItems = plan.prepChecklist.filter((item) => !item.isDefault);
  const nextDefaults = buildDefaultChecklist(nextCategoryId);

  const shouldUpdateDefaultTitle =
    !plan.title.trim() ||
    plan.title.trim() === `${previousConfig.label} Visit Plan`;

  return {
    ...plan,
    categoryId: nextCategoryId,
    title: shouldUpdateDefaultTitle
      ? nextCategoryId === 'other'
        ? ''
        : `${nextConfig.label} Visit Plan`
      : plan.title,
    prepChecklist: [...nextDefaults, ...customItems],
    updatedAt: new Date().toISOString(),
  };
}

export function getPlanDisplayTitle(plan: ServicePlan): string {
  const trimmed = plan.title.trim();
  if (trimmed) return trimmed;
  const config = getCategoryConfig(plan.categoryId);
  return `${config.label} Service Plan`;
}

export function getPrepProgress(plan: ServicePlan): {
  completed: number;
  total: number;
  percentage: number;
} {
  const total = plan.prepChecklist.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0 };
  const completed = plan.prepChecklist.filter((item) => item.completed).length;
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}

export function getUrgencyLabel(urgency: UrgencyLevel): string {
  switch (urgency) {
    case 'urgent':
      return 'Urgent (24–48 hrs)';
    case 'soon':
      return 'Soon (This week)';
    case 'routine':
      return 'Flexible / Routine';
  }
}

export function getStatusLabel(status: ServicePlan['status']): string {
  switch (status) {
    case 'draft':
      return 'In Progress';
    case 'ready':
      return 'Ready for Visit';
    case 'completed':
      return 'Completed';
  }
}

export interface ProviderComparisonSummary {
  lowestPrice: number | null;
  highestPrice: number | null;
  verifiedCount: number;
  totalCount: number;
}

export function summarizeProviders(providers: ProviderQuote[]): ProviderComparisonSummary {
  const priced = providers
    .map((p) => p.quotedPrice)
    .filter((price): price is number => typeof price === 'number' && !Number.isNaN(price));

  return {
    lowestPrice: priced.length > 0 ? Math.min(...priced) : null,
    highestPrice: priced.length > 0 ? Math.max(...priced) : null,
    verifiedCount: providers.filter((p) => p.licenseVerified && p.insuredVerified).length,
    totalCount: providers.length,
  };
}

export function parseQuotedPrice(raw: string): number | null {
  const cleaned = raw.trim().replace(/[^0-9.]/g, '');
  if (!cleaned) return null;
  const parsed = Number.parseFloat(cleaned);
  return Number.isNaN(parsed) ? null : parsed;
}

export function updateProviderQuote(
  plan: ServicePlan,
  updatedProvider: ProviderQuote
): ServicePlan {
  return {
    ...plan,
    providers: plan.providers.map((provider) =>
      provider.id === updatedProvider.id ? updatedProvider : provider
    ),
    updatedAt: new Date().toISOString(),
  };
}

export function formatCurrency(amount: number | null): string {
  if (amount === null || Number.isNaN(amount)) return 'Not quoted';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

export function formatPlanSummaryText(plan: ServicePlan): string {
  const category = getCategoryConfig(plan.categoryId);
  const prep = getPrepProgress(plan);
  const selectedProvider = plan.providers.find((p) => p.id === plan.selectedProviderId);

  const lines: string[] = [
    `HOME SERVICE PLAN: ${getPlanDisplayTitle(plan)}`,
    `Category: ${category.label}`,
    `Property Type: ${plan.requirements.propertyType}`,
    `Urgency: ${getUrgencyLabel(plan.requirements.urgency)}`,
    plan.requirements.targetWindow ? `Preferred Window: ${plan.requirements.targetWindow}` : '',
    plan.requirements.budgetCap ? `Target Budget: ${plan.requirements.budgetCap}` : '',
    '',
    'SERVICE SCOPE & DETAILS:',
    plan.requirements.description.trim() || 'No description added yet.',
  ];

  const answeredDiagnostics = category.diagnosticQuestions
    .map((q) => {
      const answer = plan.requirements.diagnosticAnswers[q.id];
      return answer ? `- ${q.prompt}: ${answer}` : '';
    })
    .filter(Boolean);

  if (answeredDiagnostics.length > 0) {
    lines.push('', 'DIAGNOSTIC NOTES:', ...answeredDiagnostics);
  }

  lines.push(
    '',
    `VISIT PREPARATION (${prep.completed}/${prep.total} completed):`,
    ...plan.prepChecklist.map((item) => `[${item.completed ? 'x' : ' '}] ${item.label}`)
  );

  if (
    plan.accessNotes.parkingAndEntry ||
    plan.accessNotes.petsOrHouseholdNotes ||
    plan.accessNotes.additionalNotes
  ) {
    lines.push('', 'ACCESS & SAFETY NOTES:');
    if (plan.accessNotes.parkingAndEntry) {
      lines.push(`- Parking & Entry: ${plan.accessNotes.parkingAndEntry}`);
    }
    if (plan.accessNotes.petsOrHouseholdNotes) {
      lines.push(`- Pets / Household: ${plan.accessNotes.petsOrHouseholdNotes}`);
    }
    if (plan.accessNotes.additionalNotes) {
      lines.push(`- Additional Notes: ${plan.accessNotes.additionalNotes}`);
    }
  }

  if (plan.providers.length > 0) {
    lines.push('', 'PROVIDER COMPARISON:');
    plan.providers.forEach((p) => {
      const preferredMark = p.id === plan.selectedProviderId ? ' (PREFERRED)' : '';
      lines.push(
        `- ${p.name}${preferredMark}: ${formatCurrency(p.quotedPrice)} (${p.priceType}) | Availability: ${p.availability || 'TBD'} | Licensed: ${p.licenseVerified ? 'Yes' : 'No'} | Insured: ${p.insuredVerified ? 'Yes' : 'No'}`
      );
      if (p.includedScope) lines.push(`  Scope: ${p.includedScope}`);
    });
  }

  if (selectedProvider) {
    lines.push('', `SELECTED PROVIDER: ${selectedProvider.name}`);
  }

  if (plan.decisionNotes.trim()) {
    lines.push('', 'DECISION NOTES:', plan.decisionNotes.trim());
  }

  return lines.filter((line) => line !== undefined).join('\n');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPrintableBriefHtml(plan: ServicePlan): string {
  const category = getCategoryConfig(plan.categoryId);
  const prep = getPrepProgress(plan);
  const selectedProvider = plan.providers.find((p) => p.id === plan.selectedProviderId) ?? null;
  const title = getPlanDisplayTitle(plan);

  const diagnosticRows = category.diagnosticQuestions
    .map((q) => {
      const answer = plan.requirements.diagnosticAnswers[q.id];
      if (!answer) return '';
      return `<li><strong>${escapeHtml(q.prompt)}:</strong> ${escapeHtml(answer)}</li>`;
    })
    .filter(Boolean)
    .join('');

  const checklistRows = plan.prepChecklist
    .map(
      (item) =>
        `<li class="${item.completed ? 'done' : ''}"><span class="box">[${item.completed ? 'x' : ' '}]</span> <span>${escapeHtml(item.label)}</span></li>`
    )
    .join('');

  const accessLines: string[] = [];
  if (plan.accessNotes.shutoffOrPanelKnown) {
    accessLines.push('<li>Main shutoff / breaker panel location verified.</li>');
  }
  if (plan.accessNotes.parkingAndEntry) {
    accessLines.push(`<li><strong>Parking &amp; entry:</strong> ${escapeHtml(plan.accessNotes.parkingAndEntry)}</li>`);
  }
  if (plan.accessNotes.petsOrHouseholdNotes) {
    accessLines.push(`<li><strong>Household / pets:</strong> ${escapeHtml(plan.accessNotes.petsOrHouseholdNotes)}</li>`);
  }
  if (plan.accessNotes.additionalNotes) {
    accessLines.push(`<li><strong>Notes:</strong> ${escapeHtml(plan.accessNotes.additionalNotes)}</li>`);
  }

  const providerRows = plan.providers
    .map((provider) => {
      const isPreferred = provider.id === plan.selectedProviderId;
      const priceTypeLabel =
        provider.priceType === 'fixed'
          ? 'Fixed quote'
          : provider.priceType === 'hourly'
          ? 'Hourly + materials'
          : 'Written estimate';
      return `
        <div class="provider-row ${isPreferred ? 'preferred-row' : ''}">
          <div class="provider-top">
            <div>
              <strong>${escapeHtml(provider.name)}${isPreferred ? ' (Preferred)' : ''}</strong>
              <div class="meta">
                ${escapeHtml(priceTypeLabel)} · Availability: ${escapeHtml(provider.availability || 'TBD')} ·
                Licence status: ${provider.licenseVerified ? 'Verified' : 'Not verified'} ·
                Insurance status: ${provider.insuredVerified ? 'Confirmed' : 'Not confirmed'}
                ${provider.warrantyTerms ? ` · Warranty: ${escapeHtml(provider.warrantyTerms)}` : ''}
              </div>
              ${provider.includedScope ? `<div class="meta">Scope: ${escapeHtml(provider.includedScope)}</div>` : ''}
            </div>
            <div class="price">${escapeHtml(formatCurrency(provider.quotedPrice))}</div>
          </div>
        </div>
      `;
    })
    .join('');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(title)} — Home Service Companion</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 32px 24px;
        background: #ffffff;
        color: #111111;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        line-height: 1.5;
      }
      .sheet {
        max-width: 820px;
        margin: 0 auto;
      }
      .header {
        border-bottom: 1px solid #d4d4d4;
        padding-bottom: 16px;
        margin-bottom: 24px;
      }
      .kicker {
        font-size: 12px;
        color: #444444;
        margin: 0 0 6px;
      }
      h1 {
        font-size: 26px;
        margin: 0;
        color: #111111;
      }
      .grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 20px;
      }
      @media (max-width: 680px) {
        .grid { grid-template-columns: 1fr; }
      }
      .card {
        border: 1px solid #d4d4d4;
        border-radius: 8px;
        padding: 18px;
        background: #ffffff;
        break-inside: avoid;
      }
      .full-card {
        margin-bottom: 20px;
      }
      h2 {
        font-size: 16px;
        margin: 0 0 12px;
        color: #111111;
      }
      .kv {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        font-size: 13px;
        margin-bottom: 6px;
      }
      .kv span:first-child { color: #555555; }
      .subhead {
        font-size: 12px;
        font-weight: 600;
        margin: 14px 0 6px;
        padding-top: 10px;
        border-top: 1px solid #e5e5e5;
      }
      p, li {
        font-size: 13px;
        margin: 0 0 6px;
      }
      ul {
        margin: 0;
        padding-left: 0;
        list-style: none;
      }
      .done {
        color: #555555;
        text-decoration: line-through;
      }
      .box {
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-size: 12px;
      }
      .preferred-box {
        border: 1px solid #13423C;
        border-radius: 6px;
        padding: 12px 14px;
        margin-bottom: 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .provider-list {
        border: 1px solid #d4d4d4;
        border-radius: 6px;
      }
      .provider-row {
        padding: 10px 12px;
        border-bottom: 1px solid #e5e5e5;
      }
      .provider-row:last-child { border-bottom: none; }
      .provider-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        font-size: 13px;
      }
      .meta {
        font-size: 12px;
        color: #444444;
        margin-top: 2px;
      }
      .price {
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-weight: 600;
        white-space: nowrap;
      }
      .toolbar {
        max-width: 820px;
        margin: 0 auto 20px;
        display: flex;
        justify-content: flex-end;
      }
      .print-btn {
        background: #13423C;
        color: #ffffff;
        border: none;
        border-radius: 6px;
        padding: 8px 14px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      @media print {
        @page { margin: 0.6in; }
        body { padding: 0; }
        button,
        .no-print { display: none !important; }
      }
    </style>
  </head>
  <body>
    <div class="toolbar no-print">
      <button type="button" class="print-btn" onclick="window.print()">Print brief</button>
    </div>
    <main class="sheet">
      <div class="header">
        <p class="kicker">Home Service Companion · ${escapeHtml(category.label)} · Household Service Brief · Status: ${escapeHtml(getStatusLabel(plan.status))}</p>
        <h1>${escapeHtml(title)}</h1>
      </div>

      <div class="grid">
        <section class="card">
          <h2>Service scope &amp; requirements</h2>
          <div class="kv"><span>Property</span><strong>${escapeHtml(plan.requirements.propertyType)}</strong></div>
          <div class="kv"><span>Urgency</span><strong>${escapeHtml(getUrgencyLabel(plan.requirements.urgency))}</strong></div>
          ${plan.requirements.targetWindow ? `<div class="kv"><span>Preferred window</span><strong>${escapeHtml(plan.requirements.targetWindow)}</strong></div>` : ''}
          ${plan.requirements.budgetCap ? `<div class="kv"><span>Target budget</span><strong>${escapeHtml(plan.requirements.budgetCap)}</strong></div>` : ''}
          <div class="subhead">Description</div>
          <p>${escapeHtml(plan.requirements.description.trim() || 'No scope description entered yet.')}</p>
          ${diagnosticRows ? `<div class="subhead">Diagnostic notes</div><ul>${diagnosticRows}</ul>` : ''}
        </section>

        <section class="card">
          <h2>Visit readiness (${prep.completed}/${prep.total} tasks complete)</h2>
          <ul>${checklistRows}</ul>
          ${accessLines.length > 0 ? `<div class="subhead">Access &amp; safety</div><ul>${accessLines.join('')}</ul>` : ''}
        </section>
      </div>

      <section class="card full-card">
        <h2>Provider comparison &amp; decision</h2>
        ${
          selectedProvider
            ? `<div class="preferred-box">
                <div>
                  <div class="meta">Preferred provider</div>
                  <strong>${escapeHtml(selectedProvider.name)}</strong>
                  <div class="meta">Availability: ${escapeHtml(selectedProvider.availability || 'TBD')} · Warranty: ${escapeHtml(selectedProvider.warrantyTerms || 'Not specified')}</div>
                  <div class="meta">Licence status: ${selectedProvider.licenseVerified ? 'Verified' : 'Not verified'} · Insurance status: ${selectedProvider.insuredVerified ? 'Confirmed' : 'Not confirmed'}</div>
                </div>
                <div class="price">${escapeHtml(formatCurrency(selectedProvider.quotedPrice))}</div>
              </div>`
            : `<p>${plan.providers.length > 0 ? 'No preferred provider selected yet.' : 'No provider quotes recorded yet.'}</p>`
        }
        ${
          plan.providers.length > 0
            ? `<div class="subhead">Compared providers (${plan.providers.length})</div><div class="provider-list">${providerRows}</div>`
            : ''
        }
        <div class="subhead">Final decision &amp; booking notes</div>
        <p style="white-space: pre-wrap;">${escapeHtml(plan.decisionNotes.trim() || 'No booking notes recorded yet.')}</p>
      </section>
    </main>
    <script>
      window.addEventListener('load', function () {
        setTimeout(function () {
          try { window.print(); } catch (e) {}
        }, 50);
      });
    </script>
  </body>
</html>`;
}
