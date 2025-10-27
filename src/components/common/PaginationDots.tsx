import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';

interface PaginationDotsProps {
  currentIndex: number;
  totalDots: number;
}

export const PaginationDots: React.FC<PaginationDotsProps> = ({ currentIndex, totalDots }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: totalDots }, (_, index) => (
        <DotItem
          key={index}
          isActive={index === currentIndex}
          activeColor={colors.primary}
          inactiveColor={colors.outline}
        />
      ))}
    </View>
  );
};

interface DotItemProps {
  isActive: boolean;
  activeColor: string;
  inactiveColor: string;
}

const DotItem: React.FC<DotItemProps> = ({ isActive, activeColor, inactiveColor }) => {
  const widthAnim = useRef(new Animated.Value(isActive ? 24 : 8)).current;
  const colorAnim = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(widthAnim, {
        toValue: isActive ? 24 : 8,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(colorAnim, {
        toValue: isActive ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isActive, widthAnim, colorAnim]);

  const backgroundColor = colorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [inactiveColor, activeColor],
  });

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          width: widthAnim,
          backgroundColor,
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});