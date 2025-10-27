// src/components/client/BarberDetailsModal.tsx
import React, { useState } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
  Platform,
  Linking,
  Alert,
} from 'react-native';
import {
  Text,
  IconButton,
  Button,
  Chip,
  Divider,
  Surface,
} from 'react-native-paper';
import { MockBarber, getMainPhoto, getLatLng } from '../../data/mockBarbers';
import { useAppTheme } from '../providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type BarberModalNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BarberProfile'
>;

interface BarberDetailsModalProps {
  visible: boolean;
  barber: MockBarber;
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 300;

export const BarberDetailsModal: React.FC<BarberDetailsModalProps> = ({
  visible,
  barber,
  onClose,
}) => {
  const { colors } = useAppTheme();
  const navigation = useNavigation<BarberModalNavigationProp>();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleWhatsAppContact = () => {
    if (!selectedService) {
      Alert.alert(
        'Service requis',
        'Veuillez sélectionner un service avant de contacter le barbier.'
      );
      return;
    }

    const service = selectedService.replace(/_/g, ' ');
    const tarif = barber.tarifs[selectedService];
    const prix = tarif?.prix.toLocaleString();

    // Message pré-rempli pour WhatsApp
    const message = `Bonjour ${barber.name},\n\nJe souhaite réserver le service "${service}" (${prix} FCFA).\n\nPouvez-vous me confirmer votre disponibilité ?\n\nMerci !`;

    // Numéro de téléphone du barbier (à ajouter dans votre interface MockBarber)
    // Format international sans + ni espaces : 221XXXXXXXXX pour le Sénégal
    const phoneNumber = barber.telephone || '221700000000'; // Numéro par défaut

    const whatsappUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(
      message
    )}`;

    Linking.canOpenURL(whatsappUrl)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(whatsappUrl);
        } else {
          Alert.alert(
            'WhatsApp non disponible',
            'Veuillez installer WhatsApp pour contacter le barbier.'
          );
        }
      })
      .catch((err) => {
        console.error("Erreur lors de l'ouverture de WhatsApp:", err);
        Alert.alert(
          'Erreur',
          "Impossible d'ouvrir WhatsApp. Veuillez réessayer."
        );
      });
  };

  const handleServiceSelect = (service: string) => {
    setSelectedService(service === selectedService ? null : service);
  };

  // Styles dynamiques basés sur le thème
  const dynamicStyles = {
    container: {
      backgroundColor: colors.background,
    },
    closeButton: {
      backgroundColor: colors.backdrop,
    },
    gradientOverlay: {
      backgroundColor: colors.backdrop,
    },
    heroTitle: {
      color: colors.onPrimary,
    },
    ratingBadge: {
      backgroundColor: colors.surface,
    },
    ratingText: {
      color: colors.onSurface,
    },
    distanceBadge: {
      backgroundColor: colors.surface,
    },
    distanceText: {
      color: colors.onSurface,
    },
    footer: {
      backgroundColor: colors.surface,
      borderTopColor: colors.outline,
    },
  };

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType='slide'
      presentationStyle='pageSheet'
    >
      <View style={[styles.container, dynamicStyles.container]}>
        {/* Hero Header avec logo */}
        <View style={styles.heroSection}>
          <Image
            source={barber.logo}
            style={styles.heroImage}
            resizeMode='cover'
          />

          {/* Gradient overlay */}
          <View
            style={[styles.gradientOverlay, dynamicStyles.gradientOverlay]}
          />

          {/* Close button */}
          <Pressable
            onPress={onClose}
            style={[styles.closeButton, dynamicStyles.closeButton]}
          >
            <IconButton icon='close' iconColor={colors.onPrimary} size={24} />
          </Pressable>

          {/* Header info overlay */}
          <View style={styles.heroContent}>
            <Text style={[styles.heroTitle, dynamicStyles.heroTitle]}>
              {barber.name}
            </Text>
            <View style={styles.heroMeta}>
              <View style={styles.ratingContainer}>
                <IconButton
                  icon='star'
                  iconColor='#FFD700'
                  size={20}
                  style={{ margin: 0 }}
                />
                <Text style={[styles.ratingText, dynamicStyles.ratingText]}>
                  {barber.avisMoyenne.toFixed(1)}
                </Text>
              </View>
              <View style={[styles.distanceBadge, dynamicStyles.distanceBadge]}>
                <Text style={[styles.distanceText, dynamicStyles.distanceText]}>
                  📍 {barber.distance} km
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentWrapper}>
          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Description */}
            <Surface
              style={[styles.section, { backgroundColor: colors.surface }]}
              elevation={2}
            >
              <View style={styles.sectionHeader}>
                <IconButton
                  icon='information'
                  size={24}
                  iconColor={colors.primary}
                />
                <Text
                  style={[styles.sectionTitle, { color: colors.onSurface }]}
                >
                  À propos
                </Text>
              </View>
              <Text
                style={[styles.description, { color: colors.onSurfaceVariant }]}
              >
                {barber.description}
              </Text>
            </Surface>

            <Divider style={styles.divider} />

            {/* Services & Tarifs */}
            <Surface
              style={[styles.section, { backgroundColor: colors.surface }]}
              elevation={2}
            >
              <View style={styles.sectionHeader}>
                <IconButton
                  icon='scissors-cutting'
                  size={24}
                  iconColor={colors.primary}
                />
                <Text
                  style={[styles.sectionTitle, { color: colors.onSurface }]}
                >
                  Services & Tarifs
                </Text>
              </View>

              <View style={styles.servicesGrid}>
                {barber.services.map((service) => {
                  const tarif = barber.tarifs[service];
                  const isSelected = selectedService === service;

                  return (
                    <Pressable
                      key={service}
                      onPress={() => handleServiceSelect(service)}
                      style={[
                        styles.serviceCard,
                        {
                          backgroundColor: isSelected
                            ? colors.primaryContainer
                            : colors.surfaceVariant,
                          borderColor: isSelected
                            ? colors.primary
                            : 'transparent',
                        },
                      ]}
                      android_ripple={{ color: colors.primary }}
                    >
                      <Image
                        source={tarif?.photo}
                        style={styles.serviceImage}
                        resizeMode='cover'
                      />
                      <View style={styles.serviceInfo}>
                        <Text
                          style={[
                            styles.serviceName,
                            {
                              color: isSelected
                                ? colors.onPrimaryContainer
                                : colors.onSurface,
                            },
                          ]}
                          numberOfLines={1}
                        >
                          {service.replace(/_/g, ' ')}
                        </Text>
                        <Text
                          style={[
                            styles.servicePrice,
                            {
                              color: isSelected
                                ? colors.onPrimaryContainer
                                : colors.primary,
                            },
                          ]}
                        >
                          {tarif?.prix.toLocaleString()} FCFA
                        </Text>
                      </View>
                      {isSelected && (
                        <View
                          style={[
                            styles.checkmark,
                            { backgroundColor: colors.primary },
                          ]}
                        >
                          <IconButton
                            icon='check'
                            iconColor={colors.onPrimary}
                            size={16}
                            style={styles.checkIcon}
                          />
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </Surface>

            <Divider style={styles.divider} />

            {/* Location */}
            <Surface
              style={[styles.section, { backgroundColor: colors.surface }]}
              elevation={2}
            >
              <View style={styles.sectionHeader}>
                <IconButton
                  icon='map-marker-radius'
                  size={24}
                  iconColor={colors.primary}
                />
                <Text
                  style={[styles.sectionTitle, { color: colors.onSurface }]}
                >
                  Localisation
                </Text>
              </View>
              <View style={styles.locationInfo}>
                <Text
                  style={[styles.address, { color: colors.onSurfaceVariant }]}
                >
                  {barber.location.address}
                </Text>
                <Button
                  mode='outlined'
                  icon='directions'
                  onPress={() => {
                    const { latitude, longitude } = getLatLng(barber);
                    const label = encodeURIComponent(barber.name);
                    const url =
                      Platform.OS === 'ios'
                        ? `maps://maps.apple.com/?ll=${latitude},${longitude}&q=${label}`
                        : `geo:0,0?q=${latitude},${longitude}(${label})`;
                    Linking.openURL(url).catch(() => {
                      Alert.alert('Erreur', "Impossible d'ouvrir la carte");
                    });
                  }}
                  style={styles.directionsButton}
                >
                  Itinéraire
                </Button>
              </View>
            </Surface>

            {/* Spacer pour le footer */}
            <View style={styles.contentSpacer} />
          </ScrollView>
        </View>

        {/* Footer fixe avec CTA WhatsApp */}
        <View style={[styles.footer, dynamicStyles.footer]}>
          <View style={styles.footerContent}>
            <View style={styles.priceContainer}>
              <Text
                style={[styles.footerLabel, { color: colors.onSurfaceVariant }]}
              >
                {selectedService
                  ? 'Service sélectionné'
                  : 'Sélectionnez un service'}
              </Text>
              {selectedService && (
                <Text style={[styles.footerPrice, { color: colors.primary }]}>
                  {barber.tarifs[selectedService]?.prix.toLocaleString()} FCFA
                </Text>
              )}
            </View>
            <Button
              mode='contained'
              onPress={handleWhatsAppContact}
              style={[
                styles.whatsappButton,
                !selectedService && styles.whatsappButtonDisabled,
              ]}
              contentStyle={styles.whatsappButtonContent}
              disabled={!selectedService}
              labelStyle={styles.whatsappButtonLabel}
              icon='whatsapp'
              buttonColor='#25D366'
            >
              Contacter
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroSection: {
    height: HEADER_HEIGHT,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.3,
  },
  closeButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    right: 16,
    zIndex: 10,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContent: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  distanceBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  distanceText: {
    fontSize: 14,
    fontWeight: '600',
  },
  contentWrapper: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  divider: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  servicesGrid: {
    gap: 12,
  },
  serviceCard: {
    flexDirection: 'row',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    elevation: 1,
    position: 'relative',
  },
  serviceImage: {
    width: 100,
    height: 100,
  },
  serviceInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  servicePrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkIcon: {
    margin: 0,
  },
  locationInfo: {
    gap: 12,
  },
  address: {
    fontSize: 15,
    lineHeight: 22,
  },
  directionsButton: {
    alignSelf: 'flex-start',
  },
  contentSpacer: {
    height: 120,
  },
  footer: {
    borderTopWidth: 1,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  priceContainer: {
    flex: 1,
    marginRight: 16,
  },
  footerLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  footerPrice: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  whatsappButton: {
    minWidth: 140,
  },
  whatsappButtonDisabled: {
    opacity: 0.5,
  },
  whatsappButtonContent: {
    paddingVertical: 8,
  },
  whatsappButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
