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

export function formatCurrency(amount: number | null): string {
  if (amount === null || Number.isNaN(amount)) return 'Not quoted';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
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
