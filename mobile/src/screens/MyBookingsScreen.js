import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function MyBookingsScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchBookings();
    else setLoading(false);
  }, [user]);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'pending': return COLORS.warning;
      case 'confirmed': return COLORS.info;
      case 'paid': return COLORS.primary;
      case 'completed': return COLORS.success;
      case 'cancelled': return COLORS.danger;
      default: return COLORS.gray;
    }
  };

  const statusLabel = (status) => {
    switch (status) {
      case 'pending': return 'Menunggu Pembayaran';
      case 'confirmed': return 'Terkonfirmasi';
      case 'paid': return 'Sudah Dibayar';
      case 'completed': return 'Selesai';
      case 'cancelled': return 'Dibatalkan';
      default: return status;
    }
  };

  if (!user) {
    return (
      <View style={styles.center}>
        <Ionicons name="person-outline" size={48} color={COLORS.grayMedium} />
        <Text style={styles.emptyTitle}>Silakan Login</Text>
        <Text style={styles.emptySubtitle}>Login untuk melihat booking Anda</Text>
        <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginButtonText}>Masuk</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('BookingDetail', { id: item.id })}>
      <View style={styles.cardHeader}>
        <Text style={styles.bookingCode}>{item.booking_code}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor(item.status) }]}>
          <Text style={styles.statusText}>{statusLabel(item.status)}</Text>
        </View>
      </View>
      <Text style={styles.packageName} numberOfLines={1}>{item.package_name}</Text>
      <View style={styles.cardMeta}>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={14} color={COLORS.gray} />
          <Text style={styles.metaText}>
            {new Date(item.departure_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
          </Text>
        </View>
        <Text style={styles.price}>Rp{Number(item.total_price).toLocaleString('id-ID')}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={bookings}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <View style={styles.center}>
          <Ionicons name="receipt-outline" size={48} color={COLORS.grayMedium} />
          <Text style={styles.emptyTitle}>Belum Ada Booking</Text>
          <Text style={styles.emptySubtitle}>Pesan paket umroh sekarang!</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  bookingCode: { fontSize: 14, fontWeight: 'bold', color: COLORS.primary },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  packageName: { fontSize: 15, fontWeight: '600', color: COLORS.black, marginBottom: 8 },
  cardMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 13, color: COLORS.gray, marginLeft: 4 },
  price: { fontSize: 15, fontWeight: 'bold', color: COLORS.primary },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginTop: 12 },
  emptySubtitle: { fontSize: 13, color: COLORS.gray, marginTop: 4 },
  loginButton: {
    backgroundColor: COLORS.primary, paddingHorizontal: 32, paddingVertical: 12, borderRadius: 8, marginTop: 16,
  },
  loginButtonText: { color: '#fff', fontWeight: 'bold' },
});
