// src/services/storage/onboardingStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_DATA_KEY = '@onboarding_data';
const ONBOARDING_COMPLETED_KEY = '@onboarding_completed';
const ONBOARDING_CURRENT_STEP_KEY = '@onboarding_current_step';

export interface OnboardingStorageData {
  role?: 'client' | 'coiffeur';
  gender?: string;
  hairPreferences?: string[];
  servicePreference?: 'salon' | 'domicile' | 'les-deux';
  currentStep?: string; // Ajouté pour suivre l'étape actuelle
}

export const onboardingStorage = {
  // Sauvegarder les données d'onboarding
  saveData: async (data: OnboardingStorageData): Promise<void> => {
    try {
      console.log('🔍 [onboardingStorage] Sauvegarde des données:', data);
      await AsyncStorage.setItem(ONBOARDING_DATA_KEY, JSON.stringify(data));
      // Vérification immédiate
      const saved = await AsyncStorage.getItem(ONBOARDING_DATA_KEY);
      console.log('🔍 [onboardingStorage] Données sauvegardées (vérif):', saved);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des données d\'onboarding:', error);
      throw error;
    }
  },

  // Récupérer les données d'onboarding
  getData: async (): Promise<OnboardingStorageData> => {
    try {
      const data = await AsyncStorage.getItem(ONBOARDING_DATA_KEY);
      const parsedData = data ? JSON.parse(data) : {};
      
      // Retourne un objet avec des valeurs par défaut pour éviter les undefined
      return {
        role: parsedData.role,
        gender: parsedData.gender,
        hairPreferences: Array.isArray(parsedData.hairPreferences) ? parsedData.hairPreferences : [],
        servicePreference: parsedData.servicePreference,
        currentStep: parsedData.currentStep
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des données d\'onboarding:', error);
      // Retourne un objet vide avec la structure attendue
      return {
        role: undefined,
        gender: undefined,
        hairPreferences: [],
        servicePreference: undefined,
        currentStep: undefined
      };
    }
  },

  // Mettre à jour partiellement les données
  updateData: async (partialData: Partial<OnboardingStorageData>): Promise<void> => {
    try {
      const currentData = await onboardingStorage.getData();
      const updatedData = { ...currentData, ...partialData };
      await onboardingStorage.saveData(updatedData);
    } catch (error) {
      console.error('Erreur lors de la mise à jour des données:', error);
      throw error;
    }
  },

  // Marquer l'onboarding comme complété
  setCompleted: async (): Promise<void> => {
    try {
      console.log('🔍 [onboardingStorage] Marquage onboarding comme complété');
      await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
      // Vérification immédiate
      const completed = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
      console.log('🔍 [onboardingStorage] Statut vérifié après marquage:', completed);
    } catch (error) {
      console.error('Erreur lors du marquage de l\'onboarding comme complété:', error);
      throw error;
    }
  },

  // Vérifier si l'onboarding est complété
  isCompleted: async (): Promise<boolean> => {
    try {
      const completed = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
      return completed === 'true';
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'onboarding:', error);
      return false;
    }
  },

  // Sauvegarder l'étape courante (pour reprendre où on s'est arrêté)
  saveCurrentStep: async (step: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(ONBOARDING_CURRENT_STEP_KEY, step);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de l\'étape courante:', error);
      throw error;
    }
  },

  // Récupérer l'étape courante
  getCurrentStep: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(ONBOARDING_CURRENT_STEP_KEY);
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'étape courante:', error);
      return null;
    }
  },

  // Réinitialiser toutes les données d'onboarding
  clear: async (): Promise<void> => {
    try {
      await AsyncStorage.multiRemove([
        ONBOARDING_DATA_KEY,
        ONBOARDING_COMPLETED_KEY,
        ONBOARDING_CURRENT_STEP_KEY,
      ]);
    } catch (error) {
      console.error('Erreur lors de la réinitialisation de l\'onboarding:', error);
      throw error;
    }
  },
};