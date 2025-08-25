import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { AnimatedMicrophone } from '@/components/ui/AnimatedMicrophone';
import { ArrowLeft } from 'lucide-react-native';

export default function VoicePermission() {
  const router = useRouter();
  const { colors } = useTheme();
  const [isAnimating, setIsAnimating] = useState(true);

  const handleContinue = () => {
    router.push('/(tabs)/voice');
  };

  const handleSkip = () => {
    router.push('/(tabs)/home');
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
        <Text style={[styles.title, { color: colors.text }]}>Voice AI</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Speak and Get content directly from our powerful AI, and not just text, voice conversations in real-time to be more like human to human feeling just like being connected to your doctor or nurse.
        </Text>

        <View style={styles.microphoneContainer}>
          <AnimatedMicrophone isActive={isAnimating} size={120} />
        </View>

        <Text style={[styles.description, { color: colors.textMuted }]}>
          Chat with Aidly by 24/7 through voice interaction. Get instant responses to your health-related questions.
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            title="Enable Voice"
            onPress={handleContinue}
            size="large"
            style={styles.enableButton}
          />
          
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <Text style={[styles.skipText, { color: colors.accent }]}>Skip</Text>
          </TouchableOpacity>
        </View>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
    maxWidth: 320,
  },
  microphoneContainer: {
    marginBottom: 48,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 48,
    maxWidth: 280,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  enableButton: {
    width: '100%',
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'Inter-Medium',
  },
});