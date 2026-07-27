import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import api from '../services/api';

export default function BookingDetailScreen({ route }) {
  const { id } = route.params;
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchBooking(); }, []);

  const fetchBooking = async () => {
    try {
      const res = await api.get(`/bookings/${id}`);
      setBooking(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  if (!booking) return <View style={styles.center}><Text>Booking tidak ditemukan</Text></View>;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.bookingCode}>{booking.booking_code}</Text>
        <View style={[styles.statusBadge, { backgroundColor: booking.status === 'paid' ? COLORS.success : COLORS.warning }]}>
          <Text style={styles.statusText}>{booking.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informasi Paket</Text>
        <InfoRow label="Paket" value={booking.package_name} />
        <InfoRow label="Tanggal Berangkat" value={new Date(booking.departure_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} />
        <InfoRow label="Tanggal Pulang" value={new Date(booking.return_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} />
        <InfoRow label="Durasi" value={`${booking.duration_days} Hari / ${booking.duration_nights} Malam`} />
        <InfoRow label="Maskapai" value={booking.airline} />
        <InfoRow label="Hotel Makkah" value={booking.hotel_makkah} />
        <InfoRow label="Hotel Madinah" value={booking.hotel_madinah} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Data Jemaah ({booking.participants?.length} orang)</Text>
        {booking.participants?.map((p, i) => (
          <View key={p.id} style={styles.participantItem}>
            <Text style={styles.participantName}>{i + 1}. {p.full_name}</Text>
            <Text style={styles.participantDetail}>Paspor: {p.passport_number}</Text>
            <Text style={styles.participantDetail}>Gender: {p.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Pembayaran</Text>
        <InfoRow label="Jumlah Jemaah" value={`${booking.num_participants} orang`} />
        <InfoRow label="Total Pembayaran" value={formatPrice(booking.total_price)} highlight />
        <InfoRow label="Status" value={booking.status} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Cara Pembayaran</Text>
        <Text style={styles.paymentInfo}>
          Transfer ke rekening BCA: 1234567890 a.n PT Umrona Digital Umroh{'\n\n'}
          Setelah transfer, kirim bukti transfer ke WhatsApp: 081288811459 dengan format:{'\n'}
          "UMROH - [Kode Booking] - [Nama]"
        </Text>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function InfoRow({ label, value, highlight }) {
  return (
    <View style={infoStyles.row}>
      <Text style={infoStyles.label}>{label}</Text>
      <Text style={[infoStyles.value, highlight && { color: COLORS.primary, fontWeight: 'bold' }]}>{value}</Text>
    </View>
  );
}

const infoStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.grayLight },
  label: { fontSize: 13, color: COLORS.gray, flex: 1 },
  value: { fontSize: 13, color: COLORS.black, fontWeight: '600', textAlign: 'right', flex: 1.2 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  bookingCode: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 14,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.black, marginBottom: 12 },
  participantItem: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.grayLight },
  participantName: { fontSize: 14, fontWeight: '600', color: COLORS.black },
  participantDetail: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  paymentInfo: { fontSize: 13, color: COLORS.gray, lineHeight: 20 },
});
