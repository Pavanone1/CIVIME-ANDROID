import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import GoogleLogo from '../components/GoogleLogo';
import RoleHeroArtwork from '../components/RoleHeroArtwork';
import { LOGIN_ROLES } from '../constants/loginThemes';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOP_SAFE_INSET =
  Platform.OS === 'android' ? (RNStatusBar.currentHeight || 28) + 8 : 50;

export default function LoginScreen({
  initialRole = 'engineer',
  onRoleChange,
  onBack,
  onLoginSuccess,
  onGoogleLogin,
  onForgotPassword,
  onRegisterPress,
}) {
  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const config = LOGIN_ROLES[role] || LOGIN_ROLES.engineer;

  const selectRole = (nextRole) => {
    if (nextRole === role) return;
    setRole(nextRole);
    setErrors({});
    setFocusedField(null);
    if (onRoleChange) onRoleChange(nextRole);
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const payload = {
        role: config.key,
        email: email.trim(),
        password,
        rememberMe,
      };
      if (onLoginSuccess) {
        await onLoginSuccess(payload);
      } else {
        Alert.alert(
          `${config.titlePrefix} Login`,
          `Signed in as ${payload.email} (Remember Me: ${rememberMe ? 'On' : 'Off'})`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGooglePress = () => {
    if (onGoogleLogin) {
      onGoogleLogin(config.key);
    } else {
      Alert.alert('Google Sign-In', `Continue with Google as ${config.titlePrefix}`);
    }
  };

  const handleForgotPress = () => {
    if (onForgotPassword) {
      onForgotPassword(config.key);
    } else {
      Alert.alert('Forgot Password', `Reset password for ${config.portalLabel}.`);
    }
  };

  const handleRegisterPress = () => {
    if (onRegisterPress) {
      onRegisterPress(config.key);
    } else {
      Alert.alert('Register', `Navigate to ${config.titlePrefix} registration.`);
    }
  };

  const handleBackPress = () => {
    if (onBack) {
      onBack();
    } else {
      selectRole(role === 'engineer' ? 'customer' : 'engineer');
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: config.heroBgColor }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Full-Bleed Role Hero Header */}
          <View
            style={[
              styles.hero,
              {
                backgroundColor: config.heroBgColor,
                paddingTop: TOP_SAFE_INSET,
              },
            ]}
          >
            <RoleHeroArtwork role={config.key} />

            {/* Top Bar: Back Button + Role Label */}
            <View style={styles.heroTopBar}>
              <Pressable
                onPress={handleBackPress}
                style={({ pressed }) => [
                  styles.backButton,
                  {
                    backgroundColor: config.heroBackBg,
                    borderColor: config.heroBackBorder,
                  },
                  pressed && styles.pressedOpacity,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Go back"
                hitSlop={8}
              >
                <Ionicons
                  name="arrow-back"
                  size={18}
                  color={config.heroBackIconColor}
                />
              </Pressable>

              <View style={styles.portalBadge}>
                <MaterialCommunityIcons
                  name={config.portalIconName}
                  size={16}
                  color={config.heroBadgeTextColor}
                />
                <Text
                  style={[
                    styles.portalBadgeText,
                    { color: config.heroBadgeTextColor },
                  ]}
                >
                  {config.portalShortLabel}
                </Text>
              </View>
            </View>

            {/* Centered Role Visual */}
            <View style={styles.heroVisualWrap}>
              {config.heroFrameVariant === 'arch' ? (
                <View
                  style={[
                    styles.engineerArchFrame,
                    {
                      backgroundColor: config.heroFrameBg,
                      borderColor: config.heroFrameBorder,
                    },
                  ]}
                >
                  <Image
                    source={config.heroImage}
                    resizeMode={config.heroImageResizeMode}
                    style={styles.engineerArchImage}
                  />
                </View>
              ) : (
                <Image
                  source={config.heroImage}
                  resizeMode={config.heroImageResizeMode}
                  style={styles.customerSeamlessImage}
                />
              )}
            </View>
          </View>

          {/* Rounded Bottom Sheet Surface */}
          <View
            style={[
              styles.sheet,
              config.key === 'customer' && styles.sheetLightBorder,
            ]}
          >
            <View style={styles.sheetHandle} />

            {/* Comfortable Role Switcher Pills */}
            <View style={styles.roleSwitcher}>
              {['customer', 'engineer'].map((roleKey) => {
                const item = LOGIN_ROLES[roleKey];
                const isActive = role === roleKey;
                return (
                  <Pressable
                    key={roleKey}
                    onPress={() => selectRole(roleKey)}
                    style={({ pressed }) => [
                      styles.roleTab,
                      isActive && [
                        styles.roleTabActive,
                        { backgroundColor: item.primaryButtonBg },
                      ],
                      pressed && !isActive && styles.roleTabPressed,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    accessibilityLabel={`Switch to ${item.portalShortLabel} Login`}
                  >
                    <MaterialCommunityIcons
                      name={item.portalIconName}
                      size={17}
                      color={isActive ? '#FFFFFF' : '#4B5563'}
                    />
                    <Text
                      style={[
                        styles.roleTabText,
                        isActive && styles.roleTabTextActive,
                      ]}
                    >
                      {item.portalShortLabel}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Title & Subtitle */}
            <View style={styles.titleBlock}>
              <Text style={styles.title}>
                {config.titlePrefix}{' '}
                <Text style={[styles.titleAccent, { color: config.accentColor }]}>
                  {config.titleAccent}
                </Text>
              </Text>
              <Text style={styles.subtitle}>{config.subtitle}</Text>
            </View>

            {/* Email Field */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{config.emailLabel}</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'email' && {
                    borderColor: config.accentColor,
                  },
                  errors.email && styles.inputErrorBorder,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color="#9CA3AF"
                  style={styles.leadingIcon}
                />
                <TextInput
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                  }}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder={config.emailPlaceholder}
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="next"
                  style={styles.input}
                />
              </View>
              {errors.email ? (
                <Text style={styles.errorText}>{errors.email}</Text>
              ) : null}
            </View>

            {/* Password Field */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Password</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'password' && {
                    borderColor: config.accentColor,
                  },
                  errors.password && styles.inputErrorBorder,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color="#9CA3AF"
                  style={styles.leadingIcon}
                />
                <TextInput
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: null }));
                    }
                  }}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password"
                  textContentType="password"
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  style={styles.input}
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeButton}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={19}
                    color="#6B7280"
                  />
                </Pressable>
              </View>
              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            {/* Remember Me & Forgot Password */}
            <View style={styles.optionsRow}>
              <Pressable
                onPress={() => setRememberMe((prev) => !prev)}
                style={styles.rememberMeRow}
                hitSlop={6}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: rememberMe }}
              >
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && {
                      borderColor: config.checkboxColor,
                      backgroundColor: config.checkboxColor,
                    },
                  ]}
                >
                  {rememberMe ? (
                    <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                  ) : null}
                </View>
                <Text style={styles.rememberMeText}>Remember Me</Text>
              </Pressable>

              <Pressable
                onPress={handleForgotPress}
                hitSlop={6}
                style={({ pressed }) => [pressed && styles.pressedOpacity]}
              >
                <Text style={[styles.forgotText, { color: config.forgotColor }]}>
                  Forgot Password?
                </Text>
              </Pressable>
            </View>

            {/* Primary CTA Button */}
            <Pressable
              onPress={handleLogin}
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.primaryButton,
                { backgroundColor: config.primaryButtonBg },
                pressed && styles.primaryButtonPressed,
                isSubmitting && styles.buttonDisabled,
              ]}
              accessibilityRole="button"
              accessibilityLabel={config.loginButtonLabel}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <View style={styles.primaryButtonContent}>
                  <Text style={styles.primaryButtonText}>
                    {config.loginButtonLabel}
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color="#FFFFFF"
                    style={styles.primaryButtonIcon}
                  />
                </View>
              )}
            </Pressable>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Google OAuth Button */}
            <Pressable
              onPress={handleGooglePress}
              style={({ pressed }) => [
                styles.googleButton,
                pressed && styles.googleButtonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={config.googleButtonLabel}
            >
              <GoogleLogo size={18} />
              <Text style={styles.googleButtonText}>
                {config.googleButtonLabel}
              </Text>
            </Pressable>

            {/* Footer Register Link */}
            <View style={styles.footer}>
              <View style={styles.footerLine}>
                <Text style={styles.footerMutedText}>
                  {config.registerPrompt}{' '}
                </Text>
                <Pressable
                  onPress={handleRegisterPress}
                  hitSlop={6}
                  style={({ pressed }) => [pressed && styles.pressedOpacity]}
                >
                  <Text
                    style={[
                      styles.registerLink,
                      { color: config.linkColor },
                    ]}
                  >
                    Register now
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#FCFBF9',
  },
  hero: {
    height: 288,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  heroTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    zIndex: 2,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  portalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  portalBadgeText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  heroVisualWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  engineerArchFrame: {
    width: 170,
    height: 204,
    borderTopLeftRadius: 85,
    borderTopRightRadius: 85,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 5,
  },
  engineerArchImage: {
    width: 146,
    height: 175,
  },
  customerSeamlessImage: {
    width: 314,
    height: 185,
    marginBottom: 16,
  },
  sheet: {
    flex: 1,
    marginTop: -18,
    backgroundColor: '#FCFBF9',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  sheetLightBorder: {
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#EFE6DC',
    shadowColor: '#9A3412',
    shadowOpacity: 0.06,
  },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6D3CD',
    alignSelf: 'center',
    marginBottom: 18,
  },
  roleSwitcher: {
    flexDirection: 'row',
    backgroundColor: '#EFECE6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
    gap: 4,
  },
  roleTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: 9,
    gap: 6,
    paddingHorizontal: 8,
  },
  roleTabActive: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 2,
  },
  roleTabPressed: {
    backgroundColor: '#E5E1D9',
  },
  roleTabText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#4B5563',
  },
  roleTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  titleBlock: {
    marginBottom: 18,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.3,
    marginBottom: 5,
  },
  titleAccent: {
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#6B7280',
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E0DB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 13,
  },
  inputErrorBorder: {
    borderColor: '#DC2626',
  },
  leadingIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    color: '#111827',
    paddingVertical: 0,
  },
  eyeButton: {
    paddingLeft: 8,
    paddingVertical: 4,
  },
  errorText: {
    marginTop: 5,
    fontSize: 12,
    color: '#DC2626',
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: 18,
  },
  rememberMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  rememberMeText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  forgotText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  primaryButton: {
    height: 50,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryButtonPressed: {
    opacity: 0.9,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  primaryButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  primaryButtonIcon: {
    marginLeft: 8,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E2DC',
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E0DB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    gap: 10,
  },
  googleButtonPressed: {
    backgroundColor: '#F5F4F1',
  },
  googleButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  footer: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ECE9E3',
    alignItems: 'center',
  },
  footerLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerMutedText: {
    fontSize: 13,
    color: '#6B7280',
  },
  registerLink: {
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  pressedOpacity: {
    opacity: 0.7,
  },
});
