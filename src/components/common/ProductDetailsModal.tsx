// src/components/common/ProductDetailsModal.tsx
import React from 'react';
import {
  View,
  StyleSheet,
  Modal,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
  Dimensions,
} from 'react-native';
import { Text, IconButton, Button, Divider } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../providers/ThemeProvider';
import { Produit, MockBarber } from '../../data/mockBarbers';
import { SPACING, RADIUS, SHADOWS, TYPOGRAPHY } from '../../styles/theme';

interface ProductDetailsModalProps {
  visible: boolean;
  product: Produit;
  barber?: MockBarber; // Coiffeur qui vend le produit
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  visible,
  product,
  barber,
  onClose,
}) => {
  const { colors } = useAppTheme();

  const handleCall = () => {
    if (!barber?.telephone) {
      Alert.alert('Erreur', 'Numéro de téléphone non disponible');
      return;
    }

    const phoneNumber = barber.telephone.replace(/\s/g, '');
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      Alert.alert('Erreur', "Impossible de passer l'appel");
    });
  };

  const handleWhatsApp = () => {
    if (!barber?.telephone) {
      Alert.alert('Erreur', 'Numéro de téléphone non disponible');
      return;
    }

    const phoneNumber = barber.telephone.replace(/\s/g, '').replace(/^\+/, '');
    const message = encodeURIComponent(
      `Bonjour, je suis intéressé(e) par le produit "${
        product.nom
      }" à ${product.prix.toLocaleString()} FCFA`
    );

    const url = `whatsapp://send?phone=${phoneNumber}&text=${message}`;

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          Alert.alert(
            'Erreur',
            "WhatsApp n'est pas installé sur votre appareil"
          );
        }
      })
      .catch(() => {
        Alert.alert('Erreur', "Impossible d'ouvrir WhatsApp");
      });
  };

  const dynamicStyles = {
    container: {
      backgroundColor: colors.background,
    },
    productName: {
      color: colors.onSurface,
    },
    price: {
      color: colors.primary,
    },
    description: {
      color: colors.onSurfaceVariant,
    },
    barberName: {
      color: colors.onSurfaceVariant,
    },
    sectionTitle: {
      color: colors.onSurface,
    },
  };

  return (
    <Modal
      visible={visible}
      animationType='slide'
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, dynamicStyles.container]}>
          {/* Header avec image */}
          <View style={styles.imageContainer}>
            <Image
              source={
                typeof product.photo === 'string'
                  ? { uri: product.photo }
                  : product.photo
              }
              style={styles.productImage}
              resizeMode='cover'
            />

            {/* Gradient overlay */}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.6)']}
              style={styles.gradientOverlay}
            />

            {/* Close button */}
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: colors.backdrop }]}
            >
              <IconButton icon='close' iconColor={colors.onPrimary} size={24} />
            </TouchableOpacity>

            {/* Price badge */}
            <View
              style={[styles.priceBadge, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.priceText, { color: colors.onPrimary }]}>
                {product.prix.toLocaleString()} FCFA
              </Text>
            </View>
          </View>

          {/* Content */}
          <ScrollView
            style={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.content}>
              {/* Product name */}
              <Text
                style={[
                  styles.productName,
                  TYPOGRAPHY.h2,
                  dynamicStyles.productName,
                ]}
              >
                {product.nom}
              </Text>

              {/* Barber info */}
              {barber && (
                <View style={styles.barberInfo}>
                  <Image source={barber.logo} style={styles.barberLogo} />
                  <View style={styles.barberDetails}>
                    <Text
                      style={[
                        styles.barberLabel,
                        TYPOGRAPHY.caption,
                        dynamicStyles.barberName,
                      ]}
                    >
                      Vendu par
                    </Text>
                    <Text
                      style={[
                        styles.barberName,
                        TYPOGRAPHY.body,
                        dynamicStyles.productName,
                      ]}
                    >
                      {barber.name}
                    </Text>
                  </View>
                </View>
              )}

              <Divider style={styles.divider} />

              {/* Description */}
              {product.description && (
                <View style={styles.section}>
                  <Text
                    style={[
                      styles.sectionTitle,
                      TYPOGRAPHY.h3,
                      dynamicStyles.sectionTitle,
                    ]}
                  >
                    Description
                  </Text>
                  <Text
                    style={[
                      styles.description,
                      TYPOGRAPHY.body,
                      dynamicStyles.description,
                    ]}
                  >
                    {product.description}
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>

          {/* Action buttons */}
          <View
            style={[
              styles.actionsContainer,
              {
                backgroundColor: colors.surface,
                borderTopColor: colors.outline,
              },
            ]}
          >
            <Button
              mode='outlined'
              onPress={handleCall}
              icon='phone'
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
              labelStyle={TYPOGRAPHY.body}
            >
              Appeler
            </Button>

            <Button
              mode='contained'
              onPress={handleWhatsApp}
              icon='whatsapp'
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
              labelStyle={TYPOGRAPHY.body}
              buttonColor='#25D366'
            >
              WhatsApp
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: height * 0.85,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: height * 0.35,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  closeButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    borderRadius: RADIUS.round,
    ...SHADOWS.small,
  },
  priceBadge: {
    position: 'absolute',
    bottom: SPACING.md,
    left: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    ...SHADOWS.medium,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '700',
  },
  scrollContent: {
    flex: 1,
  },
  content: {
    padding: SPACING.lg,
  },
  productName: {
    marginBottom: SPACING.md,
  },
  barberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  barberLogo: {
    width: 50,
    height: 50,
    borderRadius: RADIUS.md,
    marginRight: SPACING.md,
  },
  barberDetails: {
    flex: 1,
  },
  barberLabel: {
    marginBottom: 2,
  },
  barberName: {
    fontWeight: '600',
  },
  divider: {
    marginVertical: SPACING.md,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    marginBottom: SPACING.sm,
  },
  description: {
    lineHeight: 22,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: SPACING.lg,
    gap: SPACING.md,
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonContent: {
    paddingVertical: SPACING.sm,
  },
});
