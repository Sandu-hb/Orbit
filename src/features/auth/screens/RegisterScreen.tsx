import { useEffect, useState } from 'react';
import { Alert, BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useRegisterMutation } from '../authApi';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import GlowingCard from '../components/GlowingCard';
import GradientButton from '../components/GradientButton';
import { getErrorMessage } from '../getErrorMessage';

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name'),
    email: z.string().trim().pipe(z.email('Enter a valid email address')),
    password: z.string().min(6, 'Use at least 6 characters'),
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((form) => form.password === form.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterScreen({ onLogin }: { onLogin: () => void }) {
  const [register, { isLoading, error }] = useRegisterMutation();
  const [accepted, setAccepted] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  // The Android back button returns to login instead of closing the app.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onLogin();
      return true;
    });

    return () => subscription.remove();
  }, [onLogin]);

  const onSubmit = handleSubmit(async ({ fullName, email, password }) => {
    if (!accepted) {
      setShowTermsError(true);
      return;
    }

    const [firstName, ...rest] = fullName.split(/\s+/);
    const result = await register({ firstName, lastName: rest.join(' '), email, password });

    if (result.error) return;

    Alert.alert(
      'Demo registration',
      'The demo server does not save new accounts, so you cannot sign in with this one.'
    );
    onLogin();
  });

  return (
    <AuthLayout contentTop={0.357} logoGap={0.03}>
      <GlowingCard>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subtitle}>Join the Cosmic Community</Text>

        <AuthInput
          control={control}
          name="fullName"
          icon="person-outline"
          placeholder="Full Name"
          error={errors.fullName?.message}
          autoCapitalize="words"
          autoComplete="name"
        />
        <AuthInput
          control={control}
          name="email"
          icon="mail-outline"
          placeholder="Email Address"
          error={errors.email?.message}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
        />
        <AuthInput
          control={control}
          name="password"
          icon="lock-closed-outline"
          placeholder="Password"
          error={errors.password?.message}
          isPassword
          autoCapitalize="none"
          autoComplete="new-password"
        />
        <AuthInput
          control={control}
          name="confirmPassword"
          icon="lock-closed-outline"
          placeholder="Confirm Password"
          error={errors.confirmPassword?.message}
          isPassword
          autoCapitalize="none"
          autoComplete="new-password"
          returnKeyType="go"
          onSubmitEditing={() => onSubmit()}
        />

        <View style={styles.termsRow}>
          <Pressable
            onPress={() => {
              setAccepted((value) => !value);
              setShowTermsError(false);
            }}
            hitSlop={12}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: accepted }}
            accessibilityLabel="I agree to the Terms and Conditions"
          >
            <View style={[styles.checkbox, accepted && styles.checkboxActive]}>
              {accepted && <Ionicons name="checkmark" size={15} color="#FFFFFF" />}
            </View>
          </Pressable>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text
              style={styles.link}
              accessibilityRole="link"
              onPress={() => Alert.alert('Terms & Conditions', 'The terms are not available yet.')}
            >
              Terms & Conditions
            </Text>
          </Text>
        </View>

        {showTermsError && (
          <Text style={styles.errorText}>Accept the Terms & Conditions to continue</Text>
        )}
        {error && (
          <Text style={styles.errorText}>
            {getErrorMessage(error, 'Registration failed. Please try again.')}
          </Text>
        )}

        <GradientButton title="Register" onPress={() => onSubmit()} isLoading={isLoading} />

        <View style={styles.footer}>
          <View style={styles.divider} />
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={onLogin} hitSlop={10} accessibilityRole="button">
            <Text style={[styles.footerText, styles.link]}>Login</Text>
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
    marginBottom: 18,
  },

  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 4,
    marginBottom: 16,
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

  termsText: {
    flexShrink: 1,
    color: '#FFFFFF',
    fontSize: 13,
  },

  link: {
    color: '#1FA2FF',
  },

  errorText: {
    color: '#FF8093',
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
    color: '#FFFFFF',
    fontSize: 12,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#34429A',
  },
});
