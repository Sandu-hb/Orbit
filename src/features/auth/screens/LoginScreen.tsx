import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { useAppDispatch } from '../../../app/hooks';
import GradientButton from '../../../components/GradientButton';
import type { LoginScreenProps } from '../../../navigation/types';
import { colors, fontSize, touchTarget } from '../../../theme';
import { useLoginMutation } from '../authApi';
import { setCredentials } from '../authSlice';
import { loginSchema, type LoginForm } from '../authValidation';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import GlowingCard from '../components/GlowingCard';
import { getErrorMessage } from '../getErrorMessage';

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const dispatch = useAppDispatch();
  const [login, { isLoading, error }] = useLoginMutation();

  const [rememberMe, setRememberMe] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = handleSubmit(async (credentials) => {
    const result = await login(credentials);

    // A failed request is shown through `error` from the mutation.
    if (!result.data) return;

    const { accessToken, id, username, email, firstName, lastName, image } = result.data;

    // Changing the auth state swaps the login flow for the Home screen.
    // authListener saves the token when "Remember me" is on.
    dispatch(
      setCredentials({
        accessToken,
        user: { id, username, email, firstName, lastName, image },
        remember: rememberMe,
      })
    );
  });

  return (
    // In the design the card starts 39% of the way down the screen.
    <AuthLayout contentTop={0.394} logoGap={0.045}>
      <GlowingCard>
        <Text style={styles.heading}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue your journey</Text>

        <AuthInput
          control={control}
          name="username"
          icon="user"
          placeholder="Username"
          error={errors.username?.message}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
        />
        <AuthInput
          control={control}
          name="password"
          icon="lock"
          placeholder="Password"
          error={errors.password?.message}
          isPassword
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="current-password"
          returnKeyType="go"
          onSubmitEditing={() => onSubmit()}
        />

        <View style={styles.optionsRow}>
          <Pressable
            style={styles.rememberContainer}
            onPress={() => setRememberMe((remember) => !remember)}
            hitSlop={8}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: rememberMe }}
          >
            <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
              {rememberMe && <Feather name="check" size={14} color={colors.textPrimary} />}
            </View>
            <Text style={styles.rememberText}>Remember me</Text>
          </Pressable>

          <Pressable
            onPress={() => Alert.alert('Forgot Password', 'Password reset is not available yet.')}
            style={styles.textLink}
            hitSlop={14}
            accessibilityRole="button"
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>
        </View>

        {error && (
          <Text style={styles.errorText}>
            {getErrorMessage(error, 'Login failed. Please try again.')}
          </Text>
        )}

        <GradientButton title="Login" onPress={() => onSubmit()} isLoading={isLoading} />
        <View style={styles.footer}>
          <View style={styles.divider} />
          <Text style={styles.footerText}>Don&apos;t have an account?</Text>
          <Pressable
            onPress={() => navigation.navigate('Register')}
            style={styles.footerLink}
            hitSlop={16}
            accessibilityRole="button"
          >
            <Text style={[styles.footerText, styles.registerLink]}>Register</Text>
          </Pressable>
          <View style={styles.divider} />
        </View>
      </GlowingCard>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: colors.textPrimary,
    fontSize: fontSize.heading,
    fontWeight: '700',
    textAlign: 'center',
  },

  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 22,
  },

  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  rememberContainer: {
    minHeight: touchTarget - 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.checkboxBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxActive: {
    backgroundColor: colors.primaryBlue,
    borderColor: colors.primaryBlue,
  },

  rememberText: {
    color: colors.textPrimary,
    fontSize: 13,
  },

  forgotText: {
    color: colors.link,
    fontSize: 13,
  },

  // Small text links: minHeight + hitSlop on both sides = 48 dp tap area.
  textLink: {
    minHeight: touchTarget - 28,
    justifyContent: 'center',
  },

  footerLink: {
    minHeight: touchTarget - 32,
    justifyContent: 'center',
  },

  errorText: {
    color: colors.error,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
  },

  footerText: {
    color: colors.textPrimary,
    fontSize: 12,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderSubtle,
  },

  registerLink: {
    color: colors.link,
  },
});
