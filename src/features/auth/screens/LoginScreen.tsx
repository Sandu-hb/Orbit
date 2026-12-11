import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { Controller, useForm } from 'react-hook-form';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { z } from 'zod';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { secureStorage } from '../../../services/secureStorage';
import { useLoginMutation } from '../authApi';
import { setCredentials } from '../authSlice';
import GlowingCard from '../components/GlowingCard';
import OrbitLogo from '../components/OrbitLogo';

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Enter your username'),
  password: z.string().min(1, 'Enter your password'),
});

type LoginForm = z.infer<typeof loginSchema>;

function getErrorMessage(error: unknown): string {
  const { status, data } = error as { status?: unknown; data?: { message?: string } };

  if (status === 'FETCH_ERROR') {
    return 'Cannot reach the server. Check your connection.';
  }

  return data?.message ?? 'Login failed. Please try again.';
}

export default function LoginScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [login, { isLoading, error }] = useLoginMutation();

  const [showPassword, setShowPassword] = useState(false);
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
    <View style={styles.background}>
      {/* Oversized and shifted up so the comet and Earth sit where the design has them. */}
      <Image
        source={require('../../../../assets/images/orbit-login-bg.png')}
        style={[styles.backgroundImage, { top: -height * 0.06, height: height * 1.15 }]}
        resizeMode="cover"
        fadeDuration={0}
      />

      <StatusBar barStyle="light-content" />

        <KeyboardAvoidingView style={styles.flex} behavior="padding">
          <ScrollView
            contentContainerStyle={[
              styles.scrollContent,
              { paddingTop: insets.top, paddingBottom: insets.bottom + 16 },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* In the design the card starts 39% of the way down the screen. */}
            <View
              style={[
                styles.logoContainer,
                {
                  height: Math.max(height * 0.394 - insets.top, 170),
                  paddingBottom: height * 0.045,
                },
              ]}
            >
              <OrbitLogo style={{ width: Math.min(width * 0.66, 390) }} />
            </View>

            <View style={styles.cardContainer}>
              <GlowingCard>
                <Text style={styles.heading}>Welcome Back</Text>
                <Text style={styles.subtitle}>Sign in to continue your journey</Text>

                <Controller
                  control={control}
                  name="username"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <View style={styles.inputRow}>
                      <Ionicons name="person-outline" size={22} color="#FFFFFF" />
                      <TextInput
                        style={styles.input}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder="Username"
                        placeholderTextColor="#8E99C8"
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="username"
                        accessibilityLabel="Username"
                      />
                    </View>
                  )}
                />
                {errors.username && (
                  <Text style={styles.errorText}>{errors.username.message}</Text>
                )}

                <Controller
                  control={control}
                  name="password"
                  render={({ field: { value, onChange, onBlur } }) => (
                    <View style={styles.inputRow}>
                      <Ionicons name="lock-closed-outline" size={22} color="#FFFFFF" />
                      <TextInput
                        style={styles.input}
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        onSubmitEditing={() => onSubmit()}
                        placeholder="Password"
                        placeholderTextColor="#8E99C8"
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="current-password"
                        returnKeyType="go"
                        accessibilityLabel="Password"
                      />
                      <Pressable
                        onPress={() => setShowPassword((shown) => !shown)}
                        hitSlop={12}
                        accessibilityRole="button"
                        accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                      >
                        <Ionicons
                          name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                          size={22}
                          color="#FFFFFF"
                        />
                      </Pressable>
                    </View>
                  )}
                />
                {errors.password && (
                  <Text style={styles.errorText}>{errors.password.message}</Text>
                )}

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
                    onPress={() =>
                      Alert.alert('Forgot Password', 'Password reset is not available yet.')
                    }
                    hitSlop={8}
                    accessibilityRole="button"
                  >
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                  </Pressable>
                </View>

                {error && <Text style={styles.errorText}>{getErrorMessage(error)}</Text>}
                {user && (
                  <Text style={styles.successText}>Signed in as {user.firstName}</Text>
                )}

                <Pressable
                  onPress={() => onSubmit()}
                  disabled={isLoading}
                  accessibilityRole="button"
                  accessibilityLabel="Login"
                  style={({ pressed }) => (pressed || isLoading) && styles.pressed}
                >
                  <LinearGradient
                    colors={['#19B5FF', '#0B4DFF', '#5B2BFF', '#C463FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.button}
                  >
                    {isLoading ? (
                      <ActivityIndicator color="#FFFFFF" />
                    ) : (
                      <>
                        <Text style={styles.buttonText}>Login</Text>
                        
                      </>
                    )}
                  </LinearGradient>
                </Pressable>
              </GlowingCard>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#020817',
  },

  backgroundImage: {
    position: 'absolute',
    left: 0,
    width: '100%',
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: '6.5%',
  },

  logoContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  cardContainer: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },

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

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    height: 46,
    paddingHorizontal: 22,
    marginBottom: 14,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#34429A',
    backgroundColor: '#091330',
  },

  input: {
    flex: 1,
    height: '100%',
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 0,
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

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: 'rgba(190, 160, 255, 0.45)',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },

  buttonArrow: {
    position: 'absolute',
    right: 22,
  },

  pressed: {
    opacity: 0.7,
  },
});
