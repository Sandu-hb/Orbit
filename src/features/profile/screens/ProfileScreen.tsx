import { Alert, Image, ScrollView, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import AppBackground from '../../../components/AppBackground';
import { useTabBarSpace } from '../../../components/BottomTabBar';
import { secureStorage } from '../../../services/secureStorage';
import { colors } from '../../../theme';
import { clearCredentials } from '../../auth/authSlice';
import { selectFavourites } from '../../favourites/favouritesSlice';
import ProfileCard, { type ProfileStat } from '../components/ProfileCard';
import ProfileMenuItem from '../components/ProfileMenuItem';

const STAT_COLOR = colors.profile.statIcon;

const MENU = [
  { icon: 'user', title: 'Edit Profile', subtitle: 'Update your personal information' },
  { icon: 'lock', title: 'Change Password', subtitle: 'Keep your account secure' },
  { icon: 'moon', title: 'Appearance', subtitle: 'Customize the app look and feel' },
  { icon: 'settings', title: 'Settings', subtitle: 'Manage your app preferences' },
] as const;

function showComingSoon(title: string) {
  Alert.alert(title, 'This is not available yet.');
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useTabBarSpace();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favourites = useAppSelector(selectFavourites);

  // Real numbers from the saved favourites.
  const stats: ProfileStat[] = [
    { icon: 'heart', iconColor: STAT_COLOR, value: favourites.length, label: 'Favourites' },
    {
      icon: 'globe',
      iconColor: STAT_COLOR,
      value: new Set(favourites.map((article) => article.news_site)).size,
      label: 'News sources',
    },
  ];

  const confirmLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await secureStorage.deleteToken();
          } catch (error) {
            // SecureStore is unavailable on web. Logging out should still work.
            console.warn('Could not delete the saved token', error);
          }
          dispatch(clearCredentials());
        },
      },
    ]);
  };

  return (
    <AppBackground>
      <ScrollView
        // The page ends above the floating tab bar, so nothing scrolls behind it.
        style={{ marginBottom: tabBarSpace }}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 10, paddingBottom: 16 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          {/* Only the top of the logo file is shown, without its tagline. */}
          <View style={styles.logoClip}>
            <Image
              source={require('../../../../assets/images/orbit-logo.png')}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Orbit"
            />
          </View>
        </View>

        <ProfileCard
          name={user ? `${user.firstName} ${user.lastName}`.trim() : 'Guest'}
          email={user?.email ?? ''}
          stats={stats}
        />

        <View style={styles.menu}>
          {MENU.map((item) => (
            <ProfileMenuItem
              key={item.title}
              icon={item.icon}
              title={item.title}
              subtitle={item.subtitle}
              onPress={() => showComingSoon(item.title)}
            />
          ))}

          <ProfileMenuItem icon="log-out" title="Logout" onPress={confirmLogout} danger />
        </View>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: '3.7%',
    gap: 14,
  },

  header: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },

  logoClip: {
    width: 140,
    height: 38,
    overflow: 'hidden',
  },

  logo: {
    width: 140,
    height: 47,
  },

  menu: {
    gap: 8,
  },
});
