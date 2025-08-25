import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useI18n } from '@/contexts/I18n';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { ArrowLeft } from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { language, setLanguage } = useLanguage();
  const t = useI18n();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{t('settings')}</Text>
      </View>

      <View style={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{t('language').toUpperCase()}</Text>
        <View style={styles.languageContainer}>
          <LanguageSelector
            selectedLanguage={language}
            onLanguageSelect={(code) => setLanguage(code as any)}
          />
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
    letterSpacing: 1,
    marginBottom: 12,
  },
  languageContainer: {
    flex: 1,
  },
});


