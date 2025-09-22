import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowLeft, Gift, Copy } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { apiFetch } from '@/lib/api';

export default function InviteFriends() {
  const router = useRouter();
  const { colors } = useTheme();
  const [friendEmail, setFriendEmail] = useState('');
  const referralCode = 'AIDLY123456';

  const handleInvite = async () => {
    if (friendEmail.trim() === '') return;
    try {
      await apiFetch('/api/health/ping'); // placeholder call
      setFriendEmail('');
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join me on Aidly - Your AI Healthcare Assistant! Use my referral code: ${referralCode}`,
        title: 'Aidly - AI Healthcare Assistant',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const copyReferralCode = () => {
    // TODO: Implement clipboard copy
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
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
        <Text style={[styles.title, { color: colors.text }]}>Invite Friends</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={[styles.giftBox, { backgroundColor: colors.accent }]}>
            <Gift size={40} color="#ffffff" />
          </View>
        </View>

        <Text style={[styles.subtitle, { color: colors.text }]}>
          Refer A Friend
        </Text>
        
        <Text style={[styles.description, { color: colors.textMuted }]}>
          Share your referral code. Get $5 for each family
        </Text>

        <View style={[styles.referralCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.referralLabel, { color: colors.textMuted }]}>
            Your Referral Code
          </Text>
          <View style={styles.referralCodeContainer}>
            <Text style={[styles.referralCode, { color: colors.accent }]}>
              {referralCode}
            </Text>
            <TouchableOpacity onPress={copyReferralCode} style={styles.copyButton}>
              <Copy size={16} color={colors.accent} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inviteForm}>
          <Input
            placeholder="Enter friend's email"
            value={friendEmail}
            onChangeText={setFriendEmail}
            keyboardType="email-address"
            style={styles.emailInput}
          />
          
          <Button
            title="Send Invitation"
            onPress={handleInvite}
            size="large"
            style={styles.inviteButton}
          />
        </View>

        <Button
          title="Share Referral Code"
          onPress={handleShare}
          variant="outline"
          size="large"
          style={styles.shareButton}
        />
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
  title: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Inter-Medium',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  iconContainer: {
    marginTop: 40,
    marginBottom: 32,
  },
  giftBox: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 32,
  },
  referralCard: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 32,
  },
  referralLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginBottom: 8,
  },
  referralCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  referralCode: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Inter-Bold',
  },
  copyButton: {
    padding: 4,
  },
  inviteForm: {
    width: '100%',
    marginBottom: 16,
  },
  emailInput: {
    marginBottom: 16,
  },
  inviteButton: {
    width: '100%',
  },
  shareButton: {
    width: '100%',
  },
});