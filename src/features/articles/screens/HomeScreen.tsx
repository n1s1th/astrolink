import React, {useCallback, useState} from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import {HomeStackParamList} from '../../../navigation/types';
import {EmptyState} from '../../../shared/components/EmptyState';
import {ErrorState} from '../../../shared/components/ErrorState';
import {LoadingState} from '../../../shared/components/LoadingState';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {ProfileModal} from '../../auth/components/ProfileModal';
import {logoutSession} from '../../auth/store/authSlice';
import {toggleFavouriteAndPersist} from '../../favourites/store/favouritesSlice';
import {toggleThemeAndPersist} from '../../settings/store/themeSlice';
import {useGetArticlesQuery} from '../api/spaceflightApi';
import {ArticleCard} from '../components/ArticleCard';
import {SpaceArticle} from '../types/article.types';
import {shareArticle} from '../utils/shareAndDeepLink';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>;

export const HomeScreen: React.FC<Props> = ({navigation}) => {
  const {colors, isDark} = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const favourites = useAppSelector(state => state.favourites.items);
  const [profileVisible, setProfileVisible] = useState(false);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetArticlesQuery({limit: 20});

  const articles = data?.results ?? [];

  const handleOpenDetails = useCallback(
    (itemId: number) => {
      navigation.navigate('Details', {itemId});
    },
    [navigation],
  );

  const handleToggleFavourite = useCallback(
    (article: SpaceArticle) => {
      dispatch(toggleFavouriteAndPersist(article));
    },
    [dispatch],
  );

  const handleShare = useCallback(async (article: SpaceArticle) => {
    try {
      await shareArticle(article);
    } catch {
      Alert.alert('Share failed', 'Unable to open the share sheet right now.');
    }
  }, []);

  const handleLogout = useCallback(() => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of AstroLink?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          dispatch(logoutSession());
        },
      },
    ]);
  }, [dispatch]);

  const handleToggleTheme = useCallback(() => {
    dispatch(toggleThemeAndPersist());
  }, [dispatch]);

  const displayName = user
    ? `${user.firstName} ${user.lastName}`.trim() || user.username
    : 'Explorer';

  const renderContent = () => {
    if (isLoading) {
      return <LoadingState message="Fetching latest spaceflight news..." />;
    }

    if (isError && articles.length === 0) {
      return (
        <ErrorState
          title="Could not load space news"
          message="We couldn't reach the Spaceflight News API. Check your connection and try again."
          onRetry={refetch}
        />
      );
    }

    if (articles.length === 0) {
      return (
        <EmptyState
          iconName="inbox"
          title="No space articles yet"
          message="There are no articles available right now. Pull down or tap refresh to check again."
          actionLabel="Refresh Feed"
          onAction={refetch}
        />
      );
    }

    return (
      <FlatList
        data={articles}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={() => {
              refetch();
            }}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        renderItem={({item}) => (
          <ArticleCard
            article={item}
            isFavourite={favourites.some(fav => fav.id === item.id)}
            onPress={handleOpenDetails}
            onToggleFavourite={handleToggleFavourite}
            onShare={handleShare}
          />
        )}
      />
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, {backgroundColor: colors.background}]}>
      <View
        style={[
          styles.header,
          {backgroundColor: colors.surface, borderBottomColor: colors.border},
        ]}>
        <Pressable
          onPress={() => setProfileVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Open account profile"
          style={styles.headerProfileButton}>
          {user?.image ? (
            <Image
              source={{uri: user.image}}
              style={[
                styles.avatar,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.primary,
                },
              ]}
            />
          ) : (
            <View
              style={[
                styles.avatar,
                styles.avatarFallback,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.primary,
                },
              ]}>
              <Feather name="user" size={18} color={colors.primary} />
            </View>
          )}
          <View style={styles.headerTextBlock}>
            <Text style={[typography.label, {color: colors.primary}]}>
              ASTROLINK DISCOVERY
            </Text>
            <Text
              style={[typography.title, {color: colors.textPrimary}]}
              numberOfLines={1}>
              Hello, {displayName}
            </Text>
          </View>
        </Pressable>

        <View style={styles.headerActions}>
          <Pressable
            onPress={handleToggleTheme}
            accessibilityRole="button"
            accessibilityLabel={
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            }
            style={[
              styles.iconButton,
              {
                backgroundColor: colors.surfaceElevated,
                borderColor: colors.border,
              },
            ]}>
            <Feather
              name={isDark ? 'sun' : 'moon'}
              size={20}
              color={colors.textPrimary}
            />
          </Pressable>

          <Pressable
            onPress={handleLogout}
            accessibilityRole="button"
            accessibilityLabel="Sign out"
            style={[
              styles.iconButton,
              {
                backgroundColor: colors.dangerSoft,
                borderColor: colors.border,
              },
            ]}>
            <Feather name="log-out" size={20} color={colors.danger} />
          </Pressable>
        </View>
      </View>

      <View style={styles.body}>{renderContent()}</View>

      <ProfileModal
        visible={profileVisible}
        user={user}
        onClose={() => setProfileVisible(false)}
        onToggleTheme={handleToggleTheme}
        onLogout={handleLogout}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  headerProfileButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTarget.minSize,
    marginRight: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    borderWidth: 1.5,
    marginRight: spacing.sm,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextBlock: {
    flex: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconButton: {
    minWidth: touchTarget.minSize,
    minHeight: touchTarget.minSize,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
