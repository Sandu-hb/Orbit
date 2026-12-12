import { useState } from 'react';
import {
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

import { LinearGradient } from 'expo-linear-gradient';

import { colors, fontSize, radius, spacing } from '../../../theme';
import type { Article } from '../../articles/articleTypes';

/** Space between the card and the screen edge. */
export const CAROUSEL_SIDE = 16;

/** Card width divided by its height, as in the design. */
const CARD_RATIO = 2.3;

interface FeaturedCarouselProps {
  articles: Article[];
  onOpen: (articleId: number) => void;
}

/** Large swipeable article cards with page dots underneath. */
export default function FeaturedCarousel({ articles, onOpen }: FeaturedCarouselProps) {
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);

  const cardHeight = Math.round((width - CAROUSEL_SIDE * 2) / CARD_RATIO);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <View>
      <FlatList
        data={articles}
        keyExtractor={(article) => String(article.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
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
                  colors={['rgba(3, 8, 40, 0.95)', 'rgba(3, 8, 40, 0.6)', 'rgba(3, 8, 40, 0.05)']}
                  locations={[0, 0.55, 1]}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.image}
                />
                <LinearGradient
                  colors={['transparent', 'rgba(3, 8, 40, 0.85)']}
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
    boxShadow: '0px 0px 22px rgba(84, 92, 255, 0.6)',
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
    borderTopColor: '#3FA2FF',
    borderLeftColor: '#2F7BFF',
    borderRightColor: '#9B4DFF',
    borderBottomColor: '#6A5BFF',
    backgroundColor: '#050B2E',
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
    borderColor: '#4F7BFF',
    backgroundColor: 'rgba(22, 40, 150, 0.75)',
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
    backgroundColor: '#2E347A',
  },

  dotActive: {
    width: 14,
    backgroundColor: colors.accentCyan,
  },
});
