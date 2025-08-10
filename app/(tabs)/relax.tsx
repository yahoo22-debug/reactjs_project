import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Wind,
  Play,
  Pause,
  Volume2,
  Moon,
  Sun,
  Waves,
  TreePine,
  Brain,
  Timer
} from 'lucide-react-native';

interface RelaxationTool {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  icon: any;
  color: string;
  type: 'breathing' | 'meditation' | 'sounds';
}

export default function RelaxScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeExercise, setActiveExercise] = useState<string | null>(null);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  const relaxationTools: RelaxationTool[] = [
    {
      id: '1',
      title: '4-7-8 Breathing',
      subtitle: 'Reduce anxiety quickly',
      duration: '3 min',
      icon: Wind,
      color: '#3B82F6',
      type: 'breathing'
    },
    {
      id: '2',
      title: 'Body Scan Meditation',
      subtitle: 'Release physical tension',
      duration: '10 min',
      icon: Brain,
      color: '#8B5CF6',
      type: 'meditation'
    },
    {
      id: '3',
      title: 'Forest Sounds',
      subtitle: 'Natural calming ambience',
      duration: '15 min',
      icon: TreePine,
      color: '#10B981',
      type: 'sounds'
    },
    {
      id: '4',
      title: 'Ocean Waves',
      subtitle: 'Peaceful water sounds',
      duration: '20 min',
      icon: Waves,
      color: '#06B6D4',
      type: 'sounds'
    },
    {
      id: '5',
      title: 'Progressive Muscle Relaxation',
      subtitle: 'Systematic tension release',
      duration: '12 min',
      icon: Moon,
      color: '#6366F1',
      type: 'meditation'
    },
    {
      id: '6',
      title: 'Morning Mindfulness',
      subtitle: 'Start your day centered',
      duration: '8 min',
      icon: Sun,
      color: '#F59E0B',
      type: 'meditation'
    }
  ];

  const startBreathingExercise = (exerciseId: string) => {
    setActiveExercise(exerciseId);
    setIsPlaying(true);
    // Here you would implement the actual breathing exercise timer logic
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Relaxation Tools</Text>
          <Text style={styles.headerSubtitle}>Find your inner calm</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Active Exercise */}
        {activeExercise && (
          <View style={styles.activeExerciseCard}>
            <LinearGradient
              colors={['#3B82F6', '#1D4ED8']}
              style={styles.exerciseGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}>
              <Text style={styles.exerciseTitle}>4-7-8 Breathing</Text>
              <Text style={styles.exercisePhase}>Inhale for 4 seconds</Text>
              
              <View style={styles.breathingCircle}>
                <View style={styles.breathingInner}>
                  <Text style={styles.breathingCount}>4</Text>
                </View>
              </View>
              
              <View style={styles.exerciseControls}>
                <TouchableOpacity style={styles.controlButton} onPress={togglePlayback}>
                  {isPlaying ? (
                    <Pause color="#FFFFFF" size={24} />
                  ) : (
                    <Play color="#FFFFFF" size={24} />
                  )}
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.stopButton}
                  onPress={() => setActiveExercise(null)}>
                  <Text style={styles.stopText}>Stop</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        )}

        {/* Quick Relief */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Quick Relief</Text>
          <Text style={styles.sectionSubtitle}>Immediate stress relief techniques</Text>
          
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => startBreathingExercise('quick-breathing')}>
              <Wind color="#3B82F6" size={24} />
              <Text style={styles.quickActionText}>60-Second Calm</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickAction}>
              <Brain color="#8B5CF6" size={24} />
              <Text style={styles.quickActionText}>Grounding 5-4-3-2-1</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* All Tools */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>All Relaxation Tools</Text>
          <Text style={styles.sectionSubtitle}>Choose what works best for you</Text>
          
          <View style={styles.toolsGrid}>
            {relaxationTools.map((tool) => (
              <TouchableOpacity 
                key={tool.id} 
                style={styles.toolCard}
                onPress={() => tool.type === 'breathing' && startBreathingExercise(tool.id)}>
                <View style={[styles.toolIcon, { backgroundColor: tool.color + '20' }]}>
                  <tool.icon color={tool.color} size={28} />
                </View>
                
                <View style={styles.toolContent}>
                  <Text style={styles.toolTitle}>{tool.title}</Text>
                  <Text style={styles.toolSubtitle}>{tool.subtitle}</Text>
                  
                  <View style={styles.toolMeta}>
                    <Timer color="#9CA3AF" size={14} />
                    <Text style={styles.toolDuration}>{tool.duration}</Text>
                  </View>
                </View>
                
                <TouchableOpacity style={[styles.playButton, { backgroundColor: tool.color }]}>
                  <Play color="#FFFFFF" size={16} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tips Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Wellness Tips</Text>
          <View style={styles.tipsList}>
            <View style={styles.tipItem}>
              <Text style={styles.tipEmoji}>🌱</Text>
              <Text style={styles.tipText}>Take 3 deep breaths before checking social media</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipEmoji}>💧</Text>
              <Text style={styles.tipText}>Stay hydrated - dehydration can increase anxiety</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipEmoji}>🌙</Text>
              <Text style={styles.tipText}>Try the 10-3-2-1-0 sleep rule for better rest</Text>
            </View>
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
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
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
  activeExerciseCard: {
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
  },
  exerciseGradient: {
    padding: 24,
    alignItems: 'center',
  },
  exerciseTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  exercisePhase: {
    fontSize: 16,
    color: '#E8F4FF',
    marginBottom: 24,
  },
  breathingCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  breathingInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  breathingCount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  exerciseControls: {
    flexDirection: 'row',
    gap: 16,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
    textAlign: 'center',
  },
  toolsGrid: {
    gap: 12,
  },
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    gap: 16,
  },
  toolIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolContent: {
    flex: 1,
  },
  toolTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  toolSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  toolMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  toolDuration: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipsList: {
    gap: 16,
    marginTop: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
  },
  tipEmoji: {
    fontSize: 20,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#065F46',
    lineHeight: 20,
  },
});