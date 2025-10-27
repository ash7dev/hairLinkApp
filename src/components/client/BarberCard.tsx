// src/components/client/BarberCard.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
  Image,
  Animated,
} from 'react-native';
import {
  Card,
  Text,
  IconButton,
  Badge,
  Button,
  Chip,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MockBarber, getLatLng } from '../../data/mockBarbers';
import { useAppTheme } from '../providers/ThemeProvider';
import { BarberDetailsModal } from './BarberDetailsModal';
import { SPACING, RADIUS, SHADOWS, TYPOGRAPHY } from '../../styles/theme';
import { useFadeSlide, createPressAnimation } from '../../utils/animations';

interface BarberCardProps {
  barber: MockBarber;
  onPress?: () => void;
  index?: number;
}

export const BarberCard: React.FC<BarberCardProps> = ({
  barber,
  onPress,
  index = 0,
}) => {
  const { colors } = useAppTheme();
  const [isFavorite, setIsFavorite] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  // Animations
  const { opacity, translateY } = useFadeSlide(400, index * 100);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pressAnimations = createPressAnimation(scaleAnim);

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      setModalVisible(true);
    }
  };

  const handleCall = (e: any) => {
    e.stopPropagation();
    const phoneNumber = '+221771234567';
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      Alert.alert('Erreur', "Impossible de passer l'appel");
    });
  };

  const handleFavorite = (e: any) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleViewOnMap = (e: any) => {
    e.stopPropagation();
    const { latitude, longitude } = getLatLng(barber);
    const label = encodeURIComponent(barber.name);
    const url =
      Platform.OS === 'ios'
        ? `maps://maps.apple.com/?ll=${latitude},${longitude}&q=${label}`
        : `geo:0,0?q=${latitude},${longitude}(${label})`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Erreur', "Impossible d'ouvrir la carte");
    });
  };

  const handleViewServices = (e: any) => {
    e.stopPropagation();
    setModalVisible(true);
  };

  const dynamicStyles = {
    card: {
      backgroundColor: colors.surface,
    },
    serviceChip: {
      backgroundColor: colors.surfaceVariant,
    },
    distance: {
      color: colors.onSurfaceVariant,
    },
    description: {
      color: colors.onSurfaceVariant,
    },
  };

  return (
    <>
      <Animated.View
        style={{
          opacity,
          transform: [{ translateY }, { scale: scaleAnim }],
        }}
      >
        <TouchableOpacity
          onPress={handlePress}
          activeOpacity={0.9}
          {...pressAnimations}
        >
          <Card style={[styles.card, dynamicStyles.card, SHADOWS.medium]}>
            {/* Image avec gradient overlay */}
            <View style={styles.coverContainer}>
              <Image
                source={barber.logo}
                style={styles.mainLogo}
                resizeMode='cover'
              />

              {/* Gradient overlay pour meilleure lisibilité */}
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.gradientOverlay}
              />

              {/* Badge note avec glassmorphism effect */}
              <View
                style={[
                  styles.ratingBadge,
                  { backgroundColor: 'rgba(255,255,255,0.95)' },
                ]}
              >
                <Text style={styles.ratingText}>
                  {barber.avisMoyenne.toFixed(1)}
                </Text>
              </View>

              {/* Favorite button avec effet */}
              <TouchableOpacity
                onPress={handleFavorite}
                style={[
                  styles.favoriteButton,
                  { backgroundColor: colors.backdrop },
                ]}
              >
                <IconButton
                  icon={isFavorite ? 'heart' : 'heart-outline'}
                  iconColor={isFavorite ? colors.error : colors.onPrimary}
                  size={22}
                  style={styles.favoriteIcon}
                />
              </TouchableOpacity>
            </View>

            <Card.Content style={styles.content}>
              {/* Header avec nom */}
              <View style={styles.header}>
                <Text
                  style={[
                    styles.name,
                    TYPOGRAPHY.h3,
                    { color: colors.onSurface },
                  ]}
                  numberOfLines={1}
                >
                  {barber.name}
                </Text>
              </View>

              {/* Description */}
              <Text
                style={[
                  styles.description,
                  TYPOGRAPHY.bodySmall,
                  dynamicStyles.description,
                ]}
                numberOfLines={2}
              >
                {barber.description}
              </Text>

              {/* Services tags */}
              <View style={styles.servicesContainer}>
                {barber.services.slice(0, 3).map((service) => (
                  <Chip
                    key={service}
                    mode='flat'
                    compact
                    style={[styles.serviceChip, dynamicStyles.serviceChip]}
                    textStyle={[styles.serviceChipText, TYPOGRAPHY.caption]}
                    onPress={() =>
                      Alert.alert(
                        'Service',
                        `Prix: ${barber.tarifs[service]?.prix} FCFA`
                      )
                    }
                  >
                    {service.length > 12
                      ? service.substring(0, 12) + '...'
                      : service}
                  </Chip>
                ))}
                {barber.services.length > 3 && (
                  <Chip
                    mode='flat'
                    compact
                    style={[styles.serviceChip, dynamicStyles.serviceChip]}
                    textStyle={[styles.serviceChipText, TYPOGRAPHY.caption]}
                    onPress={handleViewServices}
                  >
                    +{barber.services.length - 3}
                  </Chip>
                )}
              </View>

              {/* Footer avec distance et actions */}
              <View style={styles.footer}>
                <TouchableOpacity
                  onPress={handleViewOnMap}
                  style={styles.locationContainer}
                >
                  <IconButton
                    icon='map-marker'
                    size={18}
                    iconColor={colors.primary}
                    style={styles.locationIcon}
                  />
                  <View style={styles.locationTextContainer}>
                    <Text
                      style={[
                        styles.address,
                        TYPOGRAPHY.caption,
                        dynamicStyles.distance,
                      ]}
                      numberOfLines={1}
                    >
                      {barber.location.address}
                    </Text>
                    <Text
                      style={[
                        styles.distance,
                        TYPOGRAPHY.caption,
                        { color: colors.primary },
                      ]}
                    >
                      {barber.distance} km
                    </Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.actions}>
                  <IconButton
                    icon='phone'
                    size={20}
                    onPress={handleCall}
                    iconColor={colors.onPrimary}
                    style={[
                      styles.actionButton,
                      { backgroundColor: colors.primaryContainer },
                    ]}
                  />
                  <IconButton
                    icon='map-marker'
                    size={20}
                    onPress={handleViewOnMap}
                    iconColor={colors.onPrimary}
                    style={[
                      styles.actionButton,
                      { backgroundColor: colors.secondaryContainer },
                    ]}
                  />
                  <IconButton
                    icon='eye'
                    size={20}
                    onPress={handleViewServices}
                    iconColor='#fff'
                    style={[
                      styles.actionButton,
                      { backgroundColor: '#FF6B00' },
                    ]}
                  />
                </View>
              </View>
            </Card.Content>
          </Card>
        </TouchableOpacity>
      </Animated.View>

      <BarberDetailsModal
        visible={modalVisible}
        barber={barber}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  coverContainer: {
    position: 'relative',
    height: 200,
  },
  mainLogo: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  ratingBadge: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    ...SHADOWS.small,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#000',
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    borderRadius: RADIUS.round,
    ...SHADOWS.small,
  },
  favoriteIcon: {
    margin: 0,
  },
  content: {
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  header: {
    marginBottom: SPACING.sm,
  },
  name: {
    flex: 1,
  },
  description: {
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  serviceChip: {
    height: 28,
  },
  serviceChipText: {
    fontSize: 11,
    marginVertical: 0,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  locationContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    margin: 0,
    marginRight: -SPACING.xs,
  },
  locationTextContainer: {
    flex: 1,
  },
  address: {
    fontSize: 11,
    marginBottom: 2,
  },
  distance: {
    fontSize: 12,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actionButton: {
    margin: 0,
  },
});
