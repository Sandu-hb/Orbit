import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  showArrow?: boolean;
}

export default function GradientButton({
  title,
  onPress,
  isLoading = false,
  showArrow = false,
}: GradientButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => (pressed || isLoading) && styles.pressed}
    >
      <LinearGradient
        colors={['#19B5FF', '#0B4DFF', '#5B2BFF', '#C463FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Text style={styles.text}>{title}</Text>
            {showArrow && (
              <Ionicons name="arrow-forward" size={24} color="#FFFFFF" style={styles.arrow} />
            )}
          </>
        )}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: 'rgba(190, 160, 255, 0.45)',
  },

  text: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },

  arrow: {
    position: 'absolute',
    right: 22,
  },

  pressed: {
    opacity: 0.7,
  },
});
