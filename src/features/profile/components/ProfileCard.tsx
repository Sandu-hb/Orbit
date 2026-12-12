import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize, shadows } from '../../../theme';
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
      colors={colors.profile.borderGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.border}
    >
      <LinearGradient
        colors={colors.profile.fillGradient}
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
    boxShadow: shadows.card,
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
    boxShadow: shadows.avatar,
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
    borderColor: colors.profile.editButtonBorder,
    backgroundColor: colors.profile.editButtonBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },

  info: {
    flex: 1,
  },

  caption: {
    color: colors.textSoft,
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
    color: colors.textSoft,
    fontSize: 13,
  },

  divider: {
    height: 1,
    marginTop: 14,
    backgroundColor: colors.divider,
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
    borderLeftColor: colors.divider,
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
    color: colors.textSoft,
    fontSize: 12,
  },
});
