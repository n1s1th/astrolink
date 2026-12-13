import React, {useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Controller, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import {AuthStackParamList} from '../../../navigation/types';
import {AppButton} from '../../../shared/components/AppButton';
import {AppInput, AppInputRef} from '../../../shared/components/AppInput';
import {radii, spacing, typography} from '../../../theme/tokens';
import {useRegisterMutation} from '../api/authApi';
import {AuthBackdropLayout} from '../components/AuthBackdropLayout';
import {RegisterFormValues, registerSchema} from '../validation/authSchemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({navigation}) => {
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
    <AuthBackdropLayout
      activeTab="register"
      headline="Join the Mission"
      subtitle="Create your AstroLink explorer account to bookmark launches and share deep links."
      compactHero
      onSelectTab={tab => {
        if (tab === 'login') {
          navigation.navigate('Login');
        }
      }}>
      {apiError ? (
        <View style={styles.errorBanner}>
          <Feather name="alert-triangle" size={18} color="#FCA5A5" />
          <Text style={[typography.caption, styles.errorBannerText]}>
            {apiError}
          </Text>
        </View>
      ) : null}

      <View style={styles.nameRow}>
        <View style={styles.nameColumn}>
          <Controller
            control={control}
            name="firstName"
            render={({field: {onChange, onBlur, value}}) => (
              <AppInput
                appearance="glassDark"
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
                appearance="glassDark"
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
            appearance="glassDark"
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
            appearance="glassDark"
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
            appearance="glassDark"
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
            appearance="glassDark"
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
        label="Create Explorer Account"
        iconName="user-plus"
        loading={isLoading}
        onPress={handleSubmit(onSubmit)}
        style={styles.submitButton}
      />
    </AuthBackdropLayout>
  );
};

const styles = StyleSheet.create({
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: 'rgba(127, 29, 29, 0.45)',
    borderColor: 'rgba(248, 113, 113, 0.55)',
  },
  errorBannerText: {
    flex: 1,
    marginLeft: spacing.sm,
    color: '#FECACA',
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
