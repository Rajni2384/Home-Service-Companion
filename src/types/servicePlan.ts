export type ServiceCategoryId =
  | 'plumbing'
  | 'electrical'
  | 'cleaning'
  | 'ac_repair'
  | 'appliance_repair'
  | 'painting'
  | 'other';

export type PageRoute = 'home' | 'how-it-works' | 'about-safety' | 'planner';

export type WorkflowStep = 1 | 2 | 3 | 4;

export type UrgencyLevel = 'routine' | 'soon' | 'urgent';

export type PropertyType = 'house' | 'apartment' | 'townhouse' | 'condo';

export type PlanStatus = 'draft' | 'ready' | 'completed';

export interface DiagnosticQuestion {
  id: string;
  prompt: string;
  placeholder: string;
  options?: string[];
}

export interface ServiceCategoryConfig {
  id: ServiceCategoryId;
  label: string;
  shortSummary: string;
  typicalVisitWindow: string;
  diagnosticQuestions: DiagnosticQuestion[];
  defaultPrepChecklist: string[];
  questionsToAskProviders: string[];
  safetyNotes: string[];
}

export interface PrepChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  isDefault: boolean;
}

export interface ProviderQuote {
  id: string;
  name: string;
  quotedPrice: number | null;
  priceType: 'fixed' | 'estimate' | 'hourly';
  availability: string;
  warrantyTerms: string;
  licenseVerified: boolean;
  insuredVerified: boolean;
  includedScope: string;
  notes: string;
}

export interface ServiceRequirements {
  description: string;
  propertyType: PropertyType;
  urgency: UrgencyLevel;
  targetWindow: string;
  budgetCap: string;
  diagnosticAnswers: Record<string, string>;
}

export interface AccessAndSafetyNotes {
  shutoffOrPanelKnown: boolean;
  parkingAndEntry: string;
  petsOrHouseholdNotes: string;
  additionalNotes: string;
}

export interface ServicePlan {
  id: string;
  title: string;
  categoryId: ServiceCategoryId;
  currentStep: WorkflowStep;
  status: PlanStatus;
  createdAt: string;
  updatedAt: string;
  requirements: ServiceRequirements;
  prepChecklist: PrepChecklistItem[];
  accessNotes: AccessAndSafetyNotes;
  providers: ProviderQuote[];
  selectedProviderId: string | null;
  decisionNotes: string;
}
