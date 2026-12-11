import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { secureStorage } from '../../../services/secureStorage';
import { useLoginMutation } from '../authApi';
import { setCredentials } from '../authSlice';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import GlowingCard from '../components/GlowingCard';
import GradientButton from '../components/GradientButton';
import { getErrorMessage } from '../getErrorMessage';

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Enter your username'),
  password: z.string().min(1, 'Enter your password'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginScreen({ onRegister }: { onRegister: () => void }) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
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

    try {
      if (rememberMe) {
        await secureStorage.saveToken(accessToken);
      } else {
        await secureStorage.deleteToken();
      }
    } catch (storageError) {
      // SecureStore is unavailable on web. Signing in should still work.
      console.warn('Could not update the saved token', storageError);
    }

    dispatch(
      setCredentials({
        accessToken,
        user: { id, username, email, firstName, lastName, image },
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
          icon="person-outline"
          placeholder="Username"
          error={errors.username?.message}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
        />
        <AuthInput
          control={control}
          name="password"
          icon="lock-closed-outline"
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
            accessibilityRole="checkbox"
            accessibilityState={{ checked: rememberMe }}
          >
            <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
              {rememberMe && <Ionicons name="checkmark" size={15} color="#FFFFFF" />}
            </View>
            <Text style={styles.rememberText}>Remember me</Text>
          </Pressable>

          <Pressable
            onPress={() => Alert.alert('Forgot Password', 'Password reset is not available yet.')}
            hitSlop={8}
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
        {user && <Text style={styles.successText}>Signed in as {user.firstName}</Text>}

        <GradientButton title="Login" onPress={() => onSubmit()} isLoading={isLoading} />
        <View style={styles.footer}>
          <View style={styles.divider} />
          <Text style={styles.footerText}>Don&apos;t have an account?</Text>
          <Pressable onPress={onRegister} hitSlop={10} accessibilityRole="button">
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
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },

  subtitle: {
    color: '#A9B0E0',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#6075BD',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxActive: {
    backgroundColor: '#168EFF',
    borderColor: '#168EFF',
  },

  rememberText: {
    color: '#FFFFFF',
    fontSize: 13,
  },

  forgotText: {
    color: '#1FA2FF',
    fontSize: 13,
  },

  errorText: {
    color: '#FF8093',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },

  successText: {
    color: '#28D89A',
    fontSize: 14,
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
    color: '#FFFFFF',
    fontSize: 12,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#34429A',
  },

  registerLink: {
    color: '#1FA2FF',
  },
});
