import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import AppBackground from '../../../components/AppBackground';
import BadgeButton from '../../../components/BadgeButton';
import { useTabBarSpace } from '../../../components/BottomTabBar';
import StateMessage from '../../../components/StateMessage';
import type { TabScreenProps } from '../../../navigation/types';
import { colors, fontSize, spacing } from '../../../theme';
import type { Article } from '../../articles/articleTypes';
import ArticleCard from '../../articles/components/ArticleCard';
import { removeFavourite, selectFavourites } from '../favouritesSlice';

/** Favourites shown before "Show more" is tapped. */
const PREVIEW_COUNT = 4;

export default function FavouritesScreen({ navigation }: TabScreenProps<'Favourites'>) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useTabBarSpace();
  const dispatch = useAppDispatch();
  const favourites = useAppSelector(selectFavourites);

  const openArticle = useCallback(
    (articleId: number) => navigation.navigate('Details', { articleId }),
    [navigation]
  );

  const handleRemove = useCallback(
    (article: Article) => dispatch(removeFavourite(article.id)),
    [dispatch]
  );

  const count = favourites.length;

  // Only the newest few show at first. "Show more" lists the rest.
  const [showAll, setShowAll] = useState(false);
  const visibleFavourites = useMemo(
    () => (showAll ? favourites : favourites.slice(0, PREVIEW_COUNT)),
    [showAll, favourites]
  );
  const hiddenCount = count - PREVIEW_COUNT;

  const renderFooter = () => {
    if (hiddenCount <= 0) return null;

    return (
      <BadgeButton
        label={showAll ? 'Show less' : 'Show more'}
        icon={showAll ? 'chevrons-up' : 'chevrons-down'}
        onPress={() => setShowAll((value) => !value)}
        accessibilityLabel={showAll ? 'Show fewer favourites' : `Show ${hiddenCount} more favourites`}
        expanded={showAll}
      />
    );
  };

  return (
    <AppBackground>
      <FlatList
        data={visibleFavourites}
        ListFooterComponent={renderFooter}
        keyExtractor={(article) => String(article.id)}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            isFavourite
            onOpen={openArticle}
            onToggleFavourite={handleRemove}
          />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              Favourites
            </Text>
            <Text style={styles.subtitle}>
              {count === 1 ? '1 saved article' : `${count} saved articles`}
            </Text>
            <LinearGradient
              colors={colors.accentGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.accent}
            />
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <StateMessage
              icon="heart"
              title="No favourites yet"
              message="Tap the heart on any article to save it here."
              actionLabel="Browse articles"
              onAction={() => navigation.navigate('Home')}
            />
          </View>
        }
        ItemSeparatorComponent={Separator}
        // The list ends above the floating tab bar, so cards never scroll behind it.
        style={{ marginBottom: tabBarSpace }}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.xl, paddingBottom: spacing.lg },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </AppBackground>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
  },

  header: {
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xs,
  },

  title: {
    color: colors.textPrimary,
    fontSize: fontSize.display,
    fontWeight: '700',
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: fontSize.body,
    marginTop: spacing.xs,
  },

  accent: {
    width: 52,
    height: 4,
    borderRadius: 2,
    marginTop: spacing.md,
  },

  separator: {
    height: 10,
  },

  // Same glass look and blue-to-purple border as the article cards.
  emptyBox: {
    marginTop: spacing.sm,
    borderRadius: 28,
    borderWidth: 1,
    borderLeftColor: colors.borderLeft,
    borderTopColor: colors.borderMiddle,
    borderBottomColor: colors.borderMiddle,
    borderRightColor: colors.borderRight,
    backgroundColor: colors.glassBackground,
  },
});
