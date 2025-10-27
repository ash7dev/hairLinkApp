// src/screens/onboarding/context/OnboardingContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import {
  ONBOARDING_FLOW,
  OnboardingStepName,
} from '../../../navigation/OnboardingNavigator';
import {
  onboardingStorage,
  OnboardingStorageData,
} from '../../../services/storage/onboardingStorage';

interface OnboardingData extends OnboardingStorageData {
  currentStep?: OnboardingStepName | string; // Allow string for backward compatibility
  gender?: 'homme' | 'femme' | 'autre';
  hairPreferences?: string[];
  servicePreference?: 'salon' | 'domicile' | 'les-deux';
}

interface OnboardingContextType {
  data: OnboardingData;
  isLoading: boolean;
  totalSteps: number;
  updateData: (newData: Partial<OnboardingData>) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  isStepCompleted: (step: OnboardingStepName) => boolean;
  saveCurrentStep: (step: OnboardingStepName) => Promise<void>;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

export const OnboardingProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [data, setData] = useState<OnboardingData>({});
  const [isLoading, setIsLoading] = useState(true);

  // Charger les données au montage du composant
  useEffect(() => {
    const loadStoredData = async () => {
      try {
        setIsLoading(true);
        
        // Récupérer les données en une seule fois
        const storedData = await onboardingStorage.getData();
        
        // S'assurer que les tableaux sont toujours définis
        const onboardingData: OnboardingData = {
          gender: storedData.gender as 'homme' | 'femme' | 'autre' | undefined,
          hairPreferences: Array.isArray(storedData.hairPreferences) 
            ? storedData.hairPreferences 
            : [],
          servicePreference: storedData.servicePreference,
          currentStep: storedData.currentStep
        };

        console.log('🔍 [OnboardingContext] Données chargées:', onboardingData);
        setData(onboardingData);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        // En cas d'erreur, on initialise avec des valeurs par défaut
        setData({
          gender: undefined,
          hairPreferences: [],
          servicePreference: undefined,
          currentStep: undefined
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadStoredData();
  }, []);

  // Mettre à jour les données et sauvegarder
  const updateData = async (newData: Partial<OnboardingData>) => {
    try {
      const updatedData = { ...data, ...newData };
      setData(updatedData);
      await onboardingStorage.saveData(updatedData);
      console.log('🔍 Update Data:', updatedData); // Log pour debug
    } catch (error) {
      console.error('Erreur lors de la mise à jour des données:', error);
      throw error;
    }
  };

  const isStepCompleted = (step: OnboardingStepName): boolean => {
    switch (step) {
      case 'GenderStep':
        return !!data.gender;
      case 'HairStep':
        return !!data.hairPreferences?.length;
      case 'ServicesStep':
        return !!data.servicePreference;
      case 'FinalStep':
        return true;
      default:
        // This should never happen if all steps are properly typed
        const _exhaustiveCheck: never = step;
        return _exhaustiveCheck;
    }
  };

  // Sauvegarder l'étape courante
  const saveCurrentStep = async (step: OnboardingStepName) => {
    try {
      await onboardingStorage.saveCurrentStep(step);
      console.log('🔍 Save Current Step:', step); // Log pour debug
    } catch (error) {
      console.error("Erreur lors de la sauvegarde de l'étape:", error);
    }
  };

  // Compléter l'onboarding
  const completeOnboarding = async (): Promise<void> => {
    try {
      console.log('🔍 [OnboardingContext] Début completeOnboarding');
      
      // 1. Sauvegarder d'abord les données existantes
      const updatedData = { ...data, currentStep: 'FinalStep' };
      await onboardingStorage.saveData(updatedData);
      
      // 2. Marquer comme complété
      await onboardingStorage.setCompleted();
      
      // 3. Mettre à jour le state local
      setData(updatedData);
      
      // 4. Vérification finale
      const storedData = await onboardingStorage.getData();
      const isCompleted = await onboardingStorage.isCompleted();
      
      console.log('🔍 [OnboardingContext] completeOnboarding terminé:', {
        storedData,
        isCompleted,
        localData: updatedData
      });
    } catch (error) {
      console.error("Erreur lors de la complétion de l'onboarding:", error);
      throw error;
    }
  };

  const contextValue = {
    data,
    isLoading,
    totalSteps: ONBOARDING_FLOW.length,
    updateData,
    completeOnboarding,
    isStepCompleted,
    saveCurrentStep,
  };

  return (
    <OnboardingContext.Provider value={contextValue}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return context;
};
