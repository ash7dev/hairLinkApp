// src/components/client/profile/HeaderProfil.tsx
import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Text, Avatar, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../providers/ThemeProvider';
import { MockBarber } from '../../../data/mockBarbers';
import { UserProfile } from '../../../types/user';
import { SPACING, RADIUS, SHADOWS, TYPOGRAPHY } from '../../../styles/theme';

interface HeaderProfilProps {
  barber?: MockBarber;
  userProfile?: UserProfile;
}

export const HeaderProfil: React.FC<HeaderProfilProps> = ({
  barber,
  userProfile,
}) => {
  const { colors } = useAppTheme();

  // Determine which data to use
  const profile = userProfile || barber;
  const isUserProfile = !!userProfile;

  const handleCall = () => {
    const phoneNumber = isUserProfile ? userProfile?.telephone : barber?.telephone;

    if (!phoneNumber) {
      Alert.alert('Erreur', 'Numéro de téléphone non disponible');
      return;
    }

    const cleanPhoneNumber = phoneNumber.replace(/\s/g, '');
    Linking.openURL(`tel:${cleanPhoneNumber}`).catch(() => {
      Alert.alert('Erreur', "Impossible de passer l'appel");
    });
  };

  const handleWhatsApp = () => {
    const phoneNumber = isUserProfile ? userProfile?.telephone : barber?.telephone;

    if (!phoneNumber) {
      Alert.alert('Erreur', 'Numéro de téléphone non disponible');
      return;
    }

    const cleanPhoneNumber = phoneNumber.replace(/\s/g, '').replace(/^\+/, '');
    const profileName = isUserProfile ? userProfile?.name : barber?.name;
    const message = encodeURIComponent(
      `Bonjour ${profileName}, j'aimerais en savoir plus sur vos services.`
    );

    const url = `whatsapp://send?phone=${cleanPhoneNumber}&text=${message}`;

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

  if (!profile) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <LinearGradient
        colors={[colors.primary, colors.primaryContainer]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}
      >
        <View style={styles.content}>
          {/* Avatar avec overlay */}
          <View style={styles.avatarContainer}>
            <Avatar.Image
              size={100}
              source={isUserProfile ? userProfile?.logo : barber?.logo}
              style={styles.avatar}
            />
            {/* Badge de notation seulement pour les coiffeurs */}
            {!isUserProfile && barber?.avisMoyenne && (
              <View style={styles.ratingBadge}>
                <Text style={[styles.ratingText, { color: colors.onPrimary }]}>
                  ⭐ {barber.avisMoyenne.toFixed(1)}
                </Text>
              </View>
            )}
          </View>

          {/* Informations principales */}
          <View style={styles.infoContainer}>
            <Text
              style={[styles.name, TYPOGRAPHY.h1, { color: colors.onPrimary }]}
            >
              {isUserProfile ? userProfile?.name : barber?.name}
            </Text>

            {(isUserProfile ? userProfile?.telephone : barber?.telephone) && (
              <TouchableOpacity style={styles.contactRow} onPress={handleCall}>
                <IconButton
                  icon='phone'
                  size={20}
                  iconColor={colors.onPrimary}
                />
                <Text style={[styles.contactText, { color: colors.onPrimary }]}>
                  {isUserProfile ? userProfile?.telephone : barber?.telephone}
                </Text>
              </TouchableOpacity>
            )}

            {/* WhatsApp seulement si téléphone disponible */}
            {(isUserProfile ? userProfile?.telephone : barber?.telephone) && (
              <TouchableOpacity
                style={styles.contactRow}
                onPress={handleWhatsApp}
              >
                <IconButton icon='whatsapp' size={20} iconColor='#25D366' />
                <Text style={[styles.contactText, { color: colors.onPrimary }]}>
                  WhatsApp
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Bio */}
          <View style={styles.bioContainer}>
            <Text
              style={[styles.bio, TYPOGRAPHY.body, { color: colors.onSurface }]}
            >
              {isUserProfile ? userProfile?.description : barber?.description}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomLeftRadius: RADIUS.xxl,
    borderBottomRightRadius: RADIUS.xxl,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  gradientBackground: {
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  content: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SPACING.lg,
  },
  avatar: {
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  name: {
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  contactText: {
    fontSize: 16,
    fontWeight: '500',
  },
  bioContainer: {
    maxWidth: '80%',
  },
  bio: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
