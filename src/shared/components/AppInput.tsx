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
  appearance?: 'auto' | 'glassDark';
}

export const AppInput = forwardRef<AppInputRef, AppInputProps>(
  (
    {
      label,
      iconName,
      error,
      isPassword = false,
      appearance = 'auto',
      onFocus,
      onBlur,
      ...inputProps
    },
    ref,
  ) => {
    const {colors} = useTheme();
    const [secureVisible, setSecureVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const isGlassDark = appearance === 'glassDark';

    const labelColor = isGlassDark
      ? isFocused
        ? '#93C5FD'
        : '#CBD5E1'
      : isFocused
      ? colors.primary
      : colors.textSecondary;

    const borderColor = error
      ? isGlassDark
        ? '#F87171'
        : colors.danger
      : isFocused
      ? isGlassDark
        ? '#93C5FD'
        : colors.primary
      : isGlassDark
      ? 'rgba(255, 255, 255, 0.16)'
      : colors.border;

    const backgroundColor = isGlassDark
      ? isFocused
        ? 'rgba(30, 41, 59, 0.88)'
        : 'rgba(15, 23, 42, 0.72)'
      : isFocused
      ? colors.surfaceElevated
      : colors.background;

    const iconColor = error
      ? isGlassDark
        ? '#F87171'
        : colors.danger
      : isFocused
      ? isGlassDark
        ? '#93C5FD'
        : colors.primary
      : isGlassDark
      ? '#94A3B8'
      : colors.textMuted;

    const textColor = isGlassDark ? '#F8FAFC' : colors.textPrimary;
    const placeholderColor = isGlassDark ? '#64748B' : colors.textMuted;
    const errorColor = isGlassDark ? '#FCA5A5' : colors.danger;

    return (
      <View style={styles.container}>
        <Text style={[typography.label, styles.label, {color: labelColor}]}>
          {label}
        </Text>
        <View
          style={[
            styles.inputRow,
            isFocused || error ? styles.inputRowActive : styles.inputRowDefault,
            {
              backgroundColor,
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
            placeholderTextColor={placeholderColor}
            secureTextEntry={isPassword && !secureVisible}
            onFocus={e => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={e => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            style={[typography.body, styles.input, {color: textColor}]}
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
                color={placeholderColor}
              />
            </Pressable>
          ) : null}
        </View>
        {error ? (
          <View style={styles.errorRow}>
            <Feather name="alert-circle" size={14} color={errorColor} />
            <Text
              style={[
                typography.caption,
                styles.errorText,
                {color: errorColor},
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
