// src/screens/onboarding/steps/ServicesStep.tsx
import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import { useOnboarding } from '../context/OnboardingContext';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';

interface ServiceOption {
  value: 'salon' | 'domicile' | 'les-deux';
  label: string;
  description: string;
  icon: string;
}

export const ServicesStep: React.FC = () => {
  const { data, updateData, saveCurrentStep } = useOnboarding();
  const navigation =
    useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { theme } = useAppTheme();

  const handleSelectService = async (
    service: 'salon' | 'domicile' | 'les-deux'
  ) => {
    await updateData({ servicePreference: service });
  };

  const isSelected = (service: 'salon' | 'domicile' | 'les-deux') =>
    data.servicePreference === service;

  const handleNext = async () => {
    await saveCurrentStep('FinalStep');
    navigation.navigate('FinalStep', { gender: undefined });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const serviceOptions: ServiceOption[] = [
    {
      value: 'salon',
      label: 'En salon',
      description: 'Rendez-vous dans un salon professionnel',
      icon: 'storefront',
    },
    {
      value: 'domicile',
      label: 'À domicile',
      description: 'Le coiffeur se déplace chez vous',
      icon: 'home',
    },
    {
      value: 'les-deux',
      label: 'Les deux',
      description: 'Flexible selon disponibilités',
      icon: 'refresh',
    },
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
      fontSize: 28,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 16,
      color: theme.colors.onSurface,
    },
    description: {
      fontSize: 18,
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
    selectedIconContainer: {
      backgroundColor: theme.colors.primary,
    },
    icon: {
      fontSize: 24,
    },
    selectedIcon: {
      color: theme.colors.onPrimary,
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
          <Text style={styles.title}>Préférence de service ?</Text>
          <Text style={styles.description}>
            Choisissez votre mode de prestation préféré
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
            {serviceOptions.map((option) => {
              const selected = isSelected(option.value);
              return (
                <TouchableOpacity
                  key={option.value}
                  activeOpacity={0.7}
                  onPress={() => handleSelectService(option.value)}
                  style={[
                    styles.optionCard,
                    selected && {
                      backgroundColor: theme.colors.secondaryContainer,
                      borderColor: theme.colors.primary,
                    },
                  ]}
                >
                  <View style={styles.optionContent}>
                    <View
                      style={[
                        styles.iconContainer,
                        selected && styles.selectedIconContainer,
                      ]}
                    >
                      <IconButton
                        icon={option.icon}
                        size={24}
                        iconColor={selected ? theme.colors.onPrimary : theme.colors.onSurfaceVariant}
                        style={{ margin: 0 }}
                      />
                    </View>
                    <Text
                      style={[
                        styles.optionLabel,
                        selected && {
                          color: theme.colors.onSecondaryContainer,
                          fontWeight: '600',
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
        </ScrollView>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.buttonsContainer}>
          <Button
            mode='outlined'
            onPress={handleBack}
            style={styles.backButton}
            textColor={theme.colors.primary}
            contentStyle={styles.buttonContent}
          >
            Précédent
          </Button>
          <Button
            mode='contained'
            onPress={handleNext}
            disabled={!data.servicePreference}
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
