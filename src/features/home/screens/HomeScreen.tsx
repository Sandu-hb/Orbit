import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import AppBackground from '../../../components/AppBackground';
import { useTabBarSpace } from '../../../components/BottomTabBar';
import StateMessage from '../../../components/StateMessage';
import type { TabScreenProps } from '../../../navigation/types';
import { colors, fontSize, iconSize, radius, spacing, touchTarget } from '../../../theme';
import { useGetArticlesInfiniteQuery } from '../../articles/articlesApi';
import type { Article } from '../../articles/articleTypes';
import { uniqueById } from '../../articles/articleUtils';
import ArticleCard from '../../articles/components/ArticleCard';
import { greeting } from '../../articles/formatDate';
import { selectFavourites, toggleFavourite } from '../../favourites/favouritesSlice';
import FeaturedCarousel, {
  CAROUSEL_SIDE,
  FeaturedCarouselPlaceholder,
} from '../components/FeaturedCarousel';

/** The newest articles go in the carousel. The rest go in the list below it. */
const FEATURED_COUNT = 4;

/** Cards shown under "Latest Discoveries" before the user starts scrolling. */
const PREVIEW_COUNT = 2;

/** How far down (in points) counts as having scrolled away from the top. */
const SCROLLED_DOWN_OFFSET = 50;

