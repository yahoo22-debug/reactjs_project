import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, TrendingUp, CirclePlus as PlusCircle, BookOpen, Save, ChartBar as BarChart3, Heart } from 'lucide-react-native';

interface MoodEntry {
  id: string;
  mood: number;
  emoji: string;
  note: string;
  date: string;
  time: string;
}

export default function MoodScreen() {
  const [selectedMood, setSelectedMood] = useState<number>(3);
  const [moodNote, setMoodNote] = useState('');
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  
  const moodOptions = [
    { emoji: '😭', label: 'Very Low', value: 1, color: '#E74C3C' },
    { emoji: '😔', label: 'Low', value: 2, color: '#F39C12' },
    { emoji: '😐', label: 'Neutral', value: 3, color: '#95A5A6' },
    { emoji: '😊', label: 'Good', value: 4, color: '#27AE60' },
    { emoji: '😄', label: 'Great', value: 5, color: '#2ECC71' },
  ];

  const prompts = [
    "What's one thing that made you smile today?",
    "How did you handle stress today?",
    "What are you grateful for right now?",
    "What emotion dominated your day?",
    "What would help you feel better tomorrow?"
  ];

  const [currentPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);

  const saveMoodEntry = () => {
    const selectedMoodData = moodOptions.find(m => m.value === selectedMood)!;
    const now = new Date();
    
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      mood: selectedMood,
      emoji: selectedMoodData.emoji,
      note: moodNote,
      date: now.toDateString(),
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMoodEntries(prev => [newEntry, ...prev]);
    setMoodNote('');
    setSelectedMood(3);
  };

  const getAverageMood = () => {
    if (moodEntries.length === 0) return 0;
    const sum = moodEntries.reduce((acc, entry) => acc + entry.mood, 0);
    return (sum / moodEntries.length).toFixed(1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#4ECDC4', '#44A08D']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Mood Tracker</Text>
          <Text style={styles.headerSubtitle}>Track your emotional journey</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Current Mood Selection */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Calendar color="#4ECDC4" size={20} />
            <Text style={styles.cardTitle}>How are you feeling right now?</Text>
          </View>
          
          <View style={styles.moodSelector}>
            {moodOptions.map((mood) => (
              <TouchableOpacity
                key={mood.value}
                style={[
                  styles.moodOption,
                  selectedMood === mood.value && [
                    styles.selectedMood,
                    { borderColor: mood.color }
                  ]
                ]}
                onPress={() => setSelectedMood(mood.value)}>
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text style={styles.moodLabel}>{mood.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Reflection Prompt */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <BookOpen color="#9B59B6" size={20} />
            <Text style={styles.cardTitle}>Reflection Prompt</Text>
          </View>
          <Text style={styles.promptText}>{currentPrompt}</Text>
          
          <TextInput
            style={styles.textInput}
            placeholder="Share your thoughts..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            value={moodNote}
            onChangeText={setMoodNote}
          />
          
          <TouchableOpacity style={styles.saveButton} onPress={saveMoodEntry}>
            <Save color="#FFFFFF" size={20} />
            <Text style={styles.saveButtonText}>Save Entry</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <BarChart3 color="#E74C3C" size={20} />
            <Text style={styles.cardTitle}>Your Wellness Stats</Text>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{moodEntries.length}</Text>
              <Text style={styles.statLabel}>Check-ins</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{getAverageMood()}</Text>
              <Text style={styles.statLabel}>Avg Mood</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </View>
        </View>

        {/* Recent Entries */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <TrendingUp color="#27AE60" size={20} />
            <Text style={styles.cardTitle}>Recent Entries</Text>
          </View>
          
          {moodEntries.length === 0 ? (
            <View style={styles.emptyState}>
              <Heart color="#D1D5DB" size={32} />
              <Text style={styles.emptyText}>No entries yet</Text>
              <Text style={styles.emptySubtext}>Start tracking your mood to see patterns</Text>
            </View>
          ) : (
            <View style={styles.entriesList}>
              {moodEntries.slice(0, 3).map((entry) => (
                <View key={entry.id} style={styles.entryItem}>
                  <Text style={styles.entryEmoji}>{entry.emoji}</Text>
                  <View style={styles.entryContent}>
                    <Text style={styles.entryNote} numberOfLines={2}>
                      {entry.note || 'No note added'}
                    </Text>
                    <Text style={styles.entryTime}>{entry.time} • {entry.date}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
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
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E8F8F5',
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
    marginBottom: 16,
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
    gap: 8,
  },
  moodOption: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: 'transparent',
    flex: 1,
  },
  selectedMood: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    transform: [{ scale: 1.05 }],
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  promptText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#F9FAFB',
    textAlignVertical: 'top',
    marginBottom: 16,
    minHeight: 100,
  },
  saveButton: {
    backgroundColor: '#4ECDC4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9CA3AF',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#D1D5DB',
    marginTop: 4,
  },
  entriesList: {
    gap: 12,
  },
  entryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    gap: 12,
  },
  entryEmoji: {
    fontSize: 24,
  },
  entryContent: {
    flex: 1,
  },
  entryNote: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  entryTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});