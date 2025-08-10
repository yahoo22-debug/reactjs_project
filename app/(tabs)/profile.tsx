import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Settings, Bell, Shield, Heart, Phone, Mail, MapPin, TrendingUp, Award, Calendar, Lock, CircleHelp as HelpCircle, LogOut } from 'lucide-react-native';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [anonymousMode, setAnonymousMode] = useState(true);

  const emergencyContacts = [
    { name: 'National Suicide Prevention Lifeline', number: '988', type: 'crisis' },
    { name: 'Crisis Text Line', number: 'Text HOME to 741741', type: 'text' },
    { name: 'Campus Counseling Center', number: '(555) 123-4567', type: 'local' }
  ];

  const achievements = [
    { title: '7-Day Streak', description: 'Tracked mood for a week', earned: true },
    { title: 'Self-Care Champion', description: 'Used relaxation tools 10 times', earned: true },
    { title: 'Community Helper', description: 'Sent support to 5 peers', earned: false },
    { title: 'Mindful Month', description: 'Track mood for 30 days', earned: false }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.headerContent}>
          <View style={styles.profileInfo}>
            <View style={styles.avatar}>
              <User color="#FFFFFF" size={32} />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Alex Student</Text>
              <Text style={styles.userStatus}>Junior • Psychology Major</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Wellness Stats */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <TrendingUp color="#10B981" size={20} />
            <Text style={styles.cardTitle}>Your Wellness Journey</Text>
          </View>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Calendar color="#3B82F6" size={24} />
              <Text style={styles.statNumber}>14</Text>
              <Text style={styles.statLabel}>Days Tracked</Text>
            </View>
            <View style={styles.statCard}>
              <Heart color="#E91E63" size={24} />
              <Text style={styles.statNumber}>3.8</Text>
              <Text style={styles.statLabel}>Avg Mood</Text>
            </View>
            <View style={styles.statCard}>
              <Award color="#F59E0B" size={24} />
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Achievements</Text>
            </View>
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={[styles.card, styles.emergencyCard]}>
          <View style={styles.cardHeader}>
            <Phone color="#E74C3C" size={20} />
            <Text style={[styles.cardTitle, styles.emergencyTitle]}>Emergency Support</Text>
          </View>
          
          {emergencyContacts.map((contact, index) => (
            <TouchableOpacity key={index} style={styles.contactItem}>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactNumber}>{contact.number}</Text>
              </View>
              <Phone color="#E74C3C" size={20} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Achievements */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Award color="#F59E0B" size={20} />
            <Text style={styles.cardTitle}>Achievements</Text>
          </View>
          
          <View style={styles.achievementsList}>
            {achievements.map((achievement, index) => (
              <View 
                key={index} 
                style={[
                  styles.achievementItem,
                  !achievement.earned && styles.unearned
                ]}>
                <View style={[
                  styles.achievementBadge,
                  achievement.earned && styles.earnedBadge
                ]}>
                  <Award 
                    color={achievement.earned ? '#F59E0B' : '#D1D5DB'} 
                    size={20} 
                  />
                </View>
                <View style={styles.achievementContent}>
                  <Text style={[
                    styles.achievementTitle,
                    !achievement.earned && styles.unearnedText
                  ]}>
                    {achievement.title}
                  </Text>
                  <Text style={[
                    styles.achievementDescription,
                    !achievement.earned && styles.unearnedText
                  ]}>
                    {achievement.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Settings color="#6B7280" size={20} />
            <Text style={styles.cardTitle}>Settings</Text>
          </View>
          
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Bell color="#6B7280" size={20} />
                <Text style={styles.settingLabel}>Daily Reminders</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#E5E7EB', true: '#6B73FF40' }}
                thumbColor={notificationsEnabled ? '#6B73FF' : '#9CA3AF'}
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Shield color="#6B7280" size={20} />
                <Text style={styles.settingLabel}>Anonymous Mode</Text>
              </View>
              <Switch
                value={anonymousMode}
                onValueChange={setAnonymousMode}
                trackColor={{ false: '#E5E7EB', true: '#6B73FF40' }}
                thumbColor={anonymousMode ? '#6B73FF' : '#9CA3AF'}
              />
            </View>
            
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Lock color="#6B7280" size={20} />
                <Text style={styles.settingLabel}>Privacy Settings</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <HelpCircle color="#6B7280" size={20} />
                <Text style={styles.settingLabel}>Help & Support</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.settingItem, styles.logoutItem]}>
              <View style={styles.settingInfo}>
                <LogOut color="#E74C3C" size={20} />
                <Text style={[styles.settingLabel, styles.logoutText]}>Sign Out</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    marginTop: 10,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userStatus: {
    fontSize: 14,
    color: '#E8E9FF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  emergencyCard: {
    backgroundColor: '#FEF2F2',
    borderLeftWidth: 4,
    borderLeftColor: '#E74C3C',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  emergencyTitle: {
    color: '#DC2626',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FCE7E7',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#DC2626',
    marginBottom: 2,
  },
  contactNumber: {
    fontSize: 13,
    color: '#7F1D1D',
  },
  achievementsList: {
    gap: 12,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    gap: 12,
  },
  unearned: {
    opacity: 0.6,
  },
  achievementBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  earnedBadge: {
    backgroundColor: '#FEF3C7',
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  unearnedText: {
    color: '#9CA3AF',
  },
  settingsList: {
    gap: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  logoutItem: {
    marginTop: 8,
  },
  logoutText: {
    color: '#E74C3C',
  },
});