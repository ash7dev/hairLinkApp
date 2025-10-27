// src/components/client/profile/ServicesSection.tsx
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Chip } from 'react-native-paper';
import { useAppTheme } from '../../providers/ThemeProvider';
import { MockBarber } from '../../../data/mockBarbers';
import { SPACING, RADIUS, TYPOGRAPHY } from '../../../styles/theme';

interface ServicesSectionProps {
  barber?: MockBarber;
  userProfile?: MockBarber;
  onServicePress?: (service: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  barber,
  userProfile,
  onServicePress,
}) => {
  const { colors } = useAppTheme();

  // Determine which data to use
  const profile = userProfile || barber;

  if (!profile?.services || profile.services.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text
        style={[
          styles.sectionTitle,
          TYPOGRAPHY.h3,
          { color: colors.onBackground },
        ]}
      >
        Services proposés
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {profile.services.map((service) => (
          <Chip
            key={service}
            mode='flat'
            style={[
              styles.serviceChip,
              {
                backgroundColor: colors.surfaceVariant,
              },
            ]}
            textStyle={[
              styles.serviceChipText,
              { color: colors.onSurfaceVariant },
            ]}
            onPress={() => onServicePress?.(service)}
          >
            {service.length > 15 ? service.substring(0, 15) + '...' : service}
          </Chip>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
  scrollContent: {
    gap: SPACING.sm,
    paddingRight: SPACING.lg,
  },
  serviceChip: {
    marginRight: SPACING.xs,
  },
  serviceChipText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
