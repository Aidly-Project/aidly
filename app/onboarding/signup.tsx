import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowLeft } from 'lucide-react-native';
import { signup as apiSignup } from '@/lib/auth';

export default function SignUp() {
  const router = useRouter();
  const { colors } = useTheme();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');

  const handleSignUp = async () => {
    try {
      setError('');
      if (formData.password !== formData.confirmPassword){
      setError('Passwords do not match');
      return;
      }
      if (!agreeTerms) {
        setError('Please agree to the terms and conditions');
        return;
      }
      await apiSignup({ fullName: formData.fullName, email: formData.email, username: formData.username, password: formData.password });
      router.push('/onboarding/language');
    } catch (e: any) {
      setError(e.message || 'Signup failed. Please try again.');
      console.error('Signup error:', e);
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
        <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.subtitle, { color: colors.accent }]}>
          AI Meets Healthcare
        </Text>
        <Text style={[styles.description, { color: colors.textMuted }]}>
          Create your account
        </Text>

        <View style={styles.form}>
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChangeText={(text) => setFormData({ ...formData, fullName: text })}
          />

          <Input
            label="Email"
            placeholder="your.email@domain.com"
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            keyboardType="email-address"
          />

          <Input
            label="Username"
            placeholder="Choose a username"
            value={formData.username}
            onChangeText={(text) => setFormData({ ...formData, username: text })}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChangeText={(text) => setFormData({ ...formData, password: text })}
            secureTextEntry
          />

          <Input
            label="Confirm Password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setAgreeTerms(!agreeTerms)}
          >
            <View style={[
              styles.checkbox,
              {
                backgroundColor: agreeTerms ? colors.accent : 'transparent',
                borderColor: colors.accent,
              }
            ]}>
              {agreeTerms && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={[styles.termsText, { color: colors.textMuted }]}>
              I agree to the Terms & Conditions
            </Text>
          </TouchableOpacity>
        </View>

        <Button
          title="Sign Up"
          onPress={handleSignUp}
          size="large"
          style={styles.signUpButton}
        />

        <TouchableOpacity
          onPress={() => router.push('/onboarding/login')}
          style={styles.loginLink}
        >
          <Text style={[styles.loginText, { color: colors.textMuted }]}>
            Already have an account?{' '}
            <Text style={{ color: colors.accent }}>Sign In</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  subtitle: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginBottom: 32,
  },
  form: {
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  termsText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  signUpButton: {
    width: '100%',
    marginBottom: 24,
  },
  loginLink: {
    alignItems: 'center',
    paddingBottom: 24,
  },
  loginText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
});