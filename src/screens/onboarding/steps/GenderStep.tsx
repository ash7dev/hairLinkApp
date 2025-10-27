// src/screens/onboarding/steps/GenderStep.tsx
import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { Gender } from '../types/onboarding.types';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { useOnboarding } from '../context/OnboardingContext';

interface GenderOption {
  value: Gender;
  label: string;
  icon: string;
}

export const GenderStep: React.FC = () => {
  const { data, updateData, saveCurrentStep } = useOnboarding();
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { theme } = useAppTheme();

  const handleSelectGender = async (gender: Gender) => {
    await updateData({ gender });
  };

  const isSelected = (gender: Gender) => data.gender === gender;

  const handleNext = async () => {
    if (!data.gender) return;
    
    // Sauvegarder l'étape courante si nécessaire
    await saveCurrentStep('HairStep');
    
    // Naviguer vers la prochaine étape
    navigation.navigate('HairStep');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const genderOptions: GenderOption[] = [
    { value: 'homme', label: 'Homme', icon: '👨' },
    { value: 'femme', label: 'Femme', icon: '👩' },
    { value: 'autre', label: 'Autre', icon: '⚧' },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingTop: 24,
      paddingBottom: 16,
    },
    textContainer: {
      alignItems: 'center',
      maxWidth: 320,
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 16,
      color: theme.colors.onSurface,
    },
    description: {
      fontSize: 16,
      textAlign: 'center',
      lineHeight: 26,
      color: theme.colors.onSurfaceVariant,
    },
    content: {
      flex: 1,
      paddingHorizontal: 24,
    },
    scrollView: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      justifyContent: 'center',
      marginBottom: 38,
    },
    optionsContainer: {
      gap: 12,
      marginBottom: 0,
    },
    optionCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.colors.outline,
      padding: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 1,
    },
    optionContent: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.colors.surfaceVariant,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    icon: {
      fontSize: 24,
      opacity: 0.7,
    },
    optionLabel: {
      fontSize: 16,
      color: theme.colors.onSurface,
      flex: 1,
    },
    checkmark: {
      width: 24,
      height: 24,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 12,
      backgroundColor: theme.colors.primary,
    },
    checkmarkText: {
      color: theme.colors.onPrimary,
      fontSize: 14,
      fontWeight: 'bold',
    },
    privacyNote: {
      fontSize: 13,
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
      fontStyle: 'italic',
      marginTop: 18,
      paddingHorizontal: 16,
    },
    footer: {
      borderTopWidth: 1,
      borderTopColor: theme.colors.outline,
      paddingVertical: 16,
      paddingHorizontal: 24,
    },
    buttonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    backButton: {
      flex: 1,
      marginRight: 12,
    },
    nextButton: {
      flex: 1,
      marginLeft: 12,
      marginBottom: 28,
    },
    buttonContent: {
      paddingVertical: 8,
      paddingHorizontal: 24,
    },
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Quel est votre genre ?</Text>
          <Text style={styles.description}>
            Cette information nous aide à personnaliser votre expérience
          </Text>
        </View>
      </View>

      {/* Contenu principal */}
      <View style={styles.content}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.optionsContainer}>
            {genderOptions.map((option) => {
              const selected = isSelected(option.value);
              return (
                <TouchableOpacity
                  key={option.value}
                  activeOpacity={0.7}
                  onPress={() => handleSelectGender(option.value)}
                  style={[
                    styles.optionCard,
                    selected && {
                      backgroundColor: theme.colors.secondaryContainer,
                      borderColor: theme.colors.primary,
                    }
                  ]}
                >
                  <View style={styles.optionContent}>
                    <View style={[
                      styles.iconContainer,
                      selected && { backgroundColor: theme.colors.primary }
                    ]}>
                      <Text style={[
                        styles.icon,
                        selected && { 
                          color: theme.colors.onPrimary,
                          opacity: 1 
                        }
                      ]}>
                        {option.icon}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.optionLabel,
                        selected && { 
                          color: theme.colors.onSecondaryContainer,
                          fontWeight: '600' 
                        },
                      ]}
                    >
                      {option.label}
                    </Text>
                  </View>
                  {selected && (
                    <View style={styles.checkmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.privacyNote}>
            Cette information reste privée et ne sera jamais partagée
          </Text>
        </ScrollView>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.buttonsContainer}>
          <Button 
            mode="contained" 
            onPress={handleNext} 
            disabled={!data.gender}
            style={styles.nextButton}
            contentStyle={styles.buttonContent}
            buttonColor={theme.colors.primary}
            textColor={theme.colors.onPrimary}
          >
            Suivant
          </Button>
        </View>
      </View>
    </View>
  );
};