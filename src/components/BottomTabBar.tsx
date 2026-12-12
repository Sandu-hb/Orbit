import { Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { MainTabParamList } from '../navigation/types';
import { colors, fontSize, iconSize } from '../theme';
import type { IconName } from '../types/icons';

const TAB_ICONS: Record<keyof MainTabParamList, IconName> = {
  Home: 'home',
  Favourites: 'heart',
  Profile: 'user',
};

/** Floating tab bar that sits above the content. */
export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { bottom: insets.bottom + 12 }]}>
      {state.routes.map((route, index) => {
        const selected = state.index === index;
        const name = route.name as keyof MainTabParamList;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!selected && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            style={styles.tab}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={name}
          >
            {selected && (
              <LinearGradient
                colors={['#06156A', '#2A0B9E', '#460BCA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.activeBackground}
              />
            )}
            <Feather name={TAB_ICONS[name]} size={iconSize.medium} color={colors.textPrimary} />
            <Text style={styles.label}>{name}</Text>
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
    backgroundColor: 'rgba(2, 11, 42, 0.75)',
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
    color: colors.textPrimary,
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
});
