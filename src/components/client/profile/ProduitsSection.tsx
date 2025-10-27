// src/components/client/profile/ProduitsSection.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useAppTheme } from '../../providers/ThemeProvider';
import { MockBarber } from '../../../data/mockBarbers';
import { ProductCarousel } from '../../common/ProductCarousel';
import { SPACING, TYPOGRAPHY } from '../../../styles/theme';

interface ProduitsSectionProps {
  barber?: MockBarber;
  userProfile?: MockBarber;
}

export const ProduitsSection: React.FC<ProduitsSectionProps> = ({ barber, userProfile }) => {
  const { colors } = useAppTheme();

  // Determine which data to use
  const profile = userProfile || barber;

  if (!profile?.produits || profile.produits.length === 0) {
    return null;
  }

  // Transformer les produits en ajoutant l'info du profil
  const productsWithProfile = profile.produits.map((product) => ({
    ...product,
    barber: profile,
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text
        style={[
          styles.sectionTitle,
          TYPOGRAPHY.h3,
          { color: colors.onBackground },
        ]}
      >
        Produits capillaires
      </Text>

      <ProductCarousel
        products={productsWithProfile}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
});
