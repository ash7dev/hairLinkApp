// src/components/GoogleButton.tsx
import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';

interface GoogleButtonProps {
  onPress: () => void;
  loading: boolean;
  label: string;
  loadingLabel?: string;
}

export const GoogleButton: React.FC<GoogleButtonProps> = ({
  onPress,
  loading,
  label,
  loadingLabel = 'Chargement...',
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.outline,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 16,
      marginBottom: 15,
    },
    iconContainer: {
      backgroundColor: '#4285F4',
      borderRadius: 4,
      padding: 4,
      marginRight: 12,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    icon: {
      color: 'white',
      fontSize: 16,
    },
    text: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.onSurface,
    },
  });

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={loading}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="logo-google" size={16} style={styles.icon} />
      </View>
      <Text style={styles.text}>
        {loading ? loadingLabel : label}
      </Text>
    </TouchableOpacity>
  );
};