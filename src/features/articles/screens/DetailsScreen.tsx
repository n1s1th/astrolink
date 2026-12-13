import React, {useCallback} from 'react';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import {
  FavouritesStackParamList,
  HomeStackParamList,
} from '../../../navigation/types';
import {AppButton} from '../../../shared/components/AppButton';
import {ErrorState} from '../../../shared/components/ErrorState';
import {LoadingState} from '../../../shared/components/LoadingState';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {radii, spacing, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {toggleFavouriteAndPersist} from '../../favourites/store/favouritesSlice';
import {useGetArticleByIdQuery} from '../api/spaceflightApi';
import {
  buildArticleDeepLink,
  formatPublishedDate,
  shareArticle,
} from '../utils/shareAndDeepLink';

type Props =
  | NativeStackScreenProps<HomeStackParamList, 'Details'>
  | NativeStackScreenProps<FavouritesStackParamList, 'Details'>;

export const DetailsScreen: React.FC<Props> = ({route}) => {
  const {colors} = useTheme();
  const dispatch = useAppDispatch();
  const itemId = Number(route.params.itemId);

  const {
    data: article,
    isLoading,
    isError,
    refetch,
  } = useGetArticleByIdQuery(itemId, {
    skip: !Number.isFinite(itemId) || itemId <= 0,
  });

  const isFavourite = useAppSelector(state =>
    state.favourites.items.some(item => item.id === itemId),
  );

  const handleToggleFavourite = useCallback(() => {
    if (!article) {
      return;
    }
    dispatch(toggleFavouriteAndPersist(article));
  }, [article, dispatch]);

  const handleShare = useCallback(async () => {
    if (!article) {
      return;
    }
    try {
      await shareArticle(article);
    } catch {
      Alert.alert('Share failed', 'Unable to open the share sheet right now.');
    }
  }, [article]);

  const handleOpenExternalUrl = useCallback(async () => {
    if (!article?.url) {
      return;
    }
    try {
      await Linking.openURL(article.url);
    } catch {
      Alert.alert('Cannot open link', 'Unable to open the source article URL.');
    }
  }, [article]);

  if (!Number.isFinite(itemId) || itemId <= 0) {
    return (
      <View style={[styles.container, {backgroundColor: colors.background}]}>
        <ErrorState
          title="Invalid article link"
          message="The deep link did not include a valid article ID."
        />
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={[styles.container, {backgroundColor: colors.background}]}>
        <LoadingState message={`Loading mission article #${itemId}...`} />
      </View>
    );
  }

  if (isError || !article) {
    return (
      <View style={[styles.container, {backgroundColor: colors.background}]}>
        <ErrorState
          title="Article unavailable"
          message={`We couldn't load article #${itemId} from the Spaceflight News API.`}
          onRetry={refetch}
        />
      </View>
    );
  }

  const deepLink = buildArticleDeepLink(article.id);
  const authorsText =
    article.authors && article.authors.length > 0
      ? article.authors.map(author => author.name).join(', ')
      : null;

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: colors.background}]}
      contentContainerStyle={styles.scrollContent}>
      {article.image_url ? (
        <Image
          source={{uri: article.image_url}}
          style={[styles.heroImage, {backgroundColor: colors.surfaceElevated}]}
          resizeMode="cover"
        />
      ) : null}

      <View style={styles.body}>
        <View style={styles.metaRow}>
          <View style={[styles.badge, {backgroundColor: colors.primarySoft}]}>
            <Feather name="radio" size={13} color={colors.primary} />
            <Text
              style={[
                typography.label,
                styles.badgeText,
                {color: colors.primary},
              ]}>
              {article.news_site}
            </Text>
          </View>
          <View style={styles.dateRow}>
            <Feather name="calendar" size={14} color={colors.textMuted} />
            <Text
              style={[
                typography.caption,
                styles.dateText,
                {color: colors.textMuted},
              ]}>
              {formatPublishedDate(article.published_at)}
            </Text>
          </View>
        </View>

        <Text
          style={[
            typography.title,
            styles.title,
            {color: colors.textPrimary},
          ]}>
          {article.title}
        </Text>

        {authorsText ? (
          <View style={styles.authorRow}>
            <Feather name="edit-3" size={14} color={colors.textSecondary} />
            <Text
              style={[
                typography.caption,
                styles.authorText,
                {color: colors.textSecondary},
              ]}>
              By {authorsText}
            </Text>
          </View>
        ) : null}

        <View style={styles.primaryActions}>
          <AppButton
            label={isFavourite ? 'Saved' : 'Save Favourite'}
            iconName="heart"
            variant={isFavourite ? 'danger' : 'secondary'}
            onPress={handleToggleFavourite}
            style={styles.actionHalf}
          />
          <AppButton
            label="Share Link"
            iconName="share-2"
            variant="primary"
            onPress={handleShare}
            style={styles.actionHalf}
          />
        </View>

        <View
          style={[
            styles.sectionCard,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}>
          <Text
            style={[
              typography.label,
              styles.sectionHeading,
              {color: colors.textMuted},
            ]}>
            MISSION BRIEFING
          </Text>
          <Text style={[typography.body, {color: colors.textPrimary}]}>
            {article.summary || 'No summary was provided for this article.'}
          </Text>
        </View>

        <View
          style={[
            styles.deepLinkCard,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
            },
          ]}>
          <View style={styles.deepLinkHeader}>
            <Feather name="link-2" size={16} color={colors.accent} />
            <Text
              style={[
                typography.label,
                styles.deepLinkTitle,
                {color: colors.accent},
              ]}>
              DEEP LINK URI
            </Text>
          </View>
          <Text
            selectable
            style={[typography.bodyMedium, {color: colors.textPrimary}]}>
            {deepLink}
          </Text>
          <Text
            style={[
              typography.caption,
              styles.deepLinkHint,
              {color: colors.textSecondary},
            ]}>
            Share this link to launch AstroLink directly on this article.
          </Text>
        </View>

        <AppButton
          label="Read Original Source"
          iconName="external-link"
          variant="outline"
          onPress={handleOpenExternalUrl}
          style={styles.externalButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  heroImage: {
    width: '100%',
    height: 240,
  },
  body: {
    padding: spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
  },
  badgeText: {
    marginLeft: spacing.xs,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    marginLeft: spacing.xs,
  },
  title: {
    marginBottom: spacing.sm,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  authorText: {
    marginLeft: spacing.xs,
  },
  primaryActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionHalf: {
    flex: 1,
  },
  sectionCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionHeading: {
    marginBottom: spacing.sm,
  },
  deepLinkCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  deepLinkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  deepLinkTitle: {
    marginLeft: spacing.xs,
  },
  deepLinkHint: {
    marginTop: spacing.xs,
  },
  externalButton: {
    marginTop: spacing.xs,
  },
});
