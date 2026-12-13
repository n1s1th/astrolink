import React, {useEffect, useRef, useState} from 'react';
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
import {AppInput, AppInputRef} from '../../../shared/components/AppInput';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {useLoginMutation} from '../api/authApi';
import {AuthHeader} from '../components/AuthHeader';
import {persistSession} from '../store/authSlice';
import {LoginFormValues, loginSchema} from '../validation/authSchemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({navigation, route}) => {
  const {colors} = useTheme();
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
            activeTab="login"
            subtitle="Explore live spaceflight news, bookmark launches, and share deep links."
            onSelectTab={tab => {
              if (tab === 'register') {
                navigation.navigate('Register');
              }
            }}
          />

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
                registration — tap the demo chip below to sign in.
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
            <View style={styles.cardHeaderRow}>
              <Text style={[typography.subtitle, {color: colors.textPrimary}]}>
                Welcome back
              </Text>
              <Pressable
                onPress={fillDemoCredentials}
                accessibilityRole="button"
                accessibilityLabel="Fill demo credentials"
                style={[
                  styles.demoChip,
                  {backgroundColor: colors.primarySoft},
                ]}>
                <Feather name="zap" size={13} color={colors.primary} />
                <Text
                  style={[
                    typography.label,
                    styles.demoChipText,
                    {color: colors.primary},
                  ]}>
                  Demo: emilys
                </Text>
              </Pressable>
            </View>

            <Controller
              control={control}
              name="username"
              render={({field: {onChange, onBlur, value}}) => (
                <AppInput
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
              label="Sign In to AstroLink"
              iconName="arrow-right"
              loading={isLoading}
              onPress={handleSubmit(onSubmit)}
              style={styles.submitButton}
            />
          </View>

          <View style={styles.securityNote}>
            <Feather name="shield" size={14} color={colors.textMuted} />
            <Text
              style={[
                typography.caption,
                styles.securityText,
                {color: colors.textMuted},
              ]}>
              Session token stored securely in device Keychain / Keystore
            </Text>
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
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: spacing.xl,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  demoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTarget.minSize - 10,
    paddingHorizontal: spacing.md,
    borderRadius: radii.full,
  },
  demoChipText: {
    marginLeft: spacing.xs,
  },
  submitButton: {
    marginTop: spacing.sm,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  securityText: {
    marginLeft: spacing.xs,
  },
});
