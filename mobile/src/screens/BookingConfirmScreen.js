import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function BookingConfirmScreen({ route, navigation }) {
  const { booking_code, total_price, package_name, departure_date } = route.params;

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name="checkmark-circle" size={72} color={COLORS.success} />
        </View>
        <Text style={styles.successTitle}>Booking Berhasil!</Text>
        <Text style={styles.successSubtitle}>Data booking Anda telah tersimpan. Silakan lakukan pembayaran untuk mengkonfirmasi keberangkatan.</Text>

        <View style={styles.detailCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Kode Booking</Text>
            <Text style={styles.detailValue}>{booking_code}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Paket</Text>
            <Text style={styles.detailValue}>{package_name}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Tanggal Berangkat</Text>
            <Text style={styles.detailValue}>
              {new Date(departure_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Total Pembayaran</Text>
            <Text style={[styles.detailValue, { color: COLORS.primary }]}>{formatPrice(total_price)}</Text>
          </View>
        </View>

        <Text style={styles.note}>
          Silakan transfer ke rekening kami dan kirim bukti transfer via WhatsApp ke 081288811459
        </Text>
      </View>

      <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate('Main')}>
        <Text style={styles.homeButtonText}>Kembali ke Beranda</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16, justifyContent: 'center' },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 24, alignItems: 'center',
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  iconContainer: { marginBottom: 16 },
  successTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.black, marginBottom: 8 },
  successSubtitle: { fontSize: 14, color: COLORS.gray, textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  detailCard: { width: '100%', backgroundColor: COLORS.grayLight, borderRadius: 10, padding: 16, marginBottom: 16 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  detailLabel: { fontSize: 13, color: COLORS.gray },
  detailValue: { fontSize: 14, fontWeight: '600', color: COLORS.black },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 4 },
  note: { fontSize: 12, color: COLORS.gray, textAlign: 'center', lineHeight: 18 },
  homeButton: {
    backgroundColor: COLORS.primary, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 20,
  },
  homeButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
