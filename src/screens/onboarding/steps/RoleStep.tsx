// src/screens/onboarding/steps/RoleStep.tsx
import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  Animated,
} from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import { useOnboarding } from '../context/OnboardingContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { useAppTheme } from '../../../components/providers/ThemeProvider';

const { width, height } = Dimensions.get('window');

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      flexGrow: 1,
    },
    header: {
      paddingTop: 60,
      paddingBottom: 30,
      paddingHorizontal: 24,
      alignItems: 'center',
    },
    badge: {
      backgroundColor: theme.colors.primaryContainer,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      marginBottom: 16,
    },
    badgeText: {
      fontSize: 12,
      color: theme.colors.primary,
      fontWeight: '700',
      letterSpacing: 1.5,
    },
    title: {
      fontSize: 34,
      fontWeight: '800',
      marginBottom: 12,
      color: theme.colors.onSurface,
      textAlign: 'center',
      letterSpacing: -0.5,
    },
    subtitle: {
      fontSize: 17,
      textAlign: 'center',
      color: theme.colors.onSurfaceVariant,
      lineHeight: 26,
      paddingHorizontal: 30,
      opacity: 0.8,
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 10,
      paddingBottom: 20,
    },
    cardsContainer: {
      gap: 16,
    },
    roleCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 24,
      overflow: 'hidden',
      borderWidth: 2,
      borderColor: theme.colors.surfaceVariant,
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    selectedCard: {
      borderColor: theme.colors.primary,
      borderWidth: 3,
      elevation: 12,
      shadowOpacity: 0.2,
      shadowRadius: 20,
    },
    cardGradient: {
      padding: 28,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
      gap: 16,
    },
    iconContainer: {
      width: 72,
      height: 72,
      borderRadius: 20,
      backgroundColor: theme.colors.primaryContainer,
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectedIconContainer: {
      backgroundColor: theme.colors.primary,
    },
    cardHeaderText: {
      flex: 1,
    },
    label: {
      fontSize: 26,
      fontWeight: '800',
      color: theme.colors.onSurface,
      marginBottom: 4,
      letterSpacing: -0.5,
    },
    desc: {
      fontSize: 15,
      color: theme.colors.onSurfaceVariant,
      lineHeight: 22,
      opacity: 0.85,
    },
    divider: {
      height: 1,
      backgroundColor: theme.colors.surfaceVariant,
      marginVertical: 20,
      opacity: 0.5,
    },
    benefitsContainer: {
      gap: 12,
    },
    benefitsTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: theme.colors.onSurface,
      marginBottom: 8,
      opacity: 0.7,
      letterSpacing: 0.5,
    },
    benefitItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 2,
    },
    benefitIconContainer: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: theme.colors.primaryContainer,
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectedBenefitIcon: {
      backgroundColor: theme.colors.primary,
    },
    benefitIcon: {
      fontSize: 12,
      color: theme.colors.primary,
    },
    benefitText: {
      fontSize: 15,
      color: theme.colors.onSurface,
      lineHeight: 20,
      flex: 1,
    },
    selectedBadge: {
      position: 'absolute',
      top: 16,
      right: 16,
      backgroundColor: theme.colors.primary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    selectedBadgeText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '700',
    },
    footer: {
      padding: 20,
      paddingBottom: 40,
      backgroundColor: theme.colors.background,
      borderTopWidth: 1,
      borderTopColor: theme.colors.surfaceVariant,
      opacity: 0.3,
    },
    nextButton: {
      borderRadius: 16,
      paddingVertical: 6,
      elevation: 4,
    },
    nextButtonContent: {
      paddingVertical: 10,
    },
    disabledButton: {
      opacity: 0.5,
    },
  });

export const RoleStep: React.FC = () => {
  const { data, updateData, saveCurrentStep } = useOnboarding();
  const navigation =
    useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { theme } = useAppTheme();
  const styles = createStyles(theme);

  const [scaleAnim] = useState(new Animated.Value(1));

  const handleSelectRole = async (role: 'client' | 'coiffeur') => {
    // Animation de pression
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    await updateData({ role });
    await saveCurrentStep(role === 'client' ? 'GenderStep' : 'FinalStep');

    setTimeout(() => {
      if (role === 'client') {
        navigation.navigate('GenderStep');
      } else {
        navigation.navigate('ServicesStep');
      }
    }, 200);
  };

  const isSelected = (role: 'client' | 'coiffeur') => data.role === role;

  const RoleCard = ({
    role,
    icon,
    label,
    description,
    benefits,
  }: {
    role: 'client' | 'coiffeur';
    icon: string;
    label: string;
    description: string;
    benefits: string[];
  }) => (
    <TouchableOpacity
      style={[styles.roleCard, isSelected(role) && styles.selectedCard]}
      onPress={() => handleSelectRole(role)}
      activeOpacity={0.9}
    >
      <View style={styles.cardGradient}>
        {isSelected(role) && (
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeText}>✓ SÉLECTIONNÉ</Text>
          </View>
        )}

        <View style={styles.cardHeader}>
          <View
            style={[
              styles.iconContainer,
              isSelected(role) && styles.selectedIconContainer,
            ]}
          >
            <IconButton
              icon={icon}
              size={36}
              iconColor={
                isSelected(role)
                  ? theme.colors.onPrimary
                  : theme.colors.onSurfaceVariant
              }
              style={{ margin: 0 }}
            />
          </View>
          <View style={styles.cardHeaderText}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.desc}>{description}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>AVANTAGES INCLUS</Text>
          {benefits.map((benefit, index) => (
            <View key={index} style={styles.benefitItem}>
              <View
                style={[
                  styles.benefitIconContainer,
                  isSelected(role) && styles.selectedBenefitIcon,
                ]}
              >
                <Text style={styles.benefitIcon}>✓</Text>
              </View>
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>ÉTAPE 1/3</Text>
          </View>
          <Text style={styles.title}>Qui êtes-vous ?</Text>
          <Text style={styles.subtitle}>
            Choisissez votre profil pour une expérience personnalisée
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.cardsContainer}>
            <RoleCard
              role='client'
              icon='account'
              label='Client'
              description='Trouvez et réservez les meilleurs coiffeurs'
              benefits={[
                'Réservation instantanée 24/7',
                'Découvrez les talents locaux',
                'Avis clients vérifiés',
                'Historique de vos rendez-vous',
              ]}
            />

            <RoleCard
              role='coiffeur'
              icon='account-group'
              label='Coiffeur'
              description='Développez votre business et gérez vos clients'
              benefits={[
                'Agenda intelligent et automatisé',
                'Boostez votre visibilité locale',
                'Fidélisez votre clientèle',
                'Statistiques et analyses détaillées',
              ]}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          mode='contained'
          onPress={() => handleSelectRole(data.role || 'client')}
          disabled={!data.role}
          style={[styles.nextButton, !data.role && styles.disabledButton]}
          contentStyle={styles.nextButtonContent}
          labelStyle={{ fontSize: 16, fontWeight: '700' }}
        >
          Continuer
        </Button>
      </View>
    </View>
  );
};
