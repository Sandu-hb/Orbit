import { useEffect } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { colors, touchTarget } from '../../../theme';

interface FavouriteButtonProps {
  isFavourite: boolean;
  onPress: () => void;
  /** Width of the visible circle. hitSlop keeps the tap area at the full touch target. */
  size?: number;
  iconSize?: number;
  /** Extra look for the circle, such as a border. */
  circleStyle?: StyleProp<ViewStyle>;
  /** Extra look for the circle while the article is saved. */
  activeCircleStyle?: StyleProp<ViewStyle>;
}

/**
 * Heart button that animates with Reanimated.
 * Saving: the heart squeezes and springs back, the dark blue fill fades in and a cyan ring bursts out.
 * Removing: the heart gives a small squeeze and the fill fades out.
 * Reanimated skips the motion when the phone's "Reduce motion" setting is on.
 */
export default function FavouriteButton({
  isFavourite,
  onPress,
  size = 34,
  iconSize = 20,
  circleStyle,
  activeCircleStyle,
}: FavouriteButtonProps) {
  // 0 = not saved, 1 = saved. Drives the fill, so it also follows changes made on other screens.
  const fill = useSharedValue(isFavourite ? 1 : 0);
  const heartScale = useSharedValue(1);
  // 0 = burst starting, 1 = burst finished (invisible).
  const burst = useSharedValue(1);

  useEffect(() => {
    fill.set(withTiming(isFavourite ? 1 : 0, { duration: 220 }));
  }, [isFavourite, fill]);

  const handlePress = () => {
    if (isFavourite) {
      heartScale.set(withSequence(withTiming(0.8, { duration: 80 }), withSpring(1)));
    } else {
      heartScale.set(
        withSequence(
          withTiming(0.6, { duration: 90 }),
          withSpring(1, { damping: 5, stiffness: 260 })
        )
      );
      burst.set(withSequence(withTiming(0, { duration: 0 }), withTiming(1, { duration: 500 })));
    }
    onPress();
  };

  const fillStyle = useAnimatedStyle(() => ({ opacity: fill.get() }));

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.get() }],
  }));

  const burstStyle = useAnimatedStyle(() => ({
    opacity: interpolate(burst.get(), [0, 1], [0.8, 0]),
    transform: [{ scale: interpolate(burst.get(), [0, 1], [0.9, 1.9]) }],
  }));

  const circle = { width: size, height: size, borderRadius: size / 2 };

  return (
    <Pressable
      onPress={handlePress}
      hitSlop={Math.max(0, (touchTarget - size) / 2)}
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: isFavourite }}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={[styles.circle, circle, circleStyle, isFavourite && activeCircleStyle]}>
        <Animated.View style={[styles.layer, fillStyle]}>
          <LinearGradient
            colors={colors.activeGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          />
        </Animated.View>

        <Animated.View style={heartStyle}>
          <Feather name="heart" size={iconSize} color={colors.textPrimary} />
        </Animated.View>
      </View>

      {/* Drawn outside the circle so it can grow past its edge. */}
      <Animated.View style={[styles.burst, circle, burstStyle]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.85,
  },

  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  layer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },

  gradient: {
    flex: 1,
  },

  burst: {
    position: 'absolute',
    top: 0,
    left: 0,
    borderWidth: 2,
    borderColor: colors.accentCyan,
    pointerEvents: 'none',
  },
});
