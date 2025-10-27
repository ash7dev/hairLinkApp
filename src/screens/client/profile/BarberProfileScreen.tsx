// src/screens/client/BarberProfileScreen.tsx
import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Animated,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import {
  Text,
  IconButton,
  Button,
  Chip,
  Divider,
  Card,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { mockBarbers, MockBarber } from '../../../data/mockBarbers';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { SPACING, TYPOGRAPHY, RADIUS, SHADOWS } from '../../../styles/theme';
import { useFadeIn } from '../../../utils/animations';

type BarberProfileRouteProp = RouteProp<RootStackParamList, 'BarberProfile'>;
type BarberProfileNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BarberProfile'
>;

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 300;

export const BarberProfileScreen: React.FC = () => {
  const route = useRoute<BarberProfileRouteProp>();
  const navigation = useNavigation<BarberProfileNavigationProp>();
  const { colors } = useAppTheme();

  // Vérifier si les paramètres de route existent
  if (!route.params || !route.params.barberId) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.onSurface, textAlign: 'center' }}>
          Erreur de navigation - ID du coiffeur manquant
        </Text>
      </View>
    );
  }

  const { barberId } = route.params;

  const barber = mockBarbers.find((b) => b.uid === barberId);
  const scrollY = useRef(new Animated.Value(0)).current;
  const opacity = useFadeIn(400);

  const [selectedTab, setSelectedTab] = useState<
    'services' | 'portfolio' | 'products'
  >('services');

  if (!barber) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.onSurface, textAlign: 'center' }}>
          Coiffeur introuvable
        </Text>
      </View>
    );
  }

  const handleCall = () => {
    if (barber.telephone) {
      Linking.openURL(`tel:${barber.telephone}`);
    }
  };

  const handleGetDirections = () => {
    const { latitude, longitude } = {
      latitude: barber.location.coordinates.coordinates[1],
      longitude: barber.location.coordinates.coordinates[0],
    };
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  const handleBooking = () => {
    // Ouvrir WhatsApp avec le numéro du coiffeur
    if (barber.telephone) {
      const phoneNumber = barber.telephone.replace(/\D/g, ''); // Nettoyer le numéro
      const message = encodeURIComponent(
        `Bonjour ${barber.name}, j'aimerais prendre rendez-vous.`
      );
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

      Linking.openURL(whatsappUrl).catch(() => {
        Alert.alert('Erreur', "Impossible d'ouvrir WhatsApp");
      });
    }
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT - 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.3, 1],
    extrapolate: 'clamp',
  });

  const imageTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [0, -HEADER_HEIGHT / 2],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated Header */}
      <Animated.View
        style={[
          styles.animatedHeader,
          {
            backgroundColor: colors.primary,
            opacity: headerOpacity,
          },
        ]}
      >
        <Text
          style={[styles.headerTitle, { color: colors.onPrimary }]}
          numberOfLines={1}
        >
          {barber.name}
        </Text>
      </Animated.View>

      {/* Back Button */}
      <TouchableOpacity
        style={[styles.backButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
        onPress={() => navigation.goBack()}
      >
        <IconButton icon='arrow-left' iconColor='#fff' size={24} />
      </TouchableOpacity>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
      >
        {/* Hero Image avec Logo */}
        <Animated.View
          style={[
            styles.heroContainer,
            {
              transform: [
                { scale: imageScale },
                { translateY: imageTranslateY },
              ],
            },
          ]}
        >
          <Image
            source={
              typeof barber.logo === 'string'
                ? { uri: barber.logo }
                : barber.logo
            }
            style={styles.heroImage}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.heroGradient}
          />
        </Animated.View>

        {/* Informations principales */}
        <View style={[styles.mainInfo, { backgroundColor: colors.background }]}>
          <View style={styles.nameContainer}>
            <Text
              style={[
                styles.barberName,
                TYPOGRAPHY.h2,
                { color: colors.onSurface },
              ]}
            >
              {barber.name}
            </Text>
            <View style={styles.ratingContainer}>
              <IconButton
                icon='star'
                iconColor='#FFD700'
                size={20}
                style={{ margin: 0 }}
              />
              <Text
                style={[
                  styles.rating,
                  TYPOGRAPHY.h3,
                  { color: colors.onSurface },
                ]}
              >
                {barber.avisMoyenne}
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.description,
              TYPOGRAPHY.body,
              { color: colors.onSurfaceVariant },
            ]}
          >
            {barber.description}
          </Text>

          {/* Localisation et distance */}
          <View style={styles.locationContainer}>
            <IconButton
              icon='map-marker'
              iconColor={colors.primary}
              size={20}
              style={{ margin: 0 }}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.address,
                  TYPOGRAPHY.bodySmall,
                  { color: colors.onSurface },
                ]}
              >
                {barber.location.address}
              </Text>
              {barber.distance && (
                <Text
                  style={[
                    styles.distance,
                    TYPOGRAPHY.caption,
                    { color: colors.primary },
                  ]}
                >
                  À {barber.distance} km
                </Text>
              )}
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Button
              mode='outlined'
              onPress={handleCall}
              icon='phone'
              style={[styles.actionButton, { borderColor: colors.primary }]}
              labelStyle={{ color: colors.primary }}
            >
              Appeler
            </Button>
            <Button
              mode='outlined'
              onPress={handleGetDirections}
              icon='directions'
              style={[styles.actionButton, { borderColor: colors.primary }]}
              labelStyle={{ color: colors.primary }}
            >
              Itinéraire
            </Button>
          </View>
        </View>

        <Divider style={{ marginVertical: SPACING.md }} />

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            onPress={() => setSelectedTab('services')}
            style={[
              styles.tab,
              selectedTab === 'services' && {
                borderBottomColor: colors.primary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                TYPOGRAPHY.body,
                {
                  color:
                    selectedTab === 'services'
                      ? colors.primary
                      : colors.onSurfaceVariant,
                  fontWeight: selectedTab === 'services' ? '600' : '400',
                },
              ]}
            >
              Services
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSelectedTab('portfolio')}
            style={[
              styles.tab,
              selectedTab === 'portfolio' && {
                borderBottomColor: colors.primary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                TYPOGRAPHY.body,
                {
                  color:
                    selectedTab === 'portfolio'
                      ? colors.primary
                      : colors.onSurfaceVariant,
                  fontWeight: selectedTab === 'portfolio' ? '600' : '400',
                },
              ]}
            >
              Portfolio
            </Text>
          </TouchableOpacity>

          {barber.produits && barber.produits.length > 0 && (
            <TouchableOpacity
              onPress={() => setSelectedTab('products')}
              style={[
                styles.tab,
                selectedTab === 'products' && {
                  borderBottomColor: colors.primary,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  TYPOGRAPHY.body,
                  {
                    color:
                      selectedTab === 'products'
                        ? colors.primary
                        : colors.onSurfaceVariant,
                    fontWeight: selectedTab === 'products' ? '600' : '400',
                  },
                ]}
              >
                Produits
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Content based on selected tab */}
        <Animated.View style={[styles.tabContent, { opacity }]}>
          {selectedTab === 'services' && (
            <View style={styles.servicesGrid}>
              {Object.entries(barber.tarifs).map(([serviceName, tarif]) => (
                <Card
                  key={serviceName}
                  style={[
                    styles.serviceCard,
                    { backgroundColor: colors.surface },
                    SHADOWS.small,
                  ]}
                >
                  <Image
                    source={
                      typeof tarif.photo === 'string'
                        ? { uri: tarif.photo }
                        : tarif.photo
                    }
                    style={styles.serviceImage}
                  />
                  <View style={styles.serviceInfo}>
                    <Text
                      style={[
                        styles.serviceName,
                        TYPOGRAPHY.body,
                        { color: colors.onSurface },
                      ]}
                    >
                      {serviceName}
                    </Text>
                    <Text
                      style={[
                        styles.servicePrice,
                        TYPOGRAPHY.h3,
                        { color: colors.primary },
                      ]}
                    >
                      {tarif.prix} FCFA
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {selectedTab === 'portfolio' && barber.bibliotheque && (
            <View style={styles.portfolioGrid}>
              {barber.bibliotheque.map((photo, index) => (
                <Image
                  key={index}
                  source={typeof photo === 'string' ? { uri: photo } : photo}
                  style={styles.portfolioImage}
                />
              ))}
            </View>
          )}

          {selectedTab === 'products' && barber.produits && (
            <View style={styles.productsGrid}>
              {barber.produits.map((product, index) => (
                <Card
                  key={index}
                  style={[
                    styles.productCard,
                    { backgroundColor: colors.surface },
                    SHADOWS.small,
                  ]}
                >
                  <Image
                    source={
                      typeof product.photo === 'string'
                        ? { uri: product.photo }
                        : product.photo
                    }
                    style={styles.productImage}
                  />
                  <View style={styles.productInfo}>
                    <Text
                      style={[
                        styles.productName,
                        TYPOGRAPHY.body,
                        { color: colors.onSurface },
                      ]}
                      numberOfLines={2}
                    >
                      {product.nom}
                    </Text>
                    {product.description && (
                      <Text
                        style={[
                          styles.productDescription,
                          TYPOGRAPHY.caption,
                          { color: colors.onSurfaceVariant },
                        ]}
                        numberOfLines={2}
                      >
                        {product.description}
                      </Text>
                    )}
                    <Text
                      style={[
                        styles.productPrice,
                        TYPOGRAPHY.body,
                        { color: colors.primary },
                      ]}
                    >
                      {product.prix} FCFA
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          )}
        </Animated.View>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>

      {/* Floating Booking Button */}
      <View style={[styles.floatingButton, SHADOWS.large]}>
        <Button
          mode='contained'
          onPress={handleBooking}
          icon='whatsapp'
          style={[styles.bookButton, { backgroundColor: colors.primary }]}
          labelStyle={[styles.bookButtonLabel, { color: colors.onPrimary }]}
        >
          Message sur WhatsApp
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 10,
    justifyContent: 'flex-end',
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.xl + 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: SPACING.md,
    zIndex: 20,
    borderRadius: RADIUS.round,
    overflow: 'hidden',
  },
  heroContainer: {
    height: HEADER_HEIGHT,
    width: width,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  mainInfo: {
    padding: SPACING.lg,
    marginTop: -30,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  barberName: {
    flex: 1,
    fontWeight: '700',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontWeight: '600',
    marginLeft: -8,
  },
  description: {
    marginBottom: SPACING.md,
    lineHeight: 22,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  address: {
    marginLeft: SPACING.xs,
    lineHeight: 20,
  },
  distance: {
    marginLeft: SPACING.xs,
    marginTop: 4,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  actionButton: {
    flex: 1,
    borderRadius: RADIUS.lg,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  tabText: {},
  tabContent: {
    padding: SPACING.lg,
  },
  servicesGrid: {
    gap: SPACING.md,
  },
  serviceCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  serviceImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  serviceInfo: {
    padding: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  serviceName: {
    flex: 1,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  servicePrice: {
    fontWeight: '700',
  },
  portfolioGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  portfolioImage: {
    width: (width - SPACING.lg * 2 - SPACING.sm * 2) / 3,
    height: (width - SPACING.lg * 2 - SPACING.sm * 2) / 3,
    borderRadius: RADIUS.md,
    resizeMode: 'cover',
  },
  productsGrid: {
    gap: SPACING.md,
  },
  productCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    flexDirection: 'row',
    marginBottom: SPACING.sm,
  },
  productImage: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  productInfo: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  productName: {
    fontWeight: '600',
    marginBottom: 4,
  },
  productDescription: {
    marginBottom: 8,
  },
  productPrice: {
    fontWeight: '700',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    backgroundColor: 'transparent', // Changed from #fff to transparent
  },
  bookButton: {
    borderRadius: RADIUS.lg,
    paddingVertical: 4,
  },
  bookButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
