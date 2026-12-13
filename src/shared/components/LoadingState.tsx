import React from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {spacing, typography} from '../../theme/tokens';
import {useTheme} from '../../theme/useTheme';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading spaceflight feed...',
}) => {
  const {colors} = useTheme();

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text
        style={[
          typography.body,
          styles.message,
          {color: colors.textSecondary},
        ]}>
        {message}
      </Text>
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
  message: {
    marginTop: spacing.md,
    textAlign: 'center',
  },
});
