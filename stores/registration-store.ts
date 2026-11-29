import { create } from "zustand";

export type JoinType = "business" | "creator";

export interface BusinessFormData {
  businessName: string;
  category: string[];
  categoryOther: string;
  country: string;
  state: string;
  city: string;
  instagramOrWebsite: string;
  contentNeeded: string[];
  contentNeededOther: string;
  whatsapp: string;
  email: string;
  logoUrl: string;
  monthlyBudget: string;
  frequency: string;
  feedback: string;
}

export interface CreatorFormData {
  fullName: string;
  country: string;
  state: string;
  city: string;
  instagramOrPortfolio: string;
  createsContent: string[];
  createsContentOther: string;
  startingPrice: string;
  whatsapp: string;
  email: string;
  profilePhotoUrl: string;
  portfolioLink: string;
  languages: string[];
  languagesText: string;
  experienceLevel: string;
  feedback: string;
}

export interface FormFlowState<TData> {
  step: number;
  formData: TData;
  errors: Record<string, string[]>;
  globalError: string;
  otpCode: string;
  resendTimer: number;
  turnstileToken: string | null;
  submitted: boolean;
}

export const initialBusinessData: BusinessFormData = {
  businessName: "",
  category: [],
  categoryOther: "",
  country: "",
  state: "",
  city: "",
  instagramOrWebsite: "",
  contentNeeded: [],
  contentNeededOther: "",
  whatsapp: "",
  email: "",
  logoUrl: "",
  monthlyBudget: "",
  frequency: "",
  feedback: "",
};

export const initialCreatorData: CreatorFormData = {
  fullName: "",
  country: "",
  state: "",
  city: "",
  instagramOrPortfolio: "",
  createsContent: [],
  createsContentOther: "",
  startingPrice: "",
  whatsapp: "",
  email: "",
  profilePhotoUrl: "",
  portfolioLink: "",
  languages: [],
  languagesText: "",
  experienceLevel: "",
  feedback: "",
};

function createInitialFlow<TData>(initialData: TData): FormFlowState<TData> {
  return {
    step: 1,
    formData: initialData,
    errors: {},
    globalError: "",
    otpCode: "",
    resendTimer: 0,
    turnstileToken: null,
    submitted: false,
  };
}

function toggleArrayItem(items: string[], value: string): string[] {
  return items.includes(value)
    ? items.filter((item) => item !== value)
    : [...items, value];
}

function omitKey(
  record: Record<string, string[]>,
  key: string
): Record<string, string[]> {
  if (!(key in record)) return record;
  const next = { ...record };
  delete next[key];
  return next;
}

interface RegistrationStore {
  activeJoinType: JoinType;
  setActiveJoinType: (type: JoinType) => void;

  business: FormFlowState<BusinessFormData>;
  creator: FormFlowState<CreatorFormData>;

  setFlowStep: (kind: JoinType, step: number) => void;
  updateFlowField: (kind: JoinType, field: string, value: string | string[]) => void;
  toggleFlowCheckbox: (
    kind: JoinType,
    field: "category" | "contentNeeded" | "createsContent",
    value: string
  ) => void;
  setFlowErrors: (kind: JoinType, errors: Record<string, string[]>) => void;
  setFlowGlobalError: (kind: JoinType, error: string) => void;
  setFlowOtpCode: (kind: JoinType, otpCode: string) => void;
  setFlowResendTimer: (kind: JoinType, seconds: number) => void;
  tickFlowResendTimer: (kind: JoinType) => void;
  setFlowTurnstileToken: (kind: JoinType, token: string | null) => void;
  setFlowSubmitted: (kind: JoinType, submitted: boolean) => void;
  resetFlow: (kind: JoinType) => void;
}

export const useRegistrationStore = create<RegistrationStore>((set) => ({
  activeJoinType: "business",
  setActiveJoinType: (activeJoinType) => set({ activeJoinType }),

  business: createInitialFlow(initialBusinessData),
  creator: createInitialFlow(initialCreatorData),

  setFlowStep: (kind, step) =>
    set((state) => ({
      [kind]: { ...state[kind], step },
    })),

  updateFlowField: (kind, field, value) =>
    set((state) => ({
      [kind]: {
        ...state[kind],
        formData: { ...state[kind].formData, [field]: value },
        errors: omitKey(state[kind].errors, field),
      },
    })),

  toggleFlowCheckbox: (kind, field, value) =>
    set((state) => {
      const current = state[kind].formData as unknown as Record<string, string[]>;
      const updated = toggleArrayItem(current[field] || [], value);
      return {
        [kind]: {
          ...state[kind],
          formData: { ...state[kind].formData, [field]: updated },
          errors: omitKey(state[kind].errors, field),
        },
      };
    }),

  setFlowErrors: (kind, errors) =>
    set((state) => ({
      [kind]: { ...state[kind], errors },
    })),

  setFlowGlobalError: (kind, globalError) =>
    set((state) => ({
      [kind]: { ...state[kind], globalError },
    })),

  setFlowOtpCode: (kind, otpCode) =>
    set((state) => ({
      [kind]: { ...state[kind], otpCode },
    })),

  setFlowResendTimer: (kind, resendTimer) =>
    set((state) => ({
      [kind]: { ...state[kind], resendTimer },
    })),

  tickFlowResendTimer: (kind) =>
    set((state) => ({
      [kind]: {
        ...state[kind],
        resendTimer: Math.max(0, state[kind].resendTimer - 1),
      },
    })),

  setFlowTurnstileToken: (kind, turnstileToken) =>
    set((state) => ({
      [kind]: { ...state[kind], turnstileToken },
    })),

  setFlowSubmitted: (kind, submitted) =>
    set((state) => ({
      [kind]: { ...state[kind], submitted },
    })),

  resetFlow: (kind) =>
    set({
      [kind]:
        kind === "business"
          ? createInitialFlow(initialBusinessData)
          : createInitialFlow(initialCreatorData),
    }),
}));
