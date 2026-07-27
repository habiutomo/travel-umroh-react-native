import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function WalletScreen() {
  const { user } = useContext(AuthContext);
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchWallet();
    else setLoading(false);
  }, [user]);

  const fetchWallet = async () => {
    try {
      const [walletRes, txRes] = await Promise.all([
        api.get('/wallet'),
        api.get('/wallet/transactions'),
      ]);
      setWallet(walletRes.data);
      setTransactions(txRes.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  if (!user) return <View style={styles.center}><Text>Silakan login</Text></View>;

  return (
    <FlatList
      data={transactions}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Saldo Dompet</Text>
            <Text style={styles.balanceValue}>{formatPrice(wallet?.balance || 0)}</Text>
            <Text style={styles.balanceInfo}>Komisi dari referral Anda</Text>
          </View>

          <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
        </>
      }
      renderItem={({ item }) => (
        <View style={styles.transactionCard}>
          <View style={[styles.txIcon, { backgroundColor: item.type === 'credit' ? '#E8F5F0' : '#FFE8E8' }]}>
            <Ionicons name={item.type === 'credit' ? 'arrow-down' : 'arrow-up'} size={20} color={item.type === 'credit' ? COLORS.success : COLORS.danger} />
          </View>
          <View style={styles.txInfo}>
            <Text style={styles.txDesc}>{item.description}</Text>
            <Text style={styles.txDate}>{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
          </View>
          <Text style={[styles.txAmount, { color: item.type === 'credit' ? COLORS.success : COLORS.danger }]}>
            {item.type === 'credit' ? '+' : '-'}{formatPrice(item.amount)}
          </Text>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Ionicons name="wallet-outline" size={48} color={COLORS.grayMedium} />
          <Text style={styles.emptyText}>Belum ada transaksi</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  balanceCard: {
    backgroundColor: COLORS.primary, borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 20,
  },
  balanceLabel: { fontSize: 14, color: '#fff', opacity: 0.8 },
  balanceValue: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  balanceInfo: { fontSize: 12, color: '#fff', opacity: 0.7, marginTop: 6 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 12 },
  transactionCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10,
    padding: 14, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  txIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  txInfo: { flex: 1 },
  txDesc: { fontSize: 14, fontWeight: '600', color: COLORS.black },
  txDate: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  txAmount: { fontSize: 15, fontWeight: 'bold' },
  emptyContainer: { alignItems: 'center', marginTop: 40 },
  emptyText: { fontSize: 14, color: COLORS.gray, marginTop: 12 },
});
