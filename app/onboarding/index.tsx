import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';

export default function OnboardingWelcome() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.accent }]}>Aidly</Text>
        <Text style={[styles.subtitle, { color: colors.text }]}>
          AI-Powered Healthcare Assistant
        </Text>
        <Text style={[styles.description, { color: colors.textMuted }]}>
          Get personalized health insights, symptom analysis, and expert guidance powered by advanced AI technology.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Create Account"
          onPress={() => router.push('/onboarding/signup')}
          size="large"
          style={styles.primaryButton}
        />
        <Button
          title="Sign In"
          onPress={() => router.push('/onboarding/login')}
          variant="outline"
          size="large"
          style={styles.secondaryButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 50,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 64,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 300,
  },
  buttonContainer: {
    gap: 16,
  },
  primaryButton: {
    width: '100%',
  },
  secondaryButton: {
    width: '100%',
  },
});