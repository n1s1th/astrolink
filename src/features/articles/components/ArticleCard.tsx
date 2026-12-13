import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {SpaceArticle} from '../types/article.types';
import {formatPublishedDate} from '../utils/shareAndDeepLink';

interface ArticleCardProps {
  article: SpaceArticle;
  isFavourite: boolean;
  onPress: (itemId: number) => void;
  onToggleFavourite: (article: SpaceArticle) => void;
  onShare: (article: SpaceArticle) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  isFavourite,
  onPress,
  onToggleFavourite,
  onShare,
}) => {
  const {colors} = useTheme();

  return (
    <Pressable
      onPress={() => onPress(article.id)}
      accessibilityRole="button"
      accessibilityLabel={`Open article ${article.title}`}
      style={({pressed}) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.92 : 1,
        },
      ]}>
      {article.image_url ? (
        <Image
          source={{uri: article.image_url}}
          style={[styles.image, {backgroundColor: colors.surfaceElevated}]}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            styles.image,
            styles.imageFallback,
            {backgroundColor: colors.surfaceElevated},
          ]}>
          <Feather name="image" size={32} color={colors.textMuted} />
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.metaRow}>
          <View
            style={[styles.badge, {backgroundColor: colors.primarySoft}]}>
            <Feather name="radio" size={12} color={colors.primary} />
            <Text
              style={[
                typography.label,
                styles.badgeText,
                {color: colors.primary},
              ]}
              numberOfLines={1}>
              {article.news_site}
            </Text>
          </View>
          <Text style={[typography.caption, {color: colors.textMuted}]}>
            {formatPublishedDate(article.published_at)}
          </Text>
        </View>

        <Text
          style={[
            typography.subtitle,
            styles.title,
            {color: colors.textPrimary},
          ]}
          numberOfLines={2}>
          {article.title}
        </Text>

        <Text
          style={[
            typography.body,
            styles.summary,
            {color: colors.textSecondary},
          ]}
          numberOfLines={3}>
          {article.summary || 'Tap to read full mission coverage.'}
        </Text>

        <View
          style={[styles.actionsRow, {borderTopColor: colors.border}]}>
          <Pressable
            onPress={() => onToggleFavourite(article)}
            accessibilityRole="button"
            accessibilityLabel={
              isFavourite ? 'Remove from favourites' : 'Add to favourites'
            }
            style={styles.actionButton}>
            <Feather
              name="heart"
              size={18}
              color={isFavourite ? colors.favourite : colors.textSecondary}
            />
            <Text
              style={[
                typography.caption,
                styles.actionLabel,
                isFavourite ? styles.actionLabelBold : styles.actionLabelMedium,
                {
                  color: isFavourite ? colors.favourite : colors.textSecondary,
                },
              ]}>
              {isFavourite ? 'Saved' : 'Save'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => onShare(article)}
            accessibilityRole="button"
            accessibilityLabel={`Share ${article.title}`}
            style={styles.actionButton}>
            <Feather name="share-2" size={18} color={colors.primary} />
            <Text
              style={[
                typography.caption,
                styles.actionLabel,
                styles.actionLabelSemiBold,
                {color: colors.primary},
              ]}>
              Share
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  image: {
    width: '100%',
    height: 185,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    maxWidth: '65%',
  },
  badgeText: {
    marginLeft: spacing.xs,
  },
  title: {
    marginBottom: spacing.xs,
  },
  summary: {
    marginBottom: spacing.md,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: spacing.xs,
    marginHorizontal: -spacing.xs,
  },
  actionButton: {
    minHeight: touchTarget.minSize,
    minWidth: touchTarget.minSize,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  actionLabel: {
    marginLeft: spacing.xs,
  },
  actionLabelBold: {
    fontWeight: '700',
  },
  actionLabelSemiBold: {
    fontWeight: '600',
  },
  actionLabelMedium: {
    fontWeight: '500',
  },
});
