import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {radii, spacing, typography} from '../../theme/tokens';
import {useTheme} from '../../theme/useTheme';
import {AppButton} from './AppButton';

interface EmptyStateProps {
  iconName?: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  iconName = 'compass',
  title,
  message,
  actionLabel,
  onAction,
}) => {
  const {colors} = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[styles.iconBadge, {backgroundColor: colors.primarySoft}]}>
        <Feather name={iconName} size={28} color={colors.primary} />
      </View>
      <Text
        style={[
          typography.subtitle,
          styles.title,
          {color: colors.textPrimary},
        ]}>
        {title}
      </Text>
      <Text
        style={[
          typography.body,
          styles.message,
          {color: colors.textSecondary},
        ]}>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <AppButton
          label={actionLabel}
          onPress={onAction}
          variant="secondary"
          style={styles.button}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  iconBadge: {
    width: 64,
    height: 64,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  message: {
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  button: {
    minWidth: 160,
  },
});
