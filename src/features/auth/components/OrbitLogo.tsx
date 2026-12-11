import { Image, StyleSheet } from 'react-native';

/** The ORBIT wordmark and tagline, scaled to 76% of the parent's width. */
export default function OrbitLogo() {
  return (
    <Image
      source={require('../../../../assets/images/orbit-logo.png')}
      style={styles.logo}
      resizeMode="contain"
      fadeDuration={0}
      accessibilityLabel="Orbit. Explore, discover, learn."
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    width: '76%',
    height: undefined,
    maxWidth: 420,
    aspectRatio: 1646 / 548,
  },
});
