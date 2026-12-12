import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import AppBackground from '../../../components/AppBackground';
import GradientButton from '../../../components/GradientButton';
import StateMessage, { LoadingState } from '../../../components/StateMessage';
import type { DetailsScreenProps } from '../../../navigation/types';
import { colors, fontSize, iconSize, radius, spacing, touchTarget } from '../../../theme';
import { selectIsFavourite, toggleFavourite } from '../../favourites/favouritesSlice';
import { useGetArticleByIdQuery } from '../articlesApi';
import { formatShortDate, timeAgo } from '../formatDate';

const HERO_HEIGHT = 300;
const SMALL_BUTTON = 30;

export default function ArticleDetailsScreen({ route }: DetailsScreenProps) {
  // Only the id arrives through navigation. The article itself is loaded here.
  const { articleId } = route.params;

  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, articleId));
  const { data: article, isLoading, isError, refetch } = useGetArticleByIdQuery(articleId);

  const openFullArticle = async () => {
    if (!article) return;
    try {
      await Linking.openURL(article.url);
    } catch {
      Alert.alert('Could not open article', 'Please try again later.');
    }
  };

  // There is no back button: the phone's back button or a swipe from the left edge returns.
  if (isLoading) {
    return (
      <AppBackground>
        <View style={styles.center}>
          <LoadingState message="Loading article…" />
        </View>
      </AppBackground>
    );
  }

  if (isError || !article) {
    return (
      <AppBackground>
        <View style={styles.center}>
          <StateMessage
            icon="alert-circle"
            title="Could not load this article"
            message="Check your internet connection and try again."
            actionLabel="Try again"
            onAction={() => refetch()}
          />
        </View>
      </AppBackground>
    );
  }

  return (
    // The space picture starts under the article photo, so its galaxy shows below it.
    <AppBackground imageTop={HERO_HEIGHT}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          {article.image_url ? (
            <Image source={{ uri: article.image_url }} style={styles.heroImage} resizeMode="cover" />
          ) : (
            <View style={[styles.heroImage, styles.heroFallback]}>
              <Feather name="image" size={48} color={colors.placeholder} />
            </View>
          )}
          {/* Fades the picture into the background behind the text. */}
          <LinearGradient
            colors={[colors.overlay.heroTop, 'transparent', colors.background]}
            locations={[0, 0.4, 1]}
            style={styles.heroImage}
          />
        </View>

        <View style={styles.content}>
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText} numberOfLines={1}>
                {article.news_site}
              </Text>
            </View>
            <RoundButton
              icon="heart"
              label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
              active={isFavourite}
              small
              onPress={() => dispatch(toggleFavourite(article))}
            />
          </View>

          <Text style={styles.title} accessibilityRole="header">
            {article.title}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.meta}>
              <Feather name="calendar" size={iconSize.small} color={colors.textSecondary} />
              <Text style={styles.metaText}>{formatShortDate(article.published_at)}</Text>
            </View>
            <View style={styles.meta}>
              <Feather name="clock" size={iconSize.small} color={colors.textSecondary} />
              <Text style={styles.metaText}>{timeAgo(article.published_at)}</Text>
            </View>
          </View>

          <LinearGradient
            colors={colors.accentGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.accent}
          />

          <Text style={styles.summary}>{article.summary}</Text>

          <View style={styles.actions}>
            <GradientButton title="Read full article" onPress={openFullArticle} icon="external-link" />
          </View>
        </View>
      </ScrollView>
    </AppBackground>
  );
}

interface RoundButtonProps {
  icon: 'heart';
  label: string;
  onPress: () => void;
  active?: boolean;
  /** A smaller circle. hitSlop keeps the tap area at the full touch target. */
  small?: boolean;
}

function RoundButton({ icon, label, onPress, active = false, small = false }: RoundButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={small ? (touchTarget - SMALL_BUTTON) / 2 : undefined}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.roundButton,
        small && styles.roundButtonSmall,
        active && styles.roundButtonActive,
        pressed && styles.pressed,
      ]}
    >
      {active && (
        <LinearGradient
          colors={colors.activeGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.roundButtonFill}
        />
      )}
      <Feather name={icon} size={small ? 14 : iconSize.medium} color={colors.textPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
  },

  roundButton: {
    width: touchTarget,
    height: touchTarget,
    borderRadius: touchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.roundButton.border,
    backgroundColor: colors.roundButton.background,
  },

  roundButtonSmall: {
    width: SMALL_BUTTON,
    height: SMALL_BUTTON,
    borderRadius: SMALL_BUTTON / 2,
  },

  roundButtonActive: {
    overflow: 'hidden',
    borderColor: colors.activeBorder,
  },

  roundButtonFill: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },

  pressed: {
    opacity: 0.7,
  },

  hero: {
    height: HERO_HEIGHT,
  },

  heroImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  heroFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },

  content: {
    marginTop: -spacing.xxl,
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },

  tag: {
    flexShrink: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.tag.border,
    backgroundColor: colors.tag.background,
  },

  tagText: {
    color: colors.textPrimary,
    fontSize: fontSize.caption,
    fontWeight: '600',
  },

  // The source badge on the left, the heart on the right, centred on one line.
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },

  title: {
    color: colors.textPrimary,
    fontSize: fontSize.heading,
    fontWeight: '700',
    lineHeight: 31,
  },

  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },

  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  metaText: {
    color: colors.textSecondary,
    fontSize: fontSize.small,
  },

  accent: {
    width: 52,
    height: 4,
    borderRadius: 2,
  },

  summary: {
    color: colors.textPrimary,
    fontSize: fontSize.body + 1,
    lineHeight: 25,
  },

  actions: {
    marginTop: spacing.lg,
  },
});
