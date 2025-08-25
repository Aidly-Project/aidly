import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Mic, MessageCircle, Camera, Activity, Calendar, Bell } from 'lucide-react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.text }]}>Welcome back</Text>
        </View>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: colors.card, borderColor: colors.border }]}> 
          <Bell size={18} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(tabs)')}
          activeOpacity={0.8}
        >
          <Mic size={24} color={colors.accent} />
          <Text style={[styles.quickTitle, { color: colors.text }]}>Voice AI</Text>
          <Text style={[styles.quickDesc, { color: colors.textMuted }]}>Ask health questions hands-free</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(tabs)/chat')}
          activeOpacity={0.8}
        >
          <MessageCircle size={24} color={colors.accent} />
          <Text style={[styles.quickTitle, { color: colors.text }]}>Chat</Text>
          <Text style={[styles.quickDesc, { color: colors.textMuted }]}>Get advice from Aidly via text</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(tabs)/symptom')}
          activeOpacity={0.8}
        >
          <Camera size={24} color={colors.accent} />
          <Text style={[styles.quickTitle, { color: colors.text }]}>Analyze</Text>
          <Text style={[styles.quickDesc, { color: colors.textMuted }]}>Scan symptoms with the camera</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Today</Text>
        <View style={styles.cardsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
            <Activity size={20} color={colors.accent} />
            <Text style={[styles.statValue, { color: colors.text }]}>Good</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Wellbeing</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
            <Calendar size={20} color={colors.accent} />
            <Text style={[styles.statValue, { color: colors.text }]}>3</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Reminders</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Get Started</Text>
        <View style={styles.actionsRow}>
          <Button title="Start a Voice Session" onPress={() => router.push('/(tabs)/voice')} size="large" style={{ flex: 1 }} />
          <View style={{ width: 12 }} />
          <Button title="Open Chat" onPress={() => router.push('/(tabs)/chat')} variant="secondary" size="large" style={{ flex: 1 }} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
  },
  quickCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  quickTitle: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
  },
  quickDesc: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
    marginBottom: 12,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'flex-start',
    gap: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'Inter-Bold',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});


