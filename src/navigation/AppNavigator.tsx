// src/navigation/AppNavigator.tsx
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import { RootStackParamList } from './types';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthNavigator } from './AuthNavigator';
import { OnboardingNavigator } from './OnboardingNavigator';
import { BarberNavigator } from './BarberNavigator';
import { SplashScreen } from '../components/common/SplashScreen';
import { ClientNavigator } from './ClientNavigator';
import { HAIRLINK_THEME } from '../styles/theme';
import { onboardingStorage } from '@/services/storage/onboardingStorage';
import { useAuth } from '@/contexts/AuthContext';
import { BookAppointmentScreen } from '@/screens/client/BookAppointmentScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const { user, loading: authLoading } = useAuth();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();

  const [showSplash, setShowSplash] = useState(true);
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // 1. Initialisation : vérifier l'état de l'onboarding
  useEffect(() => {
    const initialize = async () => {
      try {
        console.log('🚀 [AppNavigator] Initialisation...');
        const isCompleted = await onboardingStorage.isCompleted();
        console.log('✅ [AppNavigator] Onboarding completed:', isCompleted);
        setOnboardingCompleted(isCompleted);
      } catch (error) {
        console.error('❌ [AppNavigator] Erreur initialisation:', error);
        setOnboardingCompleted(false);
      } finally {
        setIsInitialized(true);
        console.log('✅ [AppNavigator] Initialisation terminée');
      }
    };

    initialize();
  }, []);

  // 2. Gérer la navigation basée sur l'état de l'utilisateur et l'onboarding
  useEffect(() => {
    const navigateBasedOnAuth = async () => {
      if (showSplash || !isInitialized || authLoading) return;

      console.log('🔍 État actuel -', {
        user: user ? 'Connecté' : 'Déconnecté',
        onboardingCompleted,
        isInitialized,
        authLoading,
      });

      try {
        if (user) {
          // Vérifier à nouveau l'état de l'onboarding pour s'assurer qu'il est à jour
          const isOnboardingCompleted = await onboardingStorage.isCompleted();
          console.log('✅ Vérification onboarding:', isOnboardingCompleted);

          if (isOnboardingCompleted) {
            console.log('👤 Navigation vers Main (utilisateur connecté)');
            navigationRef.reset({
              index: 0,
              routes: [{ name: 'Main' }],
            });
          } else {
            console.log('🔄 Redirection vers Onboarding (première connexion)');
            navigationRef.reset({
              index: 0,
              routes: [{ name: 'Onboarding' }],
            });
          }
        } else if (onboardingCompleted) {
          console.log('🔐 Navigation vers Auth (onboarding terminé)');
          navigationRef.reset({
            index: 0,
            routes: [{ name: 'Auth' }],
          });
        } else {
          console.log('🆕 Premier lancement → Onboarding');
          navigationRef.reset({
            index: 0,
            routes: [{ name: 'Onboarding' }],
          });
        }
      } catch (error) {
        console.error('❌ Erreur de navigation:', error);
      }
    };

    navigateBasedOnAuth();
  }, [
    user,
    onboardingCompleted,
    isInitialized,
    authLoading,
    showSplash,
    navigationRef,
  ]);

  // 3. Gérer la fin du splash
  const handleSplashFinish = () => {
    console.log('🎬 Splash terminé');
    setShowSplash(false);
  };

  // Afficher un loader pendant l'initialisation ou le chargement
  if (!isInitialized || authLoading) {
    return (
      <View
        style={[
          styles.fullScreen,
          { backgroundColor: HAIRLINK_THEME.colors.background },
        ]}
      >
        <StatusBar
          barStyle='light-content'
          backgroundColor={HAIRLINK_THEME.colors.primary}
          translucent={true}
        />
        <View style={styles.loaderContainer}>
          <ActivityIndicator
            size='large'
            color={HAIRLINK_THEME.colors.primary}
          />
        </View>
      </View>
    );
  }

  // Afficher le splash
  if (showSplash) {
    return (
      <View
        style={[
          styles.fullScreen,
          { backgroundColor: HAIRLINK_THEME.colors.background },
        ]}
      >
        <StatusBar
          barStyle='light-content'
          backgroundColor={HAIRLINK_THEME.colors.primary}
          translucent={true}
        />
        <SplashScreen onFinish={handleSplashFinish} />
      </View>
    );
  }

  // Navigation principale
  return (
    <View
      style={[
        styles.fullScreen,
        { backgroundColor: HAIRLINK_THEME.colors.background },
      ]}
    >
      <StatusBar
        barStyle='light-content'
        backgroundColor={HAIRLINK_THEME.colors.primary}
        translucent={true}
      />
      <NavigationContainer ref={navigationRef} theme={HAIRLINK_THEME}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: HAIRLINK_THEME.colors.background },
          }}
        >
          <Stack.Screen name='Onboarding' component={OnboardingNavigator} />
          <Stack.Screen name='Auth' component={AuthNavigator} />
          <Stack.Screen name='Main' component={ClientNavigator} />
          <Stack.Screen name='BarberProfile' component={BarberNavigator} />
          <Stack.Screen
            name='BookAppointment'
            component={BookAppointmentScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
