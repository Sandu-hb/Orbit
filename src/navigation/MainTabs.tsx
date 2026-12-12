import { useCallback, useEffect, useState } from 'react';
import { BackHandler, View } from 'react-native';

import BottomTabBar, { type TabName } from '../components/BottomTabBar';
import ComingSoonScreen from '../components/ComingSoonScreen';
import ProfileScreen from '../features/profile/screens/ProfileScreen';

/** Screens shown after sign-in, with the floating tab bar. */
export default function MainTabs() {
  // Profile is the only finished screen, so it opens first for now.
  const [tab, setTab] = useState<TabName>('profile');
  const goHome = useCallback(() => setTab('home'), []);

  // The Android back button returns to Home before closing the app.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (tab === 'home') return false;
      goHome();
      return true;
    });

    return () => subscription.remove();
  }, [tab, goHome]);

  return (
    <View style={{ flex: 1 }}>
      {tab === 'profile' && <ProfileScreen />}
      {tab === 'home' && <ComingSoonScreen title="Home" />}
      {tab === 'explore' && <ComingSoonScreen title="Explore" />}
      {tab === 'learning' && <ComingSoonScreen title="My Learning" />}

      <BottomTabBar active={tab} onChange={setTab} />
    </View>
  );
}
