import type { ReactNode } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import OrbitLogo from './OrbitLogo';
import { colors } from '../../../theme';

interface AuthLayoutProps {
  /** Where the content below the logo starts, as a fraction of screen height. */
  contentTop: number;
  /** Space under the logo, as a fraction of screen height. */
  logoGap: number;
  children: ReactNode;
}

/** Space background and logo shared by the login and registration screens. */
export default function AuthLayout({ contentTop, logoGap, children }: AuthLayoutProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.background}>
      {/* Oversized and shifted up so the comet and Earth sit where the design has them. */}
      <Image
        source={require('../../../../assets/images/orbit-login-bg.png')}
        style={[styles.backgroundImage, { top: -height * 0.06, height: height * 1.15 }]}
        resizeMode="cover"
        fadeDuration={0}
      />

      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top, paddingBottom: insets.bottom + 16 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              styles.logoContainer,
              {
                height: Math.max(height * contentTop - insets.top, 170),
                paddingBottom: height * logoGap,
              },
            ]}
          >
            <OrbitLogo style={{ width: Math.min(width * 0.66, 390) }} />
          </View>

          <View style={styles.content}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },

  backgroundImage: {
    position: 'absolute',
    left: 0,
    width: '100%',
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: '6.5%',
  },

  logoContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  content: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
});
