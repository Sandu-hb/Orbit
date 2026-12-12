import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize } from '../../../theme';
import type { IconName } from '../../../types/icons';

export interface ProfileStat {
  icon: IconName;
  iconColor: string;
  value: number;
  label: string;
}

interface ProfileCardProps {
  name: string;
  email: string;
  stats: ProfileStat[];
}

export default function ProfileCard({ name, email, stats }: ProfileCardProps) {
  return (
    <LinearGradient
      colors={['#3FA2FF', '#2F5BFF', '#3A2BC8', '#9B4DFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.border}
    >
      <LinearGradient
        colors={['#06205E', '#020A26', '#030822', '#1E0A66']}
        locations={[0, 0.4, 0.65, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.topRow}>
          <View style={styles.avatarWrapper}>
            {/* The neon ring is part of the picture. */}
            <Image
              source={require('../../../../assets/images/profile-astronaut.png')}
              style={styles.avatar}
              accessibilityLabel={`${name} profile picture`}
            />

            <Pressable
              style={styles.editButton}
              onPress={() => Alert.alert('Edit photo', 'Changing your photo is not available yet.')}
              hitSlop={9}
              accessibilityRole="button"
              accessibilityLabel="Edit profile photo"
            >
              <Feather name="edit-2" size={14} color={colors.textPrimary} />
            </Pressable>
          </View>

          <View style={styles.info}>
            <Text style={styles.caption}>My Profile</Text>
            <LinearGradient
              colors={colors.accentGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.accent}
            />
            <Text style={styles.name} numberOfLines={2} adjustsFontSizeToFit>
              {name}
            </Text>

            <View style={styles.detailRow}>
              <Feather name="mail" size={15} color={colors.textPrimary} />
              <Text style={styles.detailText} numberOfLines={1}>
                {email}
              </Text>
            </View>

          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <View key={stat.label} style={[styles.stat, index > 0 && styles.statSeparator]}>
              <View style={styles.statValueRow}>
                <Feather name={stat.icon} size={20} color={stat.iconColor} />
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  border: {
    borderRadius: 40,
    padding: 1.5,
    boxShadow: '0px 0px 22px rgba(84, 92, 255, 0.6)',
  },

  card: {
    borderRadius: 39,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 14,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  avatarWrapper: {
    width: 104,
    height: 104,
  },

  avatar: {
    width: 104,
    height: 104,
    boxShadow: '0px 0px 14px rgba(91, 140, 255, 0.6)',
    borderRadius: 52,
  },

  editButton: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#3A7BFF',
    backgroundColor: '#0A1235',
    alignItems: 'center',
    justifyContent: 'center',
  },

  info: {
    flex: 1,
  },

  caption: {
    color: '#E6E9F5',
    fontSize: 15,
    fontWeight: '600',
  },

  accent: {
    width: 34,
    height: 3,
    borderRadius: 2,
    marginTop: 5,
    marginBottom: 8,
  },

  name: {
    color: colors.textPrimary,
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 6,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 3,
  },

  detailText: {
    flexShrink: 1,
    color: '#E6E9F5',
    fontSize: 13,
  },

  divider: {
    height: 1,
    marginTop: 14,
    backgroundColor: 'rgba(80, 100, 200, 0.3)',
  },

  statsRow: {
    flexDirection: 'row',
    paddingTop: 12,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  statSeparator: {
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(80, 100, 200, 0.3)',
  },

  statValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  statValue: {
    color: colors.textPrimary,
    fontSize: fontSize.title,
    fontWeight: '700',
  },

  statLabel: {
    color: '#E6E9F5',
    fontSize: 12,
  },
});
