import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { User, Settings, Heart, Shield, Users, CircleHelp as HelpCircle, LogOut, ChevronRight, Moon, Sun, Smartphone, Globe } from 'lucide-react-native';

interface ProfileItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
}

function ProfileItem({ icon, title, subtitle, onPress, showChevron = true }: ProfileItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.profileItem, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.itemLeft}>
        <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
          {icon}
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.itemTitle, { color: colors.text }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.itemSubtitle, { color: colors.textMuted }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {showChevron && <ChevronRight size={20} color={colors.textMuted} />}
    </TouchableOpacity>
  );
}

export default function ProfileTab() {
  const router = useRouter();
  const { colors, theme, setTheme } = useTheme();

  const handleThemeChange = () => {
    const nextTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark';
    setTheme(nextTheme);
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'dark':
        return <Moon size={20} color={colors.accent} />;
      case 'light':
        return <Sun size={20} color={colors.accent} />;
      default:
        return <Smartphone size={20} color={colors.accent} />;
    }
  };

  const getThemeText = () => {
    switch (theme) {
      case 'dark':
        return 'Dark Mode';
      case 'light':
        return 'Light Mode';
      default:
        return 'System';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.userCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={styles.avatarText}>TH</Text>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>Tony Hillson</Text>
          <Text style={[styles.userEmail, { color: colors.textMuted }]}>
            tony.hillson@email.com
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            PREFERENCES
          </Text>
          
          <ProfileItem
            icon={getThemeIcon()}
            title="Theme"
            subtitle={getThemeText()}
            onPress={handleThemeChange}
          />

          <ProfileItem
            icon={<Globe size={20} color={colors.accent} />}
            title="Language"
            subtitle="Change app language"
            onPress={() => router.push('/onboarding/language')}
          />
          
          <ProfileItem
            icon={<Settings size={20} color={colors.accent} />}
            title="Account Information"
            subtitle="Manage your account"
            onPress={() => router.push('/profile/edit-info')}
          />
          
          <ProfileItem
            icon={<Shield size={20} color={colors.accent} />}
            title="Privacy Settings"
            subtitle="Control your privacy"
            onPress={() => {}}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            SOCIAL
          </Text>
          
          <ProfileItem
            icon={<Users size={20} color={colors.accent} />}
            title="Invite Friends"
            subtitle="Share Aidly with others"
            onPress={() => router.push('/profile/invite')}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            SUPPORT
          </Text>
          
          <ProfileItem
            icon={<HelpCircle size={20} color={colors.accent} />}
            title="Help & Support"
            subtitle="Get help and support"
            onPress={() => {}}
          />
          
          <ProfileItem
            icon={<Heart size={20} color={colors.accent} />}
            title="Customer Support"
            subtitle="Contact our team"
            onPress={() => {}}
          />
        </View>

        <TouchableOpacity
          style={[styles.logoutButton, { borderColor: colors.accent }]}
          onPress={() => router.replace('/onboarding')}
        >
          <LogOut size={20} color={colors.accent} />
          <Text style={[styles.logoutText, { color: colors.accent }]}>Logout</Text>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  userCard: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
    letterSpacing: 1,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'Inter-Medium',
  },
  itemSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginTop: 16,
    marginBottom: 32,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
  },
});