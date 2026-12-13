import React, {useEffect, useRef, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Controller, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';
import {AuthStackParamList} from '../../../navigation/types';
import {useAppDispatch} from '../../../store/hooks';
import {AppButton} from '../../../shared/components/AppButton';
import {AppInput, AppInputRef} from '../../../shared/components/AppInput';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useLoginMutation} from '../api/authApi';
import {AuthBackdropLayout} from '../components/AuthBackdropLayout';
import {persistSession} from '../store/authSlice';
import {LoginFormValues, loginSchema} from '../validation/authSchemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({navigation, route}) => {
  const dispatch = useAppDispatch();
  const [login, {isLoading}] = useLoginMutation();
  const [apiError, setApiError] = useState<string | null>(null);
  const passwordInputRef = useRef<AppInputRef>(null);
  const registeredUsername = route.params?.registeredUsername;

  const {
    control,
    handleSubmit,
    setValue,
    formState: {errors},
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: registeredUsername ?? '',
      password: '',
    },
  });

  useEffect(() => {
    if (registeredUsername) {
      setValue('username', registeredUsername);
    }
  }, [registeredUsername, setValue]);

  const onSubmit = async (values: LoginFormValues) => {
    setApiError(null);
    try {
      const response = await login({
        username: values.username,
        password: values.password,
      }).unwrap();

      const token = response.accessToken ?? response.token;
      if (!token) {
        setApiError('Authentication succeeded without a token. Please retry.');
        return;
      }

      await dispatch(
        persistSession({
          token,
          user: {
            id: response.id,
            username: response.username,
            email: response.email,
            firstName: response.firstName,
            lastName: response.lastName,
            image: response.image,
          },
        }),
      ).unwrap();
    } catch (err: unknown) {
      const message =
        typeof err === 'object' &&
        err !== null &&
        'data' in err &&
        typeof (err as {data?: {message?: string}}).data?.message === 'string'
          ? (err as {data: {message: string}}).data.message
          : 'Invalid credentials or network error. Try demo account emilys / emilyspass.';
      setApiError(message);
    }
  };

  const fillDemoCredentials = () => {
    setApiError(null);
    setValue('username', 'emilys', {shouldValidate: true});
    setValue('password', 'emilyspass', {shouldValidate: true});
  };

  return (
    <AuthBackdropLayout
      activeTab="login"
      headline="Explore the Universe!"
      subtitle="Sign in to track live spaceflight missions, save favourites, and share deep links."
      onSelectTab={tab => {
        if (tab === 'register') {
          navigation.navigate('Register');
        }
      }}>
      {registeredUsername ? (
        <View style={[styles.banner, styles.successBanner]}>
          <Feather name="check-circle" size={18} color="#4ADE80" />
          <Text
            style={[
              typography.caption,
              styles.bannerText,
              styles.successText,
            ]}>
            Account created for {registeredUsername}! DummyJSON simulates
            registration — tap the demo chip below to sign in.
          </Text>
        </View>
      ) : null}

      {apiError ? (
        <View style={[styles.banner, styles.errorBanner]}>
          <Feather name="alert-triangle" size={18} color="#FCA5A5" />
          <Text
            style={[typography.caption, styles.bannerText, styles.errorText]}>
            {apiError}
          </Text>
        </View>
      ) : null}

      <View style={styles.cardHeaderRow}>
        <Text style={[typography.subtitle, styles.cardTitle]}>
          Welcome back
        </Text>
        <Pressable
          onPress={fillDemoCredentials}
          accessibilityRole="button"
          accessibilityLabel="Fill demo credentials"
          style={styles.demoChip}>
          <Feather name="zap" size={13} color="#93C5FD" />
          <Text style={[typography.label, styles.demoChipText]}>
            Demo: emilys
          </Text>
        </Pressable>
      </View>

      <Controller
        control={control}
        name="username"
        render={({field: {onChange, onBlur, value}}) => (
          <AppInput
            appearance="glassDark"
            label="Username"
            iconName="user"
            placeholder="emilys"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            onSubmitEditing={() => passwordInputRef.current?.focus()}
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            error={errors.username?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({field: {onChange, onBlur, value}}) => (
          <AppInput
            ref={passwordInputRef}
            appearance="glassDark"
            label="Password"
            iconName="lock"
            placeholder="Enter your password"
            isPassword
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={() => {
              handleSubmit(onSubmit)();
            }}
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      <AppButton
        label="Launch Into AstroLink"
        iconName="arrow-right"
        loading={isLoading}
        onPress={handleSubmit(onSubmit)}
        style={styles.submitButton}
      />
    </AuthBackdropLayout>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  successBanner: {
    backgroundColor: 'rgba(20, 83, 45, 0.45)',
    borderColor: 'rgba(74, 222, 128, 0.5)',
  },
  errorBanner: {
    backgroundColor: 'rgba(127, 29, 29, 0.45)',
    borderColor: 'rgba(248, 113, 113, 0.55)',
  },
  bannerText: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  successText: {
    color: '#BBF7D0',
  },
  errorText: {
    color: '#FECACA',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  cardTitle: {
    color: '#F8FAFC',
  },
  demoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTarget.minSize - 10,
    paddingHorizontal: spacing.md,
    borderRadius: radii.full,
    backgroundColor: 'rgba(59, 130, 246, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.35)',
  },
  demoChipText: {
    marginLeft: spacing.xs,
    color: '#93C5FD',
  },
  submitButton: {
    marginTop: spacing.sm,
  },
});
