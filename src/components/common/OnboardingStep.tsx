import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useAppTheme } from '../providers/ThemeProvider';

interface OnboardingStepProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  illustration?: string;
}

export const OnboardingStep: React.FC<OnboardingStepProps> = ({ 
  title, 
  description, 
  icon, 
  illustration 
}) => {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      {/* Illustration ou icône */}
      <View style={[styles.illustrationContainer, { backgroundColor: colors.surfaceVariant }]}>
        {illustration ? (
          <Image 
            source={{ uri: illustration }} 
            style={styles.illustration}
            resizeMode="contain"
          />
        ) : (
          <View style={[styles.iconContainer, { backgroundColor: colors.primary }]}>
            {icon}
          </View>
        )}
      </View>

      {/* Titre et description */}
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: colors.onSurface }]}>{title}</Text>
        <Text style={[styles.description, { color: colors.onSurfaceVariant }]}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  illustrationContainer: {
    width: 280,
    height: 280,
    borderRadius: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  illustration: {
    width: 200,
    height: 200,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    maxWidth: 320,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 26,
  },
});
