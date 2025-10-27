// src/screens/client/home/HomeScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { Text, Searchbar, IconButton, Badge, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MockBarber, mockBarbers } from '../../../data/mockBarbers';
import { BarberCard } from '../../../components/client/BarberCard';
import { ProductCarousel } from '../../../components/common/ProductCarousel';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { SPACING, TYPOGRAPHY, RADIUS, SHADOWS } from '../../../styles/theme';
import { useFadeIn } from '../../../utils/animations';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Main'
>;

const { width, height } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const { colors, toggleTheme } = useAppTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBarbers, setFilteredBarbers] =
    useState<MockBarber[]>(mockBarbers);
  const [selectedFilter, setSelectedFilter] = useState<
    'all' | 'nearby' | 'top'
  >('all');

  const opacity = useFadeIn(400);

  // Récupérer tous les produits des coiffeurs avec leur info
  const allProducts = mockBarbers
    .flatMap((barber) =>
      (barber.produits || []).map((product) => ({
        ...product,
        barber, // Ajouter l'info du coiffeur
      }))
    )
    .slice(0, 10); // Limiter à 10 produits

  // Filtre par recherche et catégorie
  useEffect(() => {
    let filtered = mockBarbers;

    // Filtre par recherche
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(
        (barber) =>
          barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          barber.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          barber.services.some((service) =>
            service.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );
    }

    // Filtre par catégorie
    switch (selectedFilter) {
      case 'nearby':
        filtered = filtered.filter(
          (b) => b.distance !== undefined && b.distance <= 2
        );
        break;
      case 'top':
        filtered = filtered
          .sort((a, b) => b.avisMoyenne - a.avisMoyenne)
          .slice(0, 5);
        break;
      default:
        break;
    }

    setFilteredBarbers(filtered);
  }, [searchQuery, selectedFilter]);

  const handleBarberPress = (barberId: string) => {
    navigation.navigate('BarberProfile', { barberId });
  };

  const handleThemeToggle = () => {
    toggleTheme();
  };

  const handleFilterChange = (filter: 'all' | 'nearby' | 'top') => {
    setSelectedFilter(filter);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Hero Header avec gradient */}
      <LinearGradient
        colors={[colors.primary, colors.primaryContainer]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroHeader}
      >
        <View style={styles.headerTop}>
          <View style={styles.greetingContainer}>
            <Text
              style={[
                styles.greeting,
                TYPOGRAPHY.caption,
                { color: 'rgba(255,255,255,0.9)' },
              ]}
            >
              Bienvenue sur
            </Text>
            <Text
              style={[
                styles.appName,
                TYPOGRAPHY.h2,
                { color: colors.onPrimary },
              ]}
            >
              HairLink
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleThemeToggle}
            style={styles.themeButton}
          >
            <View
              style={[
                styles.themeIconContainer,
                { backgroundColor: 'rgba(255,255,255,0.2)' },
              ]}
            >
              <IconButton
                icon='moon-waning-crescent'
                size={22}
                iconColor={colors.onPrimary}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Searchbar */}
        <Searchbar
          placeholder='Rechercher un coiffeur, un style...'
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={[styles.searchbar, { backgroundColor: colors.surface }]}
          iconColor={colors.primary}
          elevation={3}
        />
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Chip
              selected={selectedFilter === 'all'}
              onPress={() => handleFilterChange('all')}
              style={[
                styles.filterChip,
                selectedFilter === 'all' && { backgroundColor: colors.primary },
              ]}
              textStyle={[
                styles.filterChipText,
                {
                  color:
                    selectedFilter === 'all'
                      ? colors.onPrimary
                      : colors.onSurface,
                },
              ]}
            >
              Tous
            </Chip>
            <Chip
              selected={selectedFilter === 'nearby'}
              onPress={() => handleFilterChange('nearby')}
              style={[
                styles.filterChip,
                selectedFilter === 'nearby' && {
                  backgroundColor: colors.primary,
                },
              ]}
              textStyle={[
                styles.filterChipText,
                {
                  color:
                    selectedFilter === 'nearby'
                      ? colors.onPrimary
                      : colors.onSurface,
                },
              ]}
            >
              À proximité
            </Chip>
            <Chip
              selected={selectedFilter === 'top'}
              onPress={() => handleFilterChange('top')}
              style={[
                styles.filterChip,
                selectedFilter === 'top' && { backgroundColor: colors.primary },
              ]}
              textStyle={[
                styles.filterChipText,
                {
                  color:
                    selectedFilter === 'top'
                      ? colors.onPrimary
                      : colors.onSurface,
                },
              ]}
            >
              Les mieux notés
            </Chip>
          </ScrollView>
        </View>

        {/* Product Carousel - Remplace la carte */}
        {selectedFilter === 'all' && allProducts.length > 0 && (
          <View style={styles.productsSection}>
            <ProductCarousel
              title='Produits recommandés'
              products={allProducts}
            />
          </View>
        )}

        {/* Section header dynamique */}
        <View style={styles.sectionHeader}>
          <View>
            <Text
              style={[
                styles.sectionTitle,
                TYPOGRAPHY.h3,
                { color: colors.onSurface },
              ]}
            >
              {selectedFilter === 'nearby' && 'Près de vous'}
              {selectedFilter === 'top' && 'Les meilleurs'}
              {selectedFilter === 'all' && 'Découvrir les meilleurs coiffeurs'}
            </Text>
            <Text
              style={[
                styles.sectionSubtitle,
                TYPOGRAPHY.bodySmall,
                { color: colors.onSurfaceVariant },
              ]}
            >
              {filteredBarbers.length}{' '}
              {filteredBarbers.length > 1 ? 'résultats' : 'résultat'}
            </Text>
          </View>
        </View>

        {/* Liste des coiffeurs */}
        {filteredBarbers.length === 0 ? (
          <Animated.View style={[styles.emptyState, { opacity }]}>
            <Text style={[styles.emptyIcon]}>🔍</Text>
            <Text
              style={[
                styles.emptyText,
                TYPOGRAPHY.h3,
                { color: colors.onSurface },
              ]}
            >
              Aucun résultat
            </Text>
            <Text
              style={[
                styles.emptySubText,
                TYPOGRAPHY.body,
                { color: colors.onSurfaceVariant },
              ]}
            >
              Essayez de modifier vos filtres ou votre recherche
            </Text>
          </Animated.View>
        ) : (
          filteredBarbers.map((barber, index) => (
            <BarberCard
              key={barber.uid}
              barber={barber}
              index={index}
              onPress={() => handleBarberPress(barber.uid)}
            />
          ))
        )}

        {/* Spacer bottom */}
        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroHeader: {
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg,
    borderBottomLeftRadius: RADIUS.xxl,
    borderBottomRightRadius: RADIUS.xxl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
    marginTop: 38,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    marginBottom: 4,
  },
  appName: {
    fontWeight: '800',
  },
  themeButton: {
    position: 'relative',
  },
  themeIconContainer: {
    borderRadius: RADIUS.round,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  searchbar: {
    marginBottom: SPACING.md,
    borderRadius: RADIUS.lg,
  },
  scrollContent: {
    paddingTop: SPACING.md,
  },
  filtersContainer: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  filterChip: {
    marginRight: SPACING.sm,
    borderRadius: RADIUS.round,
  },
  filterChipText: {
    fontWeight: '600',
    fontSize: 13,
  },
  productsSection: {
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyText: {
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptySubText: {
    textAlign: 'center',
  },
});
