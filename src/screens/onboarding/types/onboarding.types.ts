// src/screens/onboarding/types/onboarding.types.ts

export type Gender = 'homme' | 'femme' | 'autre' ;
export type UserRole = 'client' | 'coiffeur' | null;
export type ServicePreference = 'salon' | 'domicile' | 'les-deux' | null;
export type Frequency = 'hebdomadaire' | 'mensuel' | 'occasionnel' | null;

export interface OnboardingData {
  // Étape 1
  gender?: Gender;
  
  // Étape 2
  hairPreferences: string[];
  
  // Étape 3
  role?: UserRole;
  
  // Étape 4
  servicePreference?: ServicePreference;
  
  // Étape 5
  frequency?: Frequency;
  
  // Étape 6
  location?: {
    enabled: boolean;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
    address?: string;
  };
}