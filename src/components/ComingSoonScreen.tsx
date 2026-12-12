import { StyleSheet, Text, View } from 'react-native';

import AppBackground from './AppBackground';

export default function ComingSoonScreen({ title }: { title: string }) {
  return (
    <AppBackground>
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>This screen is coming soon.</Text>
      </View>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  text: {
    color: '#A9B0E0',
    fontSize: 14,
    marginTop: 6,
  },
});
