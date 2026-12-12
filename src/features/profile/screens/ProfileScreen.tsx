import { Alert, Image, ScrollView, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppSelector } from '../../../app/hooks';
import AppBackground from '../../../components/AppBackground';
import ProfileCard, { type ProfileStat } from '../components/ProfileCard';
import ProfileMenuItem from '../components/ProfileMenuItem';

// Sample numbers from the design. The demo API has no learning data yet.
const STATS: ProfileStat[] = [
  { icon: 'rocket-outline', iconColor: '#4A7DFF', value: 12, label: 'Courses' },
  { icon: 'layers-outline', iconColor: '#4A7DFF', value: 8, label: 'Certificates' },
  { icon: 'stats-chart', iconColor: '#4A7DFF', value: 320, label: 'Points' },
];

const MENU = [
  { icon: 'person-outline', title: 'Edit Profile', subtitle: 'Update your personal information' },
  { icon: 'lock-closed-outline', title: 'Change Password', subtitle: 'Keep your account secure' },
  { icon: 'moon-outline', title: 'Appearance', subtitle: 'Customize the app look and feel' },
  { icon: 'settings-outline', title: 'Settings', subtitle: 'Manage your app preferences' },
] as const;

function showComingSoon(title: string) {
  Alert.alert(title, 'This is not available yet.');
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <AppBackground>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 10, paddingBottom: insets.bottom + 110 },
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
          stats={STATS}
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
