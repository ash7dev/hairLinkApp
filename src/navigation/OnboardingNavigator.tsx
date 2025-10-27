// src/navigation/OnboardingNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingProvider } from '../screens/onboarding/context/OnboardingContext';
import { GenderStep } from '../screens/onboarding/steps/GenderStep';
import { HairStep } from '../screens/onboarding/steps/HairStep';
import { FinalStep } from '../screens/onboarding/steps/FinalStep';
import { useAppTheme } from '../components/providers/ThemeProvider';
import { ServicesStep } from '../screens/onboarding/steps/ServicesStep';
import { useOnboarding } from '../screens/onboarding/context/OnboardingContext';

export const ONBOARDING_FLOW = [
  'GenderStep',
  'HairStep',
  'ServicesStep',
  'FinalStep',
] as const;

export type OnboardingStepName = (typeof ONBOARDING_FLOW)[number];

export type OnboardingStackParamList = {
  GenderStep: undefined;
  HairStep: undefined;
  ServicesStep: undefined;
  FinalStep: {
    gender?: string;
  };
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

const OnboardingStack: React.FC = () => {
  const { theme } = useAppTheme();
  const {
    data: { currentStep },
  } = useOnboarding(); // Récupère l'étape courante pour resume
  const initialRouteName = (currentStep as OnboardingStepName) || 'GenderStep'; // Défaut : GenderStep si rien

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName} // ← Ajout : resume l'étape sauvegardée
      screenOptions={{
        headerShown: false, // Supprimer complètement le header
        animation: 'fade',
      }}
    >
      <Stack.Screen name='GenderStep' component={GenderStep} />
      <Stack.Screen name='HairStep' component={HairStep} />
      <Stack.Screen name='ServicesStep' component={ServicesStep} />
      <Stack.Screen name='FinalStep'>
        {({ navigation, route }) => {
          const { completeOnboarding } = useOnboarding();
          
          const handleFinish = async () => {
            try {
              // 1. D'abord compléter l'onboarding
              await completeOnboarding();
              
              // 2. Puis naviguer vers l'authentification
              navigation.navigate('Auth');
            } catch (error) {
              console.error('Erreur lors de la complétion de l\'onboarding:', error);
              // En cas d'erreur, naviguer quand même pour ne pas bloquer l'utilisateur
              navigation.navigate('Auth');
            }
          };
          
          return (
            <FinalStep
              onFinish={handleFinish}
              gender={route.params?.gender}
            />
          );
        }}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export const OnboardingNavigator: React.FC = () => {
  return (
    <OnboardingProvider>
      <OnboardingStack />
    </OnboardingProvider>
  );
};
