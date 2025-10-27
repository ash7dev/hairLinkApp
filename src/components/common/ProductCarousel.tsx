// src/components/common/ProductCarousel.tsx
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { ProductCard } from './ProductCard';
import { useAppTheme } from '../providers/ThemeProvider';
import { Produit, MockBarber } from '../../data/mockBarbers';
import { SPACING, TYPOGRAPHY } from '../../styles/theme';

interface ProductWithBarber extends Produit {
  barber?: MockBarber;
}

interface ProductCarouselProps {
  title?: string;
  products: ProductWithBarber[];
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  title,
  products,
}) => {
  const { colors } = useAppTheme();

  if (!products || products.length === 0) return null;

  return (
    <View style={styles.container}>
      {title && (
        <Text
          style={[styles.title, TYPOGRAPHY.h3, { color: colors.onSurface }]}
        >
          {title}
        </Text>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {products.map((item, index) => (
          <ProductCard
            key={`${item.nom}-${index}`}
            product={item}
            barber={item.barber}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.sm,
  },
  title: {
    marginBottom: SPACING.md,
    fontWeight: '700',
  },
  scrollContent: {
    paddingRight: SPACING.md,
  },
});
