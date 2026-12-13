import React, {useRef, useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
import {AppInput, AppInputRef} from '../../../shared/components/AppInput';
import {radii, spacing, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {useRegisterMutation} from '../api/authApi';
import {AuthHeader} from '../components/AuthHeader';
import {RegisterFormValues, registerSchema} from '../validation/authSchemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({navigation}) => {
  const {colors} = useTheme();
  const [registerUser, {isLoading}] = useRegisterMutation();
  const [apiError, setApiError] = useState<string | null>(null);

  const lastNameRef = useRef<AppInputRef>(null);
  const usernameRef = useRef<AppInputRef>(null);
  const emailRef = useRef<AppInputRef>(null);
  const passwordRef = useRef<AppInputRef>(null);
  const confirmPasswordRef = useRef<AppInputRef>(null);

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
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <AuthHeader
            activeTab="register"
            subtitle="Create your explorer profile to save launches and share mission links."
            onSelectTab={tab => {
              if (tab === 'login') {
                navigation.navigate('Login');
              }
            }}
          />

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
            <View style={styles.nameRow}>
              <View style={styles.nameColumn}>
                <Controller
                  control={control}
                  name="firstName"
                  render={({field: {onChange, onBlur, value}}) => (
                    <AppInput
                      label="First Name"
                      iconName="user"
                      placeholder="Ada"
                      returnKeyType="next"
                      onSubmitEditing={() => lastNameRef.current?.focus()}
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      error={errors.firstName?.message}
                    />
                  )}
                />
              </View>

              <View style={styles.nameColumn}>
                <Controller
                  control={control}
                  name="lastName"
                  render={({field: {onChange, onBlur, value}}) => (
                    <AppInput
                      ref={lastNameRef}
                      label="Last Name"
                      iconName="user"
                      placeholder="Lovelace"
                      returnKeyType="next"
                      onSubmitEditing={() => usernameRef.current?.focus()}
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      error={errors.lastName?.message}
                    />
                  )}
                />
              </View>
            </View>

            <Controller
              control={control}
              name="username"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  ref={usernameRef}
                  label="Username"
                  iconName="at-sign"
                  placeholder="astro_explorer"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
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
                  ref={emailRef}
                  label="Email"
                  iconName="mail"
                  placeholder="ada@astrolink.space"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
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
                  ref={passwordRef}
                  label="Password"
                  iconName="lock"
                  placeholder="Minimum 6 characters"
                  isPassword
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => confirmPasswordRef.current?.focus()}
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
                  ref={confirmPasswordRef}
                  label="Confirm Password"
                  iconName="shield"
                  placeholder="Re-enter your password"
                  isPassword
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    handleSubmit(onSubmit)();
                  }}
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            <AppButton
              label="Create Account"
              iconName="user-plus"
              loading={isLoading}
              onPress={handleSubmit(onSubmit)}
              style={styles.submitButton}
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
    flexGrow: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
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
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: spacing.xl,
  },
  nameRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  nameColumn: {
    flex: 1,
  },
  submitButton: {
    marginTop: spacing.sm,
  },
});
