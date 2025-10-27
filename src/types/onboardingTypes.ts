// src/types/onboardingTypes.ts
export type OnboardingStepName = 
  | 'RoleStep'
  | 'GenderStep'
  | 'HairStep'
  | 'ServicesStep'
  | 'FinalStep';

export interface OnboardingStorageData {
  currentStep?: OnboardingStepName;
  role?: 'client' | 'coiffeur';
  gender?: 'homme' | 'femme' | 'autre';
  hairPreferences?: string[];
  servicePreference?: 'salon' | 'domicile' | 'les-deux';
  completed?: boolean;
}
