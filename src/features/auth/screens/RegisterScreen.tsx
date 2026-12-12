import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import GradientButton from '../../../components/GradientButton';
import type { RegisterScreenProps } from '../../../navigation/types';
import { colors, fontSize, touchTarget } from '../../../theme';
import { useRegisterMutation } from '../authApi';
import { registerSchema, splitFullName, type RegisterForm } from '../authValidation';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import GlowingCard from '../components/GlowingCard';
import { getErrorMessage } from '../getErrorMessage';

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  // Register is always opened from Login, so going back returns there.
  const goToLogin = () => navigation.goBack();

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

  const onSubmit = handleSubmit(async ({ fullName, email, password }) => {
    if (!accepted) {
      setShowTermsError(true);
      return;
    }

    const result = await register({ ...splitFullName(fullName), email, password });

    if (result.error) return;

    Alert.alert(
      'Demo registration',
      'Your account was created on the demo server, but DummyJSON does not save new accounts. Sign in with a demo account such as emilys / emilyspass.'
    );
    goToLogin();
  });

  return (
    <AuthLayout contentTop={0.357} logoGap={0.03}>
      <GlowingCard>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subtitle}>Join the Cosmic Community</Text>

        <AuthInput
          control={control}
          name="fullName"
          icon="user"
          placeholder="Full Name"
          error={errors.fullName?.message}
          autoCapitalize="words"
          autoComplete="name"
        />
        <AuthInput
          control={control}
          name="email"
          icon="mail"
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
          icon="lock"
          placeholder="Password"
          error={errors.password?.message}
          isPassword
          autoCapitalize="none"
          autoComplete="new-password"
        />
        <AuthInput
          control={control}
          name="confirmPassword"
          icon="lock"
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
            hitSlop={14}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: accepted }}
            accessibilityLabel="I agree to the Terms and Conditions"
          >
            <View style={[styles.checkbox, accepted && styles.checkboxActive]}>
              {accepted && <Feather name="check" size={14} color={colors.textPrimary} />}
            </View>
          </Pressable>
          <View style={styles.termsLabel}>
            <Text style={styles.termsText}>I agree to the </Text>
            {/* A Pressable, not a nested Text, so the link gets a full 48 dp tap area. */}
            <Pressable
              onPress={() => Alert.alert('Terms & Conditions', 'The terms are not available yet.')}
              style={styles.textLink}
              hitSlop={14}
              accessibilityRole="link"
            >
              <Text style={[styles.termsText, styles.link]}>Terms & Conditions</Text>
            </Pressable>
          </View>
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
          <Pressable onPress={goToLogin} style={styles.footerLink} hitSlop={16} accessibilityRole="button">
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
    borderColor: colors.checkboxBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxActive: {
    backgroundColor: colors.primaryBlue,
    borderColor: colors.primaryBlue,
  },

  termsLabel: {
    flexShrink: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },

  termsText: {
    color: colors.textPrimary,
    fontSize: 13,
  },

  link: {
    color: colors.link,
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
});
