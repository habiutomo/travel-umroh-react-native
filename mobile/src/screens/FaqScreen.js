import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import api from '../services/api';

export default function FaqScreen() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => { fetchFaqs(); }, []);

  const fetchFaqs = async () => {
    try {
      const res = await api.get('/faqs');
      setFaqs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  }

  return (
    <FlatList
      data={faqs}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.headerCard}>
          <Ionicons name="help-circle-outline" size={36} color={COLORS.primary} />
          <Text style={styles.headerTitle}>Pusat Bantuan</Text>
          <Text style={styles.headerSubtitle}>Temukan jawaban atas pertanyaan Anda</Text>
        </View>
      }
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.faqCard} onPress={() => toggleExpand(item.id)}>
          <View style={styles.faqHeader}>
            <Text style={styles.faqQuestion}>{item.question}</Text>
            <Ionicons
              name={expandedId === item.id ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={COLORS.gray}
            />
          </View>
          {expandedId === item.id && (
            <View style={styles.faqAnswer}>
              <Text style={styles.faqAnswerText}>{item.answer}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  headerCard: {
    backgroundColor: COLORS.primaryLight, borderRadius: 12, padding: 20,
    alignItems: 'center', marginBottom: 16,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary, marginTop: 8 },
  headerSubtitle: { fontSize: 13, color: COLORS.gray, marginTop: 4 },
  faqCard: {
    backgroundColor: '#fff', borderRadius: 10, padding: 16, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: COLORS.black, flex: 1, marginRight: 10 },
  faqAnswer: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: COLORS.grayLight },
  faqAnswerText: { fontSize: 13, color: COLORS.gray, lineHeight: 20 },
});
