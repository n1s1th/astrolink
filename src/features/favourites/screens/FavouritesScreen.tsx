import React, {useCallback} from 'react';
import {Alert, FlatList, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {CompositeScreenProps} from '@react-navigation/native';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  FavouritesStackParamList,
  MainTabParamList,
} from '../../../navigation/types';
import {EmptyState} from '../../../shared/components/EmptyState';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {spacing, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {ArticleCard} from '../../articles/components/ArticleCard';
import {SpaceArticle} from '../../articles/types/article.types';
import {shareArticle} from '../../articles/utils/shareAndDeepLink';
import {toggleFavouriteAndPersist} from '../store/favouritesSlice';

type Props = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>,
  BottomTabScreenProps<MainTabParamList, 'FavouritesTab'>
>;

export const FavouritesScreen: React.FC<Props> = ({navigation}) => {
  const {colors} = useTheme();
  const dispatch = useAppDispatch();
  const favourites = useAppSelector(state => state.favourites.items);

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

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, {backgroundColor: colors.background}]}>
      <View
        style={[
          styles.header,
          {backgroundColor: colors.surface, borderBottomColor: colors.border},
        ]}>
        <Text style={[typography.label, {color: colors.primary}]}>
          SAVED MISSIONS
        </Text>
        <Text style={[typography.title, {color: colors.textPrimary}]}>
          Favourites ({favourites.length})
        </Text>
      </View>

      {favourites.length === 0 ? (
        <EmptyState
          iconName="heart"
          title="No favourites saved yet"
          message="Tap the heart icon on any spaceflight article to keep it here — even after restarting the app."
          actionLabel="Explore Space News"
          onAction={() =>
            navigation.navigate('HomeTab', {screen: 'HomeFeed'})
          }
        />
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => (
            <ArticleCard
              article={item}
              isFavourite
              onPress={handleOpenDetails}
              onToggleFavourite={handleToggleFavourite}
              onShare={handleShare}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
