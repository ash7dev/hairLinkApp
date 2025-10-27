// src/utils/animations.ts
import { useRef, useEffect } from 'react';
import { Animated, Easing } from 'react-native';

/**
 * Hook pour une animation de fade-in
 */
export const useFadeIn = (duration: number = 300, delay: number = 0) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, []);

  return opacity;
};

/**
 * Hook pour une animation de slide-up
 */
export const useSlideUp = (duration: number = 400, delay: number = 0) => {
  const translateY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  return translateY;
};

/**
 * Hook pour une animation de scale
 */
export const useScale = (
  fromScale: number = 0.9,
  toScale: number = 1,
  duration: number = 300,
  delay: number = 0
) => {
  const scale = useRef(new Animated.Value(fromScale)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: toScale,
      friction: 8,
      tension: 40,
      delay,
      useNativeDriver: true,
    }).start();
  }, []);

  return scale;
};

/**
 * Hook pour une animation de pulse (pour status indicators)
 */
export const usePulse = (duration: number = 1000) => {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.1,
        duration: duration / 2,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: duration / 2,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]);

    Animated.loop(pulse).start();
  }, []);

  return scale;
};

/**
 * Hook pour un shimmer effect (loading)
 */
export const useShimmer = (duration: number = 1500) => {
  const translateX = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    const shimmer = Animated.timing(translateX, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    });

    Animated.loop(shimmer).start();
  }, []);

  return translateX;
};

/**
 * Hook pour animation combinée (fade + slide)
 */
export const useFadeSlide = (duration: number = 400, delay: number = 0) => {
  const opacity = useFadeIn(duration, delay);
  const translateY = useSlideUp(duration, delay);

  return { opacity, translateY };
};

/**
 * Hook pour animation de rotation continue
 */
export const useRotate = (duration: number = 2000) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rotate = Animated.timing(rotation, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    });

    Animated.loop(rotate).start();
  }, []);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return spin;
};

/**
 * Animation de pression (pour boutons)
 */
export const createPressAnimation = (scale: Animated.Value) => {
  return {
    onPressIn: () => {
      Animated.spring(scale, {
        toValue: 0.95,
        useNativeDriver: true,
      }).start();
    },
    onPressOut: () => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }).start();
    },
  };
};

/**
 * Animation stagger pour listes
 */
export const createStaggerAnimation = (
  itemCount: number,
  duration: number = 300,
  staggerDelay: number = 100
) => {
  return Array.from({ length: itemCount }, (_, index) => ({
    delay: index * staggerDelay,
    duration,
  }));
};