export default function HomeScreen({ navigation }: TabScreenProps<'Home'>) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useTabBarSpace();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favourites = useAppSelector(selectFavourites);

  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetArticlesInfiniteQuery();

  const [isRefreshing, setIsRefreshing] = useState(false);

  // All loaded pages as one list, with repeated articles removed.
  const articles = useMemo(
    () => uniqueById(data?.pages.flatMap((page) => page.results) ?? []),
    [data]
  );
  const featured = articles.slice(0, FEATURED_COUNT);
  const latest = useMemo(() => articles.slice(FEATURED_COUNT), [articles]);

  // Only the first few cards show until the user scrolls, with a "Scroll" badge
  // below them instead of a card cut in half by the tab bar.
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleLatest = useMemo(
    () => (isExpanded ? latest : latest.slice(0, PREVIEW_COUNT)),
    [isExpanded, latest]
  );
  const showScrollBadge = !isExpanded && latest.length > PREVIEW_COUNT;
  const expand = () => setIsExpanded(true);

  // Back at the top, fold the list again so the badge shows. It only folds after
  // the user has scrolled down a little, not on the first move of a new scroll.
  const hasScrolledDown = useRef(false);
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;

    // Scrolling down shows the rest of the list. Pulling down to refresh does not.
    if (!isExpanded) {
      if (offsetY > 0) expand();
      return;
    }

    if (offsetY > SCROLLED_DOWN_OFFSET) {
      hasScrolledDown.current = true;
    } else if (offsetY <= 0 && hasScrolledDown.current) {
      hasScrolledDown.current = false;
      setIsExpanded(false);
    }
  };

  const favouriteIds = useMemo(() => new Set(favourites.map((item) => item.id)), [favourites]);

  const openArticle = useCallback(
    (articleId: number) => navigation.navigate('Details', { articleId }),
    [navigation]
  );

  const handleToggleFavourite = useCallback(
    (article: Article) => dispatch(toggleFavourite(article)),
    [dispatch]
  );

  // Pull to refresh starts again from the first page.
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refetch({ refetchCachedPages: false });
    } finally {
      setIsRefreshing(false);
    }
  };

  // Called when the user scrolls near the end of the list.
  const loadMore = () => {
    // While only the preview shows, the next page is not needed yet.
    if (isExpanded && hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage();
    }
  };

  const renderItem = useCallback(
    ({ item }: { item: Article }) => (
      <View style={styles.section}>
        <ArticleCard
          article={item}
          isFavourite={favouriteIds.has(item.id)}
          onOpen={openArticle}
          onToggleFavourite={handleToggleFavourite}
        />
      </View>
    ),
    [favouriteIds, openArticle, handleToggleFavourite]
  );

  const header = (
    <View>
      <View style={styles.section}>
        <View style={styles.topRow}>
          <View style={styles.greetingText}>
            <Text style={styles.greeting}>{greeting()}</Text>
            <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit>
              {user?.firstName || 'Explorer'}
            </Text>
          </View>

          <Pressable
            onPress={() => navigation.navigate('Profile')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
          >
            <Image
              source={require('../../../../assets/images/profile-astronaut.png')}
              style={styles.avatar}
            />
          </Pressable>
        </View>
        <Text style={styles.intro}>Explore the latest discoveries{'\n'}in space and science.</Text>
        <LinearGradient
          colors={colors.accentGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.accent}
        />
      </View>

      {isLoading && <FeaturedCarouselPlaceholder />}
      {featured.length > 0 && <FeaturedCarousel articles={featured} onOpen={openArticle} />}

      {(isLoading || latest.length > 0) && (
        <Text style={[styles.section, styles.sectionTitle]}>Latest Discoveries</Text>
      )}
    </View>
  );

  const renderEmpty = () => {
    if (isLoading) return <ActivityIndicator color={colors.textPrimary} style={styles.loading} />;

    if (isError) {
      return (
        <StateMessage
          icon="wifi-off"
          title="Could not load articles"
          message="Check your internet connection and try again."
          actionLabel="Try again"
          onAction={() => refetch()}
        />
      );
    }

    // The carousel already shows the first few, so only say "empty" when there are none at all.
    if (articles.length === 0) {
      return (
        <StateMessage
          icon="inbox"
          title="No articles yet"
          message="Pull down to check for new discoveries."
        />
      );
    }

    return null;
  };

  const renderFooter = () => {
    if (showScrollBadge) {
      return (
        <Pressable
          onPress={expand}
          style={styles.badgeArea}
          accessibilityRole="button"
          accessibilityLabel="Show more articles"
        >
          <View style={styles.badge}>
            <Feather name="chevrons-down" size={iconSize.small} color={colors.accentCyan} />
            <Text style={styles.badgeText}>Scroll</Text>
          </View>
        </Pressable>
      );
    }

    if (isFetchingNextPage) {
      return (
        <View style={styles.footer} accessibilityLiveRegion="polite">
          <ActivityIndicator color={colors.textPrimary} />
          <Text style={styles.footerText}>Loading more articles…</Text>
        </View>
      );
    }

    if (isFetchNextPageError) {
      return (
        <Pressable onPress={() => fetchNextPage()} style={styles.footer} accessibilityRole="button">
          <Text style={styles.footerText}>Could not load more.</Text>
          <Text style={styles.retry}>Tap to retry</Text>
        </Pressable>
      );
    }

    if (!hasNextPage && latest.length > 0) {
      return <Text style={[styles.footer, styles.footerText]}>You&apos;re all caught up</Text>;
    }

    return null;
  };

  return (
    <AppBackground>
      <FlatList
        data={visibleLatest}
        keyExtractor={(article) => String(article.id)}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.textPrimary}
            colors={[colors.primaryBlue]}
            progressBackgroundColor={colors.inputBackground}
            progressViewOffset={insets.top}
          />
        }
        // The list ends above the floating tab bar, so cards never scroll behind it.
        style={{ marginBottom: tabBarSpace }}
        contentContainerStyle={{ paddingTop: insets.top + spacing.md, paddingBottom: spacing.lg }}
        ItemSeparatorComponent={Separator}
        showsVerticalScrollIndicator={false}
      />
    </AppBackground>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: CAROUSEL_SIDE,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  greetingText: {
    flex: 1,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    boxShadow: '0px 0px 14px rgba(91, 140, 255, 0.6)',
  },

  greeting: {
    color: colors.textPrimary,
    fontSize: 22,
    marginLeft: spacing.xs,
  },

  name: {
    color: colors.textPrimary,
    fontSize: fontSize.display,
    fontWeight: '700',
    marginLeft: spacing.xs,
    marginTop: 2,
  },

  intro: {
    color: colors.textSecondary,
    fontSize: fontSize.body,
    lineHeight: 21,
    marginLeft: spacing.xs,
    marginTop: spacing.xs,
  },

  accent: {
    width: 52,
    height: 4,
    borderRadius: 2,
    marginLeft: spacing.xs,
    marginTop: 14,
    marginBottom: 6,
  },

  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.title,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },

  separator: {
    height: 10,
  },

  loading: {
    marginTop: spacing.xl,
  },

  footer: {
    minHeight: touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.lg,
    textAlign: 'center',
  },

  // The tap area stays 48 tall, but the badge sits at its top, close to the last card.
  badgeArea: {
    minHeight: touchTarget,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: spacing.md,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderLeft,
    backgroundColor: colors.glassBackground,
  },

  badgeText: {
    color: colors.textPrimary,
    fontSize: fontSize.caption,
    fontWeight: '600',
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: fontSize.small,
  },

  retry: {
    color: colors.accentCyan,
    fontSize: fontSize.body,
    fontWeight: '600',
  },
});
