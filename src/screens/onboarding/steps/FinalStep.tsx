// src/screens/onboarding/steps/FinalStep.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useOnboarding } from '../context/OnboardingContext'; // Import useOnboarding pour appeler complete
import { useTheme } from 'react-native-paper';

interface FinalStepProps {
  onFinish: () => void;
  gender?: string;
}

export const FinalStep: React.FC<FinalStepProps> = ({ onFinish, gender }) => {
  const { colors } = useTheme();
  const { completeOnboarding } = useOnboarding(); // Récup completeOnboarding du context

  const handleFinish = async () => {
    try {
      await completeOnboarding(); // Appel pour set flag + save FinalStep
      onFinish(); // Puis navigate
    } catch (error) {
      console.error('Erreur final step:', error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.primary }]}>
        Prêt à commencer ?
      </Text>
      <Text style={[styles.subtitle, { color: colors.onSurface }]}>
        Votre profil est prêt. Vous pouvez commencer à explorer l'application.
      </Text>
      <Button
        mode='contained'
        onPress={handleFinish} // Utilise handleFinish au lieu de onFinish direct
        style={[styles.button, { backgroundColor: colors.primary }]}
        labelStyle={{ color: 'white' }}
      >
        Commencer
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  button: {
    width: '80%',
    paddingVertical: 8,
  },
});
