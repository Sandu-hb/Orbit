import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { useIsFocused } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize, radius, shadows, spacing } from '../../../theme';
import type { Article } from '../../articles/articleTypes';

/** Space between the card and the screen edge. */
export const CAROUSEL_SIDE = 16;

/** Card width divided by its height, as in the design. */
const CARD_RATIO = 2.3;

/** Time each card stays on screen before the next one slides in (ms). */
const AUTO_SLIDE_DELAY = 4000;

interface FeaturedCarouselProps {
  articles: Article[];
  onOpen: (articleId: number) => void;
}

/** Large swipeable article cards with page dots underneath. */
export default function FeaturedCarousel({ articles, onOpen }: FeaturedCarouselProps) {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<Article>>(null);
  const [page, setPage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const isFocused = useIsFocused();
  const reduceMotion = useReduceMotion();

  const cardHeight = Math.round((width - CAROUSEL_SIDE * 2) / CARD_RATIO);
  const canAutoSlide = articles.length > 1 && !isDragging && isFocused && !reduceMotion;

  // Moves to the next card after a pause, and back to the first after the last.
  // The timer starts again whenever the page changes, so a manual swipe resets it.
  useEffect(() => {
    if (!canAutoSlide) return;

    const timer = setTimeout(() => {
      const next = (page + 1) % articles.length;
      listRef.current?.scrollToOffset({ offset: next * width, animated: true });
      setPage(next);
    }, AUTO_SLIDE_DELAY);

    return () => clearTimeout(timer);
  }, [canAutoSlide, page, articles.length, width]);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <View>
      <FlatList
        ref={listRef}
        data={articles}
        keyExtractor={(article) => String(article.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        // Auto-slide waits while the user is swiping.
        onScrollBeginDrag={() => setIsDragging(true)}
        onScrollEndDrag={() => setIsDragging(false)}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          // Each page is a full screen wide, so the glow around the card is not cut off.
          <View style={[styles.page, { width }]}>
            <Pressable
              onPress={() => onOpen(item.id)}
              accessibilityRole="button"
              accessibilityLabel={item.title}
              style={({ pressed }) => [styles.glow, { height: cardHeight }, pressed && styles.pressed]}
            >
              <View style={styles.card}>
                {!!item.image_url && (
                  <Image source={{ uri: item.image_url }} style={styles.image} resizeMode="cover" />
                )}

                {/* Darkens the left side and the bottom so the text stays readable. */}
                <LinearGradient
                  colors={colors.overlay.carouselSide}
                  locations={[0, 0.55, 1]}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.image}
                />
                <LinearGradient
                  colors={colors.overlay.carouselBottom}
                  start={{ x: 0.5, y: 0.35 }}
                  end={{ x: 0.5, y: 1 }}
                  style={styles.image}
                />

                <View style={styles.texts}>
                  <View style={styles.tag}>
                    <Text style={styles.tagText} numberOfLines={1}>
                      {item.news_site}
                    </Text>
                  </View>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.summary} numberOfLines={2}>
                    {item.summary}
                  </Text>
                </View>
              </View>
            </Pressable>
          </View>
        )}
      />

      <View style={styles.dots}>
        {articles.map((article, index) => (
          <View key={article.id} style={[styles.dot, index === page && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

/** True when the phone's "Reduce motion" setting is on. */
function useReduceMotion() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  return reduceMotion;
}

/** Empty card shown while the articles load. */
export function FeaturedCarouselPlaceholder() {
  const { width } = useWindowDimensions();
  const cardHeight = Math.round((width - CAROUSEL_SIDE * 2) / CARD_RATIO);

  return (
    <View style={styles.page}>
      <View style={[styles.glow, styles.card, styles.placeholder, { height: cardHeight }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: CAROUSEL_SIDE,
    paddingVertical: 14,
  },

  glow: {
    borderRadius: 34,
    boxShadow: shadows.card,
  },

  pressed: {
    opacity: 0.85,
  },

  card: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 34,
    // Each side has its own colour, so the border fades from blue to purple.
    borderWidth: 1.5,
    borderTopColor: colors.featured.borderTop,
    borderLeftColor: colors.featured.borderLeft,
    borderRightColor: colors.featured.borderRight,
    borderBottomColor: colors.featured.borderBottom,
    backgroundColor: colors.featured.background,
  },

  placeholder: {
    flex: 0,
    opacity: 0.7,
  },

  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  texts: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: spacing.lg,
    paddingRight: '18%',
    gap: spacing.xs,
  },

  tag: {
    alignSelf: 'flex-start',
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingVertical: 3,
    marginBottom: 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.tag.border,
    backgroundColor: colors.tag.background,
  },

  tagText: {
    color: colors.textPrimary,
    fontSize: fontSize.caption,
    fontWeight: '500',
  },

  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },

  summary: {
    color: colors.textSecondary,
    fontSize: 12.5,
  },

  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.featured.dotInactive,
  },

  dotActive: {
    width: 14,
    backgroundColor: colors.accentCyan,
  },
});
