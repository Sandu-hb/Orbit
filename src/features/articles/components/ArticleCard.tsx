import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize, iconSize, radius, spacing, touchTarget } from '../../../theme';
import type { Article } from '../articleTypes';
import { formatShortDate, timeAgo } from '../formatDate';

interface ArticleCardProps {
  article: Article;
  isFavourite: boolean;
  onOpen: (articleId: number) => void;
  onToggleFavourite: (article: Article) => void;
}

/** Article row with a picture, source tag, title, time and a favourite button. */
function ArticleCard({ article, isFavourite, onOpen, onToggleFavourite }: ArticleCardProps) {
  return (
    <Pressable
      onPress={() => onOpen(article.id)}
      accessibilityRole="button"
      accessibilityLabel={article.title}
      accessibilityHint="Opens the article details"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.thumbnail}>
        {article.image_url ? (
          <Image source={{ uri: article.image_url }} style={styles.thumbnailImage} resizeMode="cover" />
        ) : (
          <Feather name="image" size={iconSize.large} color={colors.placeholder} />
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.tag}>
          <Text style={styles.tagText} numberOfLines={1}>
            {article.news_site}
          </Text>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.meta}>
            <Feather name="clock" size={13} color={colors.textSecondary} />
            <Text style={styles.metaText}>{timeAgo(article.published_at)}</Text>
          </View>
          <View style={styles.meta}>
            <Feather name="calendar" size={13} color={colors.textSecondary} />
            <Text style={styles.metaText}>{formatShortDate(article.published_at)}</Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => onToggleFavourite(article)}
        style={styles.heart}
        accessibilityRole="button"
        accessibilityState={{ selected: isFavourite }}
        accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      >
        {isFavourite ? (
          // Feather has no filled heart, so a saved article gets a dark blue circle behind it.
          <LinearGradient
            colors={colors.activeGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heartCircle}
          >
            <Feather name="heart" size={iconSize.medium - 2} color={colors.textPrimary} />
          </LinearGradient>
        ) : (
          <View style={styles.heartCircle}>
            <Feather name="heart" size={iconSize.medium - 2} color={colors.textPrimary} />
          </View>
        )}
      </Pressable>
    </Pressable>
  );
}

// Memo keeps long lists smooth: a card only re-renders when its own props change.
export default memo(ArticleCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 28,
    // Each side has its own colour, so the border fades from blue to purple.
    borderWidth: 1,
    borderLeftColor: colors.borderLeft,
    borderTopColor: colors.borderMiddle,
    borderBottomColor: colors.borderMiddle,
    borderRightColor: colors.borderRight,
    backgroundColor: colors.glassBackground,
  },

  pressed: {
    opacity: 0.8,
  },

  thumbnail: {
    width: 100,
    height: 76,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },

  thumbnailImage: {
    width: '100%',
    height: '100%',
  },

  info: {
    flex: 1,
    gap: spacing.xs,
    // Leaves room for the heart button in the top-right corner.
    paddingRight: touchTarget - spacing.md,
  },

  tag: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.tag.border,
    backgroundColor: colors.tag.background,
  },

  tagText: {
    color: colors.textPrimary,
    fontSize: 10.5,
    fontWeight: '500',
  },

  title: {
    color: colors.textPrimary,
    fontSize: fontSize.body,
    fontWeight: '700',
  },

  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.md,
    rowGap: 2,
  },

  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  metaText: {
    color: colors.textSecondary,
    fontSize: fontSize.caption,
  },

  heart: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: touchTarget,
    height: touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heartCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
