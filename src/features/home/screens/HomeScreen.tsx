import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import AppBackground from '../../../components/AppBackground';
import StateMessage from '../../../components/StateMessage';
import type { TabScreenProps } from '../../../navigation/types';
import { colors, fontSize, spacing, touchTarget } from '../../../theme';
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

export default function HomeScreen({ navigation }: TabScreenProps<'Home'>) {
  const insets = useSafeAreaInsets();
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
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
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
        data={latest}
        keyExtractor={(article) => String(article.id)}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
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
        contentContainerStyle={{ paddingTop: insets.top + 36, paddingBottom: insets.bottom + 110 }}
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
    marginTop: spacing.md,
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
