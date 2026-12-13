import React, {forwardRef, useState} from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {radii, spacing, touchTarget, typography} from '../../theme/tokens';
import {useTheme} from '../../theme/useTheme';

export type AppInputRef = React.ComponentRef<typeof TextInput>;

interface AppInputProps extends TextInputProps {
  label: string;
  iconName: string;
  error?: string;
  isPassword?: boolean;
}

export const AppInput = forwardRef<AppInputRef, AppInputProps>(
  (
    {
      label,
      iconName,
      error,
      isPassword = false,
      onFocus,
      onBlur,
      ...inputProps
    },
    ref,
  ) => {
    const {colors} = useTheme();
    const [secureVisible, setSecureVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const borderColor = error
      ? colors.danger
      : isFocused
      ? colors.primary
      : colors.border;

    const iconColor = error
      ? colors.danger
      : isFocused
      ? colors.primary
      : colors.textMuted;

    return (
      <View style={styles.container}>
        <Text
          style={[
            typography.label,
            styles.label,
            {color: isFocused ? colors.primary : colors.textSecondary},
          ]}>
          {label}
        </Text>
        <View
          style={[
            styles.inputRow,
            isFocused || error
              ? styles.inputRowActive
              : styles.inputRowDefault,
            {
              backgroundColor: isFocused
                ? colors.surfaceElevated
                : colors.background,
              borderColor,
            },
          ]}>
          <Feather
            name={iconName}
            size={18}
            color={iconColor}
            style={styles.leadingIcon}
          />
          <TextInput
            ref={ref}
            placeholderTextColor={colors.textMuted}
            secureTextEntry={isPassword && !secureVisible}
            onFocus={e => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={e => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            style={[typography.body, styles.input, {color: colors.textPrimary}]}
            {...inputProps}
          />
          {isPassword ? (
            <Pressable
              onPress={() => setSecureVisible(prev => !prev)}
              accessibilityRole="button"
              accessibilityLabel={
                secureVisible ? 'Hide password' : 'Show password'
              }
              style={styles.eyeButton}>
              <Feather
                name={secureVisible ? 'eye-off' : 'eye'}
                size={18}
                color={colors.textMuted}
              />
            </Pressable>
          ) : null}
        </View>
        {error ? (
          <View style={styles.errorRow}>
            <Feather name="alert-circle" size={14} color={colors.danger} />
            <Text
              style={[
                typography.caption,
                styles.errorText,
                {color: colors.danger},
              ]}>
              {error}
            </Text>
          </View>
        ) : null}
      </View>
    );
  },
);

AppInput.displayName = 'AppInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  inputRow: {
    minHeight: touchTarget.minSize + 4,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
  },
  inputRowDefault: {
    borderWidth: 1,
  },
  inputRowActive: {
    borderWidth: 1.5,
  },
  leadingIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm,
  },
  eyeButton: {
    minWidth: touchTarget.minSize,
    minHeight: touchTarget.minSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  errorText: {
    marginLeft: spacing.xs,
    flex: 1,
  },
});
