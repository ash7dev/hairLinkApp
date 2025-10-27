// App.tsx
import React, { useEffect, useState } from 'react';
import { AuthProvider } from './src/contexts/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar, Alert } from 'react-native';
import * as Location from 'expo-location';
import { PaperProvider } from 'react-native-paper';
import {
  ThemeProvider,
  useAppTheme,
} from './src/components/providers/ThemeProvider';
import { AppNavigator } from './src/navigation/AppNavigator';
import { OnboardingProvider } from './src/screens/onboarding/context/OnboardingContext';
import { Linking } from 'react-native';
import { locationService } from './src/services/locationService';
import { StorageProvider } from './src/contexts/StorageContext';
import { useStorage } from './src/contexts/StorageContext';

const AppContent = () => {
  const { theme } = useAppTheme();
  const [location, setLocation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [locationPermission, requestLocationPermission] =
    Location.useForegroundPermissions();

  const fetchLocationAndSave = async () => {
    try {
      console.log('🔍 Vérification des services de localisation...');
      const servicesEnabled = await Location.hasServicesEnabledAsync();
      console.log(' Services activés:', servicesEnabled);

      if (!servicesEnabled) {
        Alert.alert(
          'Localisation requise',
          'Activez les services de localisation dans les paramètres de votre appareil.',
          [
            {
              text: 'Ouvrir les paramètres',
              onPress: () => Linking.openSettings(),
            },
          ]
        );
        return;
      }

      console.log('🔍 Demande de permission...');
      const { status } = await Location.requestForegroundPermissionsAsync();
      console.log(' Statut de la permission:', status);

      if (status !== 'granted') {
        Alert.alert(
          'Permission requise',
          'La localisation est nécessaire pour fonctionner correctement',
          [{ text: 'OK', onPress: () => console.log('Permission refusée') }]
        );
        return;
      }

      console.log('🔍 Récupération de la position...');
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      console.log(' Position:', location.coords);

      console.log("🔍 Récupération de l'adresse...");
      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      console.log('✅ Adresse brute:', JSON.stringify(address, null, 2));

      // Sauvegarder l'adresse
      await AsyncStorage.setItem(
        '@user_location',
        JSON.stringify({
          coords: location.coords,
          address: address[0],
          timestamp: new Date().toISOString(),
        })
      );
    } catch (error) {
      console.error('❌ Erreur:', error);
      Alert.alert('Erreur', 'Impossible de récupérer la position');
    }
  };
  useEffect(() => {
    /*if (__DEV__) {
      // Seulement en mode développement
      resetStorage();
    }*/
    // Demander la localisation au démarrage (sans toucher aux données d'onboarding/auth)
    fetchLocationAndSave();
  }, []);

  return (
    <PaperProvider theme={theme}>
      <StatusBar
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <AppNavigator />
    </PaperProvider>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <OnboardingProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </OnboardingProvider>
    </ThemeProvider>
  );
}
