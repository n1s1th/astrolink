import React, {useEffect, useState} from 'react';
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
import {useAppDispatch} from '../../../store/hooks';
import {AppButton} from '../../../shared/components/AppButton';
import {AppInput} from '../../../shared/components/AppInput';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {useLoginMutation} from '../api/authApi';
import {persistSession} from '../store/authSlice';
import {LoginFormValues, loginSchema} from '../validation/authSchemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({navigation, route}) => {
  const {colors} = useTheme();
  const dispatch = useAppDispatch();
  const [login, {isLoading}] = useLoginMutation();
  const [apiError, setApiError] = useState<string | null>(null);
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
    <SafeAreaView
      style={[styles.safeArea, {backgroundColor: colors.background}]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <View style={styles.brandBlock}>
            <View
              style={[
                styles.logoBadge,
                {backgroundColor: colors.primarySoft},
              ]}>
              <Feather name="compass" size={32} color={colors.primary} />
            </View>
            <Text style={[typography.hero, {color: colors.textPrimary}]}>
              AstroLink
            </Text>
            <Text
              style={[
                typography.body,
                styles.tagline,
                {color: colors.textSecondary},
              ]}>
              Discover spaceflight news, deep-link missions, and save your
              favourite launches.
            </Text>
          </View>

          {registeredUsername ? (
            <View
              style={[
                styles.banner,
                {
                  backgroundColor: colors.successSoft,
                  borderColor: colors.success,
                },
              ]}>
              <Feather name="check-circle" size={18} color={colors.success} />
              <Text
                style={[
                  typography.caption,
                  styles.bannerText,
                  {color: colors.success},
                ]}>
                Account created for {registeredUsername}! DummyJSON simulates
                registration — sign in with a DummyJSON account (e.g. emilys /
                emilyspass).
              </Text>
            </View>
          ) : null}

          {apiError ? (
            <View
              style={[
                styles.banner,
                {
                  backgroundColor: colors.dangerSoft,
                  borderColor: colors.danger,
                },
              ]}>
              <Feather name="alert-triangle" size={18} color={colors.danger} />
              <Text
                style={[
                  typography.caption,
                  styles.bannerText,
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
            <Text
              style={[
                typography.title,
                styles.cardTitle,
                {color: colors.textPrimary},
              ]}>
              Sign In
            </Text>

            <Controller
              control={control}
              name="username"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Username"
                  iconName="user"
                  placeholder="Enter your username (e.g. emilys)"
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
              name="password"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
                  label="Password"
                  iconName="lock"
                  placeholder="Enter your password"
                  isPassword
                  autoCapitalize="none"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  error={errors.password?.message}
                />
              )}
            />

            <AppButton
              label="Sign In"
              iconName="log-in"
              loading={isLoading}
              onPress={handleSubmit(onSubmit)}
              style={styles.submitButton}
            />

            <AppButton
              label="Use Demo Credentials (emilys)"
              iconName="zap"
              variant="secondary"
              onPress={fillDemoCredentials}
              style={styles.demoButton}
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={[typography.body, {color: colors.textSecondary}]}>
              New to AstroLink?
            </Text>
            <Pressable
              onPress={() => navigation.navigate('Register')}
              accessibilityRole="button"
              style={styles.linkButton}>
              <Text
                style={[
                  typography.bodyMedium,
                  styles.linkText,
                  {color: colors.primary},
                ]}>
                Create account
              </Text>
            </Pressable>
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
    justifyContent: 'center',
    padding: spacing.xl,
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  tagline: {
    textAlign: 'center',
    marginTop: spacing.xs,
    maxWidth: 320,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  bannerText: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.xl,
  },
  cardTitle: {
    marginBottom: spacing.lg,
  },
  submitButton: {
    marginTop: spacing.xs,
  },
  demoButton: {
    marginTop: spacing.md,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  linkButton: {
    minHeight: touchTarget.minSize,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  linkText: {
    fontWeight: '700',
  },
});
