import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Animated,
  Easing,
  StyleSheet,
} from 'react-native';

import { colors } from '../../../theme';

export default function SplashLoader() {
  // useState keeps the same Animated.Value for the whole life of the component.
  const [rotation] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => animation.stop();
  }, [rotation]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.loader,
          { transform: [{ rotate }] },
        ]}
      />

      <Text style={styles.loadingText}>
        Loading your cosmic journey...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  loader: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 4,
    borderTopColor: colors.splash.ringTop,
    borderLeftColor: colors.splash.ringLeft,
    borderRightColor: colors.splash.ringRight,
    borderBottomColor: colors.splash.ringBottom,
    marginBottom: 14,
  },

  loadingText: {
    color: colors.splash.text,
    fontSize: 14,
    letterSpacing: 0.2,
  },
});
