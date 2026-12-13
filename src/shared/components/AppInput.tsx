import React, {useState} from 'react';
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

interface AppInputProps extends TextInputProps {
  label: string;
  iconName: string;
  error?: string;
  isPassword?: boolean;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  iconName,
  error,
  isPassword = false,
  ...inputProps
}) => {
  const {colors} = useTheme();
  const [secureVisible, setSecureVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text
        style={[
          typography.label,
          styles.label,
          {color: colors.textSecondary},
        ]}>
        {label}
      </Text>
      <View
        style={[
          styles.inputRow,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
          },
        ]}>
        <Feather
          name={iconName}
          size={18}
          color={error ? colors.danger : colors.textMuted}
          style={styles.leadingIcon}
        />
        <TextInput
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isPassword && !secureVisible}
          style={[
            typography.body,
            styles.input,
            {color: colors.textPrimary},
          ]}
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
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  inputRow: {
    minHeight: touchTarget.minSize,
    borderWidth: 1,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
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
  },
});
