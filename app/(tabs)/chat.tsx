import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  MessageCircle,
  Users,
  Bot,
  Send,
  Heart,
  Shield,
  Plus
} from 'lucide-react-native';

interface ChatMessage {
  id: string;
  message: string;
  timestamp: string;
  isAnonymous: boolean;
  supportType: 'peer' | 'ai';
  mood?: string;
}

export default function ChatScreen() {
  const [activeTab, setActiveTab] = useState<'peer' | 'ai'>('peer');
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      message: "Hey everyone, having a tough week with exams. Anyone else feeling overwhelmed?",
      timestamp: '2 min ago',
      isAnonymous: true,
      supportType: 'peer',
      mood: '😔'
    },
    {
      id: '2',
      message: "I totally understand. I've been using the breathing exercises from the relaxation tab. They really help during study breaks!",
      timestamp: '1 min ago',
      isAnonymous: true,
      supportType: 'peer',
      mood: '😊'
    }
  ]);

  const aiResponses = [
    "I understand you're feeling overwhelmed. Let's try a quick grounding technique: Can you name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste?",
    "It sounds like you're experiencing a lot of stress. Remember, it's okay to take breaks. What's one small thing you could do right now to be kind to yourself?",
    "That's a very common feeling among students. Let's explore this together - what specific thoughts are contributing to feeling overwhelmed?"
  ];

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      message: newMessage,
      timestamp: 'now',
      isAnonymous: true,
      supportType: activeTab
    };

    setMessages(prev => [...prev, newMsg]);

    // Simulate AI response if in AI chat
    if (activeTab === 'ai') {
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          message: aiResponses[Math.floor(Math.random() * aiResponses.length)],
          timestamp: 'now',
          isAnonymous: false,
          supportType: 'ai'
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1500);
    }

    setNewMessage('');
  };

  const filteredMessages = messages.filter(msg => msg.supportType === activeTab);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Support Space</Text>
          <Text style={styles.headerSubtitle}>Safe, anonymous peer support</Text>
        </View>
      </LinearGradient>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'peer' && styles.activeTab]}
          onPress={() => setActiveTab('peer')}>
          <Users color={activeTab === 'peer' ? '#6B73FF' : '#9CA3AF'} size={20} />
          <Text style={[styles.tabText, activeTab === 'peer' && styles.activeTabText]}>
            Peer Support
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'ai' && styles.activeTab]}
          onPress={() => setActiveTab('ai')}>
          <Bot color={activeTab === 'ai' ? '#6B73FF' : '#9CA3AF'} size={20} />
          <Text style={[styles.tabText, activeTab === 'ai' && styles.activeTabText]}>
            AI Support
          </Text>
        </TouchableOpacity>
      </View>

      {/* Safety Notice */}
      <View style={styles.safetyNotice}>
        <Shield color="#22C55E" size={16} />
        <Text style={styles.safetyText}>
          All conversations are anonymous and moderated for safety
        </Text>
      </View>

      {/* Messages */}
      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        {filteredMessages.length === 0 ? (
          <View style={styles.emptyState}>
            <MessageCircle color="#D1D5DB" size={48} />
            <Text style={styles.emptyTitle}>
              {activeTab === 'peer' ? 'Start the conversation' : 'Chat with AI Support'}
            </Text>
            <Text style={styles.emptySubtext}>
              {activeTab === 'peer' 
                ? 'Share your thoughts or offer support to others'
                : 'Get personalized CBT-based guidance and coping strategies'
              }
            </Text>
          </View>
        ) : (
          <View style={styles.messagesList}>
            {filteredMessages.map((message) => (
              <View 
                key={message.id} 
                style={[
                  styles.messageCard,
                  message.supportType === 'ai' && !message.isAnonymous && styles.aiMessage
                ]}>
                <View style={styles.messageHeader}>
                  <View style={styles.messageUser}>
                    {message.mood && <Text style={styles.messageMood}>{message.mood}</Text>}
                    <Text style={styles.messageUsername}>
                      {message.supportType === 'ai' && !message.isAnonymous 
                        ? 'AI Counselor' 
                        : 'Anonymous Student'
                      }
                    </Text>
                  </View>
                  <Text style={styles.messageTime}>{message.timestamp}</Text>
                </View>
                <Text style={styles.messageText}>{message.message}</Text>
                
                {message.supportType === 'peer' && (
                  <View style={styles.messageActions}>
                    <TouchableOpacity style={styles.supportButton}>
                      <Heart color="#E91E63" size={14} />
                      <Text style={styles.supportText}>Send Support</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Message Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.messageInput}
          placeholder={
            activeTab === 'peer' 
              ? "Share your thoughts anonymously..." 
              : "Describe what you're feeling..."
          }
          placeholderTextColor="#9CA3AF"
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Send color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </View>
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
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  activeTab: {
    backgroundColor: '#6B73FF20',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  activeTabText: {
    color: '#6B73FF',
  },
  safetyNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
    gap: 6,
  },
  safetyText: {
    fontSize: 12,
    color: '#15803D',
    fontWeight: '500',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  messagesList: {
    gap: 12,
    paddingBottom: 16,
  },
  messageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  aiMessage: {
    backgroundColor: '#F0F9FF',
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  messageUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  messageMood: {
    fontSize: 16,
  },
  messageUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  messageTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  messageText: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  messageActions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 12,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#FDF2F8',
    borderRadius: 20,
    gap: 4,
  },
  supportText: {
    fontSize: 12,
    color: '#E91E63',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 12,
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#F9FAFB',
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#6B73FF',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});