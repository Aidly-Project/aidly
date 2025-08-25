import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { AnimatedMicrophone } from '@/components/ui/AnimatedMicrophone';
import { Mic, MicOff, Pause, Play } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type VoiceState = 'idle' | 'listening' | 'speaking' | 'thinking';

export default function VoiceTab() {
  const { colors } = useTheme();
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');

  const handleMicPress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    switch (voiceState) {
      case 'idle':
        setVoiceState('listening');
        // Simulate voice recognition
        setTimeout(() => {
          setVoiceState('thinking');
          setTimeout(() => {
            setVoiceState('speaking');
            setTimeout(() => {
              setVoiceState('idle');
            }, 3000);
          }, 2000);
        }, 3000);
        break;
      case 'listening':
        setVoiceState('idle');
        break;
      case 'speaking':
        setVoiceState('idle');
        break;
      default:
        setVoiceState('idle');
    }
  };

  const getStateText = () => {
    switch (voiceState) {
      case 'listening':
        return 'Listening...';
      case 'thinking':
        return 'Thinking...';
      case 'speaking':
        return 'Aidly is speaking...';
      default:
        return 'Tap to Speak';
    }
  };

  const getDescription = () => {
    switch (voiceState) {
      case 'listening':
        return 'Speak clearly about your health concerns';
      case 'thinking':
        return 'Processing your request...';
      case 'speaking':
        return "Listen to Aidly's response";
      default:
        return 'Ask about symptoms, medications, or general health questions';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.accent }]}>Voice AI</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.microphoneContainer}>
          <TouchableOpacity
            onPress={handleMicPress}
            activeOpacity={0.8}
            disabled={voiceState === 'thinking'}
          >
            <AnimatedMicrophone 
              isActive={voiceState === 'listening' || voiceState === 'speaking'} 
              size={140}
            />
          </TouchableOpacity>
        </View>

        <Text style={[styles.stateText, { color: colors.text }]}>
          {getStateText()}
        </Text>
        
        <Text style={[styles.description, { color: colors.textMuted }]}>
          {getDescription()}
        </Text>

        {voiceState === 'speaking' && (
          <View style={styles.controlButtons}>
            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => setVoiceState('idle')}
            >
              <Pause size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => setVoiceState('idle')}
            >
              <MicOff size={20} color={colors.text} />
            </TouchableOpacity>
          </View>
        )}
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
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  microphoneContainer: {
    marginBottom: 48,
  },
  stateText: {
    fontSize: 24,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 300,
    marginBottom: 32,
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});



