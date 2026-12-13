import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Controller, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import {AuthStackParamList} from '../../../navigation/types';
import {AppButton} from '../../../shared/components/AppButton';
import {AppInput} from '../../../shared/components/AppInput';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {useRegisterMutation} from '../api/authApi';
import {RegisterFormValues, registerSchema} from '../validation/authSchemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({navigation}) => {
  const {colors} = useTheme();
  const [registerUser, {isLoading}] = useRegisterMutation();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setApiError(null);
    try {
      const created = await registerUser({
        firstName: values.firstName,
        lastName: values.lastName,
        username: values.username,
        email: values.email,
        password: values.password,
      }).unwrap();

      navigation.navigate('Login', {
        registeredUsername: created.username || values.username,
      });
    } catch {
      setApiError(
        'Could not complete registration. Please check your internet connection and try again.',
      );
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, {backgroundColor: colors.background}]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Back to Sign In"
            style={styles.backButton}>
            <Feather name="arrow-left" size={20} color={colors.textPrimary} />
            <Text
              style={[
                typography.bodyMedium,
                styles.backLabel,
                {color: colors.textPrimary},
              ]}>
              Back to Sign In
            </Text>
          </Pressable>

          <Text style={[typography.hero, {color: colors.textPrimary}]}>
            Create Account
          </Text>
          <Text
            style={[
              typography.body,
              styles.subtitle,
              {color: colors.textSecondary},
            ]}>
            Join AstroLink to bookmark launches and share deep links to space
            missions.
          </Text>

          {apiError ? (
            <View
              style={[
                styles.errorBanner,
                {
                  backgroundColor: colors.dangerSoft,
                  borderColor: colors.danger,
                },
              ]}>
              <Feather name="alert-triangle" size={18} color={colors.danger} />
              <Text
                style={[
                  typography.caption,
                  styles.errorBannerText,
                  {color: colors.danger},
                ]}>
                {apiError}
              </Text>
            </View>
          ) : null}

          <View
            style={[
              styles.card,
              {backgroundColor: colors.surface, borderColor: colors.border},
            ]}>
            <Controller
              control={control}
              name="firstName"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="First Name"
                  iconName="user"
                  placeholder="Ada"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.firstName?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="lastName"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Last Name"
                  iconName="user"
                  placeholder="Lovelace"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.lastName?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="username"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Username"
                  iconName="at-sign"
                  placeholder="astro_explorer"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.username?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Email"
                  iconName="mail"
                  placeholder="ada@astrolink.space"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Password"
                  iconName="lock"
                  placeholder="Minimum 6 characters"
                  isPassword
                  autoCapitalize="none"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Confirm Password"
                  iconName="shield"
                  placeholder="Re-enter your password"
                  isPassword
                  autoCapitalize="none"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            <AppButton
              label="Register"
              iconName="user-plus"
              loading={isLoading}
              onPress={handleSubmit(onSubmit)}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.xl,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTarget.minSize,
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  backLabel: {
    marginLeft: spacing.sm,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorBannerText: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.xl,
  },
});
