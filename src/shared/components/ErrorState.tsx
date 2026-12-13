import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {radii, spacing, typography} from '../../theme/tokens';
import {useTheme} from '../../theme/useTheme';
import {AppButton} from './AppButton';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => {
  const {colors} = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[styles.iconBadge, {backgroundColor: colors.dangerSoft}]}>
        <Feather name="wifi-off" size={28} color={colors.danger} />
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
      {onRetry ? (
        <AppButton
          label="Try Again"
          iconName="refresh-cw"
          onPress={onRetry}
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
