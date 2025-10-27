// src/screens/client/profile/ProfilScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
} from 'react-native';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { HeaderProfil } from '../../../components/client/profile/HeaderProfil';
import { SectionActions } from '../../../components/client/profile/SectionActions';
import { ServicesSection } from '../../../components/client/profile/ServicesSection';
import { ProduitsSection } from '../../../components/client/profile/ProduitsSection';
import { GalerieSection } from '../../../components/client/profile/GalerieSection';
import { useAuth } from '../../../contexts/AuthContext';
import { SPACING } from '../../../styles/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  debugText: {
    fontSize: 12,
    textAlign: 'center',
    opacity: 0.7,
    marginTop: SPACING.sm,
  },
});

export const ProfilScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { userJSON, user, loading } = useAuth();
  const [retryCount, setRetryCount] = useState(0);

  // Log détaillé à chaque render
  useEffect(() => {
    console.log('🔍 [ProfilScreen] ========== RENDER ==========');
    console.log('🔍 [ProfilScreen] loading:', loading);
    console.log('🔍 [ProfilScreen] user:', user?.uid || 'NULL');
    console.log('🔍 [ProfilScreen] userJSON:', userJSON?.uid || 'NULL');
    console.log(
      '🔍 [ProfilScreen] userJSON complet:',
      JSON.stringify(userJSON, null, 2)
    );
    console.log('🔍 [ProfilScreen] retryCount:', retryCount);
    console.log('🔍 [ProfilScreen] ===========================');
  }, [loading, user, userJSON, retryCount]);

  // Retry après 2 secondes si userJSON est null mais user existe
  useEffect(() => {
    if (!loading && user && !userJSON && retryCount < 3) {
      console.log('⚠️ [ProfilScreen] userJSON null, retry dans 2s...');
      const timer = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [loading, user, userJSON, retryCount]);

  // État: Loading
  if (loading) {
    console.log('🔍 [ProfilScreen] État: LOADING');
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size='large' color={colors.primary} />
        <Text
          style={[
            styles.errorText,
            { color: colors.onSurface, marginTop: SPACING.md },
          ]}
        >
          Chargement du profil...
        </Text>
      </View>
    );
  }

  // État: Pas d'utilisateur connecté
  if (!user) {
    console.log('❌ [ProfilScreen] État: NO USER');
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.onSurface }]}>
          Utilisateur non connecté
        </Text>
        <Text style={[styles.debugText, { color: colors.onSurfaceVariant }]}>
          Veuillez vous connecter
        </Text>
      </View>
    );
  }

  // État: User existe mais pas de userJSON
  if (!userJSON) {
    console.log('❌ [ProfilScreen] État: NO USER JSON (retry: {retryCount}/3)');

    // Afficher un loader si on retry
    if (retryCount < 3) {
      return (
        <View style={[styles.centered, { backgroundColor: colors.background }]}>
          <ActivityIndicator size='large' color={colors.primary} />
          <Text
            style={[
              styles.errorText,
              { color: colors.onSurface, marginTop: SPACING.md },
            ]}
          >
            Chargement des données du profil...
          </Text>
          <Text style={[styles.debugText, { color: colors.onSurfaceVariant }]}>
            Tentative {retryCount + 1}/3
          </Text>
        </View>
      );
    }

    // Après 3 retries, afficher une erreur
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.error }]}>
          ❌ Impossible de charger le profil
        </Text>
        <Text style={[styles.debugText, { color: colors.onSurfaceVariant }]}>
          User ID: {user.uid}
        </Text>
        <Text style={[styles.debugText, { color: colors.onSurfaceVariant }]}>
          Email: {user.email}
        </Text>
        <Text
          style={[
            styles.debugText,
            { color: colors.onSurfaceVariant, marginTop: SPACING.md },
          ]}
        >
          Vérifiez la console pour plus de détails
        </Text>
      </View>
    );
  }

  // État: Tout est OK
  console.log('✅ [ProfilScreen] État: OK - Affichage profil');

  const handleProposeServices = () => {
    console.log('Naviguer vers gestion des services');
  };

  const handleShowProducts = () => {
    console.log('Naviguer vers gestion des produits');
  };

  const handleServicePress = (service: string) => {
    console.log('Service sélectionné:', service);
  };

  const handleImagePress = (image: any) => {
    console.log('Image sélectionnée:', image);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header avec photo, nom, téléphone et bio */}
        <HeaderProfil userProfile={userJSON as any} />

        {/* Actions rapides */}
        <SectionActions
          onProposeServices={handleProposeServices}
          onShowProducts={handleShowProducts}
        />

        {/* Services préférés */}
        <ServicesSection
          userProfile={userJSON as any}
          onServicePress={handleServicePress}
        />

        {/* Produits capillaires préférés */}
        <ProduitsSection userProfile={userJSON as any} />

        {/* Galerie de coupes favorites */}
        <GalerieSection onImagePress={handleImagePress} />
      </ScrollView>
    </View>
  );
};
