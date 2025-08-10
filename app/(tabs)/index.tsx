import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, TrendingUp, MessageCircle, Heart, CircleAlert as AlertCircle, Activity, Smile, Moon } from 'lucide-react-native';

export default function HomeScreen() {
  const [currentMood, setCurrentMood] = useState('😊');
  
  const moodOptions = ['😭', '😔', '😐', '😊', '😄'];
  const moodLabels = ['Very Low', 'Low', 'Neutral', 'Good', 'Great'];

  const quickActions = [
    { icon: Calendar, label: 'Daily Check-in', color: '#6B73FF' },
    { icon: MessageCircle, label: 'Peer Chat', color: '#4ECDC4' },
    { icon: Moon, label: 'Relaxation', color: '#9B59B6' },
    { icon: Activity, label: 'Progress', color: '#E74C3C' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6B73FF', '#9B59B6']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Good morning, Alex</Text>
          <Text style={styles.subtitle}>How are you feeling today?</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Mood Quick Select */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Mood Check</Text>
          <View style={styles.moodSelector}>
            {moodOptions.map((mood, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.moodOption,
                  currentMood === mood && styles.selectedMood
                ]}
                onPress={() => setCurrentMood(mood)}>
                <Text style={styles.moodEmoji}>{mood}</Text>
                <Text style={styles.moodLabel}>{moodLabels[index]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Insight */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <TrendingUp color="#6B73FF" size={20} />
            <Text style={styles.cardTitle}>Today's Insight</Text>
          </View>
          <Text style={styles.insightText}>
            You've been consistently tracking your mood for 7 days! 
            Your overall trend shows improvement in the evenings.
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionItem}>
                <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                  <action.icon color={action.color} size={24} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Emergency Support */}
        <TouchableOpacity style={styles.emergencyCard}>
          <View style={styles.emergencyContent}>
            <AlertCircle color="#E74C3C" size={24} />
            <View style={styles.emergencyText}>
              <Text style={styles.emergencyTitle}>Need Immediate Help?</Text>
              <Text style={styles.emergencySubtitle}>24/7 Crisis Support Available</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Daily Quote */}
        <View style={[styles.card, styles.quoteCard]}>
          <Heart color="#E91E63" size={20} />
          <Text style={styles.quote}>
            "You are braver than you believe, stronger than you seem, 
            and smarter than you think."
          </Text>
          <Text style={styles.quoteAuthor}>- A.A. Milne</Text>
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
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8E9FF',
    fontWeight: '400',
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  moodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  moodOption: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    minWidth: 60,
  },
  selectedMood: {
    backgroundColor: '#6B73FF20',
    transform: [{ scale: 1.1 }],
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
  },
  insightText: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  actionItem: {
    flex: 0.48,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  emergencyCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#E74C3C',
  },
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emergencyText: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    marginBottom: 2,
  },
  emergencySubtitle: {
    fontSize: 14,
    color: '#7F1D1D',
  },
  quoteCard: {
    backgroundColor: '#FDF2F8',
    alignItems: 'center',
    textAlign: 'center',
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#831843',
    textAlign: 'center',
    lineHeight: 24,
    marginVertical: 12,
  },
  quoteAuthor: {
    fontSize: 14,
    color: '#BE185D',
    fontWeight: '500',
  },
});