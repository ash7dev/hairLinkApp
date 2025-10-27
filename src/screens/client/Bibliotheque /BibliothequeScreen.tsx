// src/screens/client/BibliothequeScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Modal,
  Animated,
  StatusBar,
} from 'react-native';
import { Text, IconButton, Chip, Avatar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { mockBarbers, MockBarber } from '../../../data/mockBarbers';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { SPACING, TYPOGRAPHY, RADIUS, SHADOWS } from '../../../styles/theme';
import { LinearGradient } from 'expo-linear-gradient';

type BibliothequeNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BarberProfile'
>;

const { width, height } = Dimensions.get('window');
const COLUMN_WIDTH = (width - SPACING.lg * 3) / 2;

// Photos avec infos du coiffeur
interface PhotoItem {
  image: string | any; // Image directement (require ou URL string)
  height: number;
  category: string;
  barber: MockBarber;
}

export const BibliothequeScreen: React.FC = () => {
  const navigation = useNavigation<BibliothequeNavigationProp>();
  const { colors, toggleTheme } = useAppTheme();

  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [leftColumn, setLeftColumn] = useState<PhotoItem[]>([]);
  const [rightColumn, setRightColumn] = useState<PhotoItem[]>([]);

  useEffect(() => {
    // Récupérer toutes les photos de tous les coiffeurs
    const allPhotos: PhotoItem[] = [];

    mockBarbers.forEach((barber) => {
      if (barber.bibliotheque) {
        barber.bibliotheque.forEach((photo) => {
          // Hauteur aléatoire pour effet Pinterest
          const randomHeight =
            Math.floor(Math.random() * (320 - 180 + 1)) + 180;

          // Catégorie aléatoire parmi les services du coiffeur
          const randomCategory =
            barber.services[
              Math.floor(Math.random() * barber.services.length)
            ].toLowerCase();

          allPhotos.push({
            image: photo, // Image directement (require ou URL string)
            height: randomHeight,
            category: randomCategory,
            barber: barber,
          });
        });
      }
    });

    // Mélanger aléatoirement
    const shuffled = allPhotos.sort(() => Math.random() - 0.5);
    setPhotos(shuffled);
    distributePhotos(shuffled);
  }, []);

  useEffect(() => {
    distributePhotos(photos);
  }, [photos]);

  // Distribuer les photos dans 2 colonnes (algorithme masonry)
  const distributePhotos = (items: PhotoItem[]) => {
    const left: PhotoItem[] = [];
    const right: PhotoItem[] = [];
    let leftHeight = 0;
    let rightHeight = 0;

    items.forEach((photo) => {
      if (leftHeight <= rightHeight) {
        left.push(photo);
        leftHeight += photo.height;
      } else {
        right.push(photo);
        rightHeight += photo.height;
      }
    });

    setLeftColumn(left);
    setRightColumn(right);
  };

  const openPhotoModal = (photo: PhotoItem) => {
    setSelectedPhoto(photo);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closePhotoModal = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setSelectedPhoto(null);
    });
  };

  const navigateToBarber = (barberId: string) => {
    closePhotoModal();
    setTimeout(() => {
      navigation.navigate('BarberProfile', { barberId });
    }, 300);
  };

  const handleThemeToggle = () => {
    toggleTheme();
  };

  const renderPhotoCard = (
    photo: PhotoItem,
    index: number,
    side: 'left' | 'right'
  ) => (
    <TouchableOpacity
      key={`${side}-${index}`}
      activeOpacity={0.9}
      onPress={() => openPhotoModal(photo)}
    >
      <View
        style={[
          styles.photoCard,
          { backgroundColor: colors.surfaceVariant },
          SHADOWS.small,
        ]}
      >
        <Image
          source={
            typeof photo.image === 'string' ? { uri: photo.image } : photo.image
          }
          style={[
            styles.photo,
            {
              height: photo.height,
              width: COLUMN_WIDTH,
            },
          ]}
          resizeMode='cover'
        />

        {/* Info coiffeur en bas */}
        <View style={styles.barberInfo}>
          <Avatar.Image
            size={24}
            source={
              typeof photo.barber.logo === 'string'
                ? { uri: photo.barber.logo }
                : photo.barber.logo
            }
          />
          <Text
            style={[styles.barberName, { color: '#fff' }]}
            numberOfLines={1}
          >
            {photo.barber.name}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle='light-content' />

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
                styles.appName,
                TYPOGRAPHY.h2,
                { color: colors.onPrimary },
              ]}
            >
              Bibliothèque
            </Text>
            <Text
              style={[
                styles.greeting,
                TYPOGRAPHY.caption,
                { color: 'rgba(255,255,255,0.9)' },
              ]}
            >
              Découvrez les Nouveaux Tendances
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
      </LinearGradient>

      {/* Masonry Layout */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.masonryContainer}>
          {/* Colonne gauche */}
          <View style={styles.column}>
            {leftColumn.map((photo, index) =>
              renderPhotoCard(photo, index, 'left')
            )}
          </View>

          {/* Colonne droite */}
          <View style={styles.column}>
            {rightColumn.map((photo, index) =>
              renderPhotoCard(photo, index, 'right')
            )}
          </View>
        </View>

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>

      {/* Modal fullscreen photo */}
      <Modal
        visible={selectedPhoto !== null}
        transparent
        animationType='none'
        onRequestClose={closePhotoModal}
      >
        <Animated.View
          style={[
            styles.modalContainer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={closePhotoModal}
          >
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={closePhotoModal}
              >
                <IconButton icon='close' iconColor='#fff' size={28} />
              </TouchableOpacity>

              {selectedPhoto && (
                <>
                  <Image
                    source={
                      typeof selectedPhoto.image === 'string'
                        ? { uri: selectedPhoto.image }
                        : selectedPhoto.image
                    }
                    style={styles.fullscreenImage}
                    resizeMode='contain'
                  />

                  {/* Info coiffeur en modal */}
                  <TouchableOpacity
                    style={[
                      styles.modalBarberInfo,
                      { backgroundColor: colors.surface },
                    ]}
                    onPress={() => navigateToBarber(selectedPhoto.barber.uid)}
                    activeOpacity={0.8}
                  >
                    <Avatar.Image
                      size={40}
                      source={
                        typeof selectedPhoto.barber.logo === 'string'
                          ? { uri: selectedPhoto.barber.logo }
                          : selectedPhoto.barber.logo
                      }
                    />
                    <View style={styles.modalBarberText}>
                      <Text
                        style={[
                          styles.modalBarberName,
                          TYPOGRAPHY.h3,
                          { color: colors.onSurface },
                        ]}
                      >
                        {selectedPhoto.barber.name}
                      </Text>
                    </View>
                    <IconButton
                      icon='chevron-right'
                      iconColor={colors.primary}
                      size={24}
                    />
                  </TouchableOpacity>
                </>
              )}
            </View>
          </TouchableOpacity>
        </Animated.View>
      </Modal>

      {/* Compteur photos */}
      <View style={[styles.photoCounter, { backgroundColor: colors.primary }]}>
        <Text style={[styles.counterText, { color: colors.onPrimary }]}>
          {leftColumn.length + rightColumn.length} photos
        </Text>
      </View>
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
    marginTop: 5,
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
  scrollContent: {
    paddingTop: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  masonryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: COLUMN_WIDTH,
    gap: SPACING.md,
  },
  photoCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.xs,
    position: 'relative',
  },
  photo: {
    borderRadius: RADIUS.lg,
  },
  barberInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    gap: SPACING.xs,
  },
  barberName: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  photoCounter: {
    position: 'absolute',
    bottom: SPACING.lg,
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    ...SHADOWS.medium,
  },
  counterText: {
    fontWeight: '600',
    fontSize: 13,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: SPACING.md,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: RADIUS.round,
  },
  fullscreenImage: {
    width: width,
    height: height * 0.7,
  },
  modalBarberInfo: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: SPACING.lg,
    right: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    ...SHADOWS.large,
  },
  modalBarberText: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  modalBarberName: {
    fontWeight: '600',
  },
});
