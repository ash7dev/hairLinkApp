import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../providers/ThemeProvider';

interface SkipButtonProps {
  onPress: () => void;
}

export const SkipButton: React.FC<SkipButtonProps> = ({ onPress }) => {
  const { colors } = useAppTheme();

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Text style={[styles.text, { color: colors.onBackground }]}>Sauter</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
  },
});
