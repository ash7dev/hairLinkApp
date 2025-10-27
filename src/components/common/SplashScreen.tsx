// src/components/common/SplashScreen.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useAppTheme } from '../providers/ThemeProvider';

interface SplashScreenProps {
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { colors } = useAppTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    console.log('🔍 SplashScreen mounted - Starting animations'); // Log pour debug

    // Animation d'entrée pour le logo et le texte
    const animations = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic),
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.2)),
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic),
      }),
    ]);

    // Animation de la barre de progression (non-loopée pour éviter boucle infinie)
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: false,
      easing: Easing.linear,
    }).start();

    // Démarrer les animations
    animations.start();

    // Délai fixe de 2 secondes avant d'appeler onFinish (assure fin animation)
    const timer = setTimeout(() => {
      console.log('🔍 SplashScreen - Calling onFinish after 2s'); // Log pour debug
      if (onFinish) {
        onFinish();
      }
    }, 2000);

    // Nettoyage : Arrêter timer au démontage
    return () => {
      clearTimeout(timer);
      console.log('🔍 SplashScreen unmounted - Cleanup'); // Log cleanup
    };
  }, [fadeAnim, scaleAnim, slideAnim, progressAnim, onFinish]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { translateY: slideAnim }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.logoCircle,
            {
              backgroundColor: colors.primary,
              opacity: fadeAnim,
            },
          ]}
        >
          <Text style={styles.logoText}>✂️</Text>
          {/* Icône ciseaux pour HairLink */}
        </Animated.View>

        {/* Nom de l'app */}
        <Animated.Text
          style={[
            styles.appName,
            {
              color: colors.primary,
              opacity: fadeAnim,
            },
          ]}
        >
          HairLink
        </Animated.Text>

        {/* Slogan */}
        <Animated.Text
          style={[
            styles.tagline,
            {
              color: colors.onSurfaceVariant,
              opacity: fadeAnim,
            },
          ]}
        >
          Votre coiffeur, à portée de clic
        </Animated.Text>
      </Animated.View>

      {/* Barre de progression animée (non-loopée) */}
      <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
        <View
          style={[
            styles.loadingBar,
            { backgroundColor: colors.surfaceVariant },
          ]}
        >
          <Animated.View
            style={[
              styles.loadingProgress,
              {
                backgroundColor: colors.primary,
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
      </Animated.View>
    </View>
  );
};

// Styles pour le SplashScreen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 12,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 20,
    letterSpacing: 0.5,
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 80,
    width: '80%',
    alignItems: 'center',
  },
  loadingBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  loadingProgress: {
    height: '100%',
    borderRadius: 3,
  },
});
