import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowLeft } from 'lucide-react-native';
import { login as apiLogin } from '@/lib/auth';

export default function Login() {
  const router = useRouter();
  const { colors } = useTheme();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async () => {
    try {
      await apiLogin({ email: formData.email, password: formData.password });
      router.push('/(tabs)/home');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.accent }]}>Welcome Back</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Login to your account
        </Text>

        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="your.email@domain.com"
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            keyboardType="email-address"
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChangeText={(text) => setFormData({ ...formData, password: text })}
            secureTextEntry
          />

          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View style={[
                styles.checkbox,
                {
                  backgroundColor: rememberMe ? colors.accent : 'transparent',
                  borderColor: colors.accent,
                }
              ]}>
                {rememberMe && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={[styles.rememberText, { color: colors.textMuted }]}>
                Remember me
              </Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={[styles.forgotText, { color: colors.accent }]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Button
          title="Login"
          onPress={handleLogin}
          size="large"
          style={styles.loginButton}
        />

        <TouchableOpacity
          onPress={() => router.push('/onboarding/signup')}
          style={styles.signupLink}
        >
          <Text style={[styles.signupText, { color: colors.textMuted }]}>
            Don't have an account?{' '}
            <Text style={{ color: colors.accent }}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    // No additional styles needed
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginBottom: 40,
  },
  form: {
    marginBottom: 32,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  rememberText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  forgotText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  loginButton: {
    width: '100%',
    marginBottom: 24,
  },
  signupLink: {
    alignItems: 'center',
  },
  signupText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
});