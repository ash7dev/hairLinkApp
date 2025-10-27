// src/components/common/ProductCard.tsx
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../providers/ThemeProvider';
import { Produit, MockBarber } from '../../data/mockBarbers';
import { ProductDetailsModal } from './ProductDetailsModal';
import { SPACING, RADIUS, SHADOWS, TYPOGRAPHY } from '../../styles/theme';

interface ProductCardProps {
  product: Produit;
  barber?: MockBarber; // Coiffeur qui vend le produit
  onPress?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  barber,
  onPress,
}) => {
  const { colors } = useAppTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      setModalVisible(true);
    }
  };

  const dynamicStyles = {
    card: {
      backgroundColor: colors.surface,
    },
    name: {
      color: colors.onSurface,
    },
    price: {
      color: colors.primary,
    },
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.card, dynamicStyles.card, SHADOWS.medium]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Image source={product.photo} style={styles.image} />
        <View style={styles.info}>
          <Text style={[styles.name, dynamicStyles.name]} numberOfLines={1}>
            {product.nom}
          </Text>
          <Text style={[styles.price, dynamicStyles.price, TYPOGRAPHY.body]}>
            {product.prix.toLocaleString()} FCFA
          </Text>
        </View>
      </TouchableOpacity>

      <ProductDetailsModal
        visible={modalVisible}
        product={product}
        barber={barber}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 140,
    borderRadius: RADIUS.lg,
    marginRight: SPACING.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 110,
  },
  info: {
    padding: SPACING.sm,
  },
  name: {
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 4,
  },
  price: {
    fontWeight: '700',
  },
});
