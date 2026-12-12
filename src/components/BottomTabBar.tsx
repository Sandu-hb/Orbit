import { Pressable, StyleSheet, Text, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { IconName } from '../types/icons';

export type TabName = 'home' | 'explore' | 'learning' | 'profile';

const TABS: { name: TabName; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Home', icon: 'home-outline' },
  { name: 'explore', label: 'Explore', icon: 'compass-outline' },
  { name: 'learning', label: 'My Learning', icon: 'bookmark-outline' },
  { name: 'profile', label: 'Profile', icon: 'person-outline' },
];

interface BottomTabBarProps {
  active: TabName;
  onChange: (tab: TabName) => void;
}

/** Floating tab bar that sits above the content. */
export default function BottomTabBar({ active, onChange }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { bottom: insets.bottom + 12 }]}>
      {TABS.map((tab) => {
        const selected = tab.name === active;

        return (
          <Pressable
            key={tab.name}
            style={styles.tab}
            onPress={() => onChange(tab.name)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
          >
            {selected && (
              <LinearGradient
                colors={['#06156A', '#2A0B9E', '#460BCA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.activeBackground}
              />
            )}
            <Ionicons name={tab.icon} size={24} color="#FFFFFF" />
            <Text style={styles.label}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: '3.5%',
    right: '3.5%',
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#21419A',
    backgroundColor: 'rgba(2, 11, 42, 0.95)',
    boxShadow: '0px 0px 16px rgba(40, 80, 255, 0.35)',
  },

  tab: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },

  activeBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: '#5B63FF',
    boxShadow: '0px 0px 12px rgba(91, 99, 255, 0.55)',
  },

  label: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
});
