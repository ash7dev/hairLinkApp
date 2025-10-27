// src/screens/onboarding/components/OnboardingStep.tsx
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useTheme } from 'react-native-paper';

interface OnboardingStepProps {
  title: string;
  description?: string;
  onNext: () => void;
  onBack?: () => void;
  hideBackButton?: boolean;
  hideNextButton?: boolean;
  nextLabel?: string;
  nextButtonDisabled?: boolean;
  children: React.ReactNode;
}

export const OnboardingStep: React.FC<OnboardingStepProps> = ({
  title,
  description,
  onNext,
  onBack,
  hideBackButton = false,
  hideNextButton = false,
  nextLabel = 'Suivant',
  children,
}) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: theme.colors.primary }]}>
          {title}
        </Text>
        
        {description && (
          <Text style={styles.description}>
            {description}
          </Text>
        )}

        <View style={styles.content}>
          {children}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {!hideBackButton && onBack && (
          <Button 
            mode="outlined" 
            onPress={onBack}
            style={styles.backButton}
          >
            Retour
          </Button>
        )}
        
        {!hideNextButton && (
          <Button 
            mode="contained" 
            onPress={onNext}
            style={styles.nextButton}
          >
            {nextLabel}
          </Button>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    overflow: 'hidden', // Empêche le débordement
    justifyContent: 'center',
    marginTop: 120,
    marginBottom: 25,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  content: {
    flex: 1,
    marginBottom: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    flex: 1,
    marginRight: 8,
  },
  nextButton: {
    flex: 2,
  },
});