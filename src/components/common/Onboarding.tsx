import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, Animated, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { OnboardingStep } from './OnboardingStep';
import { PaginationDots } from './PaginationDots';
import { SkipButton } from './SkipButton';
import { useAppTheme } from '../providers/ThemeProvider';
import { useOnboarding } from '../../screens/onboarding/context/OnboardingContext';

type OnboardingNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OnboardingStepData {
  id: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

const ONBOARDING_STEPS: OnboardingStepData[] = [
  {
    id: 1,
    title: 'Découverte',
    description: 'Trouvez le coiffeur parfait près de chez vous.',
    icon: (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48, color: '#FFFFFF', fontWeight: 'bold' }}>🔍</Text>
      </View>
    ),
  },
  {
    id: 2,
    title: 'Réservation rapide',
    description: 'Réservez en quelques clics, selon vos disponibilités.',
    icon: (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48, color: '#FFFFFF', fontWeight: 'bold' }}>⚡</Text>
      </View>
    ),
  },
  {
    id: 3,
    title: 'Services variés',
    description: 'Coiffure, tresses, soins capillaires, maquillage…',
    icon: (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48, color: '#FFFFFF', fontWeight: 'bold' }}>✂️</Text>
      </View>
    ),
  },
  {
    id: 4,
    title: 'Confiance & avis',
    description: 'Consultez les notes et avis des clients avant de choisir.',
    icon: (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48, color: '#FFFFFF', fontWeight: 'bold' }}>⭐</Text>
      </View>
    ),
  },
];

export const Onboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const { colors } = useAppTheme();
  const navigation = useNavigation<OnboardingNavigationProp>();
  const { updateData, completeOnboarding } = useOnboarding();

  useEffect(() => {
    // Scroll initial vers l'étape courante
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index: currentStep,
        animated: false,
      });
    }
  }, [currentStep]);

  const handleNext = async () => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      // Mettre à jour l'état
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);

      // Animation de transition
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();

      // Puis défiler vers la prochaine étape avec un petit délai
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: nextStep,
          animated: true,
        });
      }, 50);
    } else {
      // ✅ Marquer onboarding comme terminé AVANT de reset
      await completeOnboarding();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth' }],
      });
    }
  };

  const handleSkip = async () => {
    try {
      // Définir uniquement le rôle par défaut comme "client"
      await updateData({
        role: 'client',
      });
      await completeOnboarding();

      // ✅ RESET : empêche le retour vers l'onboarding
      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth' }],
      });
    } catch (error) {
      console.error("Erreur lors du saut de l'onboarding:", error);
      // En cas d'erreur, naviguer quand même vers Auth
      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth' }],
      });
    }
  };

  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (index !== currentStep) {
      setCurrentStep(index);
    }
  };

  const renderStep = ({ item }: { item: OnboardingStepData }) => (
    <Animated.View style={{ width: SCREEN_WIDTH, opacity: fadeAnim }}>
      <OnboardingStep
        title={item.title}
        description={item.description}
        icon={item.icon}
      />
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Bouton Sauter */}
      <View style={styles.skipButtonContainer}>
        <SkipButton onPress={handleSkip} />
      </View>

      {/* Contenu de l'onboarding */}
      <View style={styles.content}>
        <FlatList
          ref={flatListRef}
          data={ONBOARDING_STEPS}
          renderItem={renderStep}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={16}
          decelerationRate='fast'
        />
      </View>

      {/* Navigation */}
      <View style={styles.navigationContainer}>
        <PaginationDots
          currentIndex={currentStep}
          totalDots={ONBOARDING_STEPS.length}
        />

        <Button
          mode='contained'
          onPress={handleNext}
          style={[styles.nextButton, { backgroundColor: colors.primary }]}
          labelStyle={{ color: colors.onPrimary, fontWeight: '600' }}
          contentStyle={styles.buttonContent}
          rippleColor={colors.primaryContainer}
        >
          {currentStep === ONBOARDING_STEPS.length - 1
            ? 'Commencer'
            : 'Suivant'}
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipButtonContainer: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 1,
  },
  content: {
    flex: 1,
  },
  navigationContainer: {
    paddingHorizontal: 24,
    paddingBottom: 48,
    alignItems: 'center',
    gap: 24,
  },
  nextButton: {
    width: '100%',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonContent: {
    height: 56,
  },
});
