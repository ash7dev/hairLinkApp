// src/components/client/profile/GalerieSection.tsx
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useAppTheme } from '../../providers/ThemeProvider';
import { SPACING, RADIUS } from '../../../styles/theme';

interface GalleryImage {
  id: string;
  uri: string;
  caption?: string;
}

interface GalerieSectionProps {
  images?: GalleryImage[];
  onImagePress?: (image: GalleryImage) => void;
}

// Images par défaut (à remplacer par les vraies images du portfolio)
const defaultImages: GalleryImage[] = [
  { id: '1', uri: 'https://via.placeholder.com/200x200?text=Coupe+1' },
  { id: '2', uri: 'https://via.placeholder.com/200x200?text=Coupe+2' },
  { id: '3', uri: 'https://via.placeholder.com/200x200?text=Coupe+3' },
  { id: '4', uri: 'https://via.placeholder.com/200x200?text=Coupe+4' },
];

export const GalerieSection: React.FC<GalerieSectionProps> = ({
  images = defaultImages,
  onImagePress,
}) => {
  const { colors } = useAppTheme();

  if (images.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text
        style={[
          styles.sectionTitle,
          { color: colors.onBackground },
        ]}
      >
        Galerie de coupes
      </Text>

      <View style={styles.grid}>
        {/* Grouper les images par paires pour créer des rangées */}
        {Array.from({ length: Math.ceil(images.length / 2) }, (_, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {/* Première image de la paire */}
            {images[rowIndex * 2] && (
              <TouchableOpacity
                style={styles.imageContainer}
                onPress={() => onImagePress?.(images[rowIndex * 2])}
                activeOpacity={0.8}
              >
                <Image source={{ uri: images[rowIndex * 2].uri }} style={styles.image} />
              </TouchableOpacity>
            )}

            {/* Deuxième image de la paire (si elle existe) */}
            {images[rowIndex * 2 + 1] && (
              <TouchableOpacity
                style={styles.imageContainer}
                onPress={() => onImagePress?.(images[rowIndex * 2 + 1])}
                activeOpacity={0.8}
              >
                <Image source={{ uri: images[rowIndex * 2 + 1].uri }} style={styles.image} />
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  grid: {
    paddingBottom: SPACING.xl,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  imageContainer: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
