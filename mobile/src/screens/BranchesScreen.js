import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Linking, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import api from '../services/api';

export default function BranchesScreen() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchBranches(); }, []);

  const fetchBranches = async () => {
    try {
      const res = await api.get('/branches');
      setBranches(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  }

  return (
    <FlatList
      data={branches}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.headerCard}>
          <Ionicons name="business-outline" size={36} color={COLORS.primary} />
          <Text style={styles.headerTitle}>Kantor Perwakilan</Text>
          <Text style={styles.headerSubtitle}>Umrona memiliki {branches.length} kantor perwakilan di Indonesia</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.branchCard}>
          <View style={styles.branchIcon}>
            <Ionicons name="location" size={24} color={COLORS.primary} />
          </View>
          <View style={styles.branchInfo}>
            <Text style={styles.branchName}>{item.name}</Text>
            <View style={styles.branchDetail}>
              <Ionicons name="location-outline" size={14} color={COLORS.gray} />
              <Text style={styles.branchAddress}>{item.address}</Text>
            </View>
            {item.phone && (
              <TouchableOpacity style={styles.branchDetail} onPress={() => Linking.openURL(`tel:${item.phone}`)}>
                <Ionicons name="call-outline" size={14} color={COLORS.gray} />
                <Text style={styles.branchPhone}>{item.phone}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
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
  headerSubtitle: { fontSize: 13, color: COLORS.gray, marginTop: 4, textAlign: 'center' },
  branchCard: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  branchIcon: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  branchInfo: { flex: 1 },
  branchName: { fontSize: 15, fontWeight: 'bold', color: COLORS.black, marginBottom: 6 },
  branchDetail: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  branchAddress: { fontSize: 13, color: COLORS.gray, marginLeft: 6, flex: 1, lineHeight: 18 },
  branchPhone: { fontSize: 13, color: COLORS.primary, marginLeft: 6 },
});
