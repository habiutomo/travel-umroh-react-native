import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { useContext } from 'react';

export default function PackageDetailScreen({ route, navigation }) {
  const { slug } = route.params;
  const { user } = useContext(AuthContext);
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => { fetchPackage(); }, []);

  const fetchPackage = async () => {
    try {
      const res = await api.get(`/packages/${slug}`);
      setPkg(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;

  const handleBooking = () => {
    if (!selectedDate) return Alert.alert('Perhatian', 'Silakan pilih tanggal keberangkatan');
    if (!user) return Alert.alert('Perhatian', 'Silakan login terlebih dahulu', [
      { text: 'Login', onPress: () => navigation.navigate('Login') },
      { text: 'Batal' },
    ]);
    navigation.navigate('Booking', { package: pkg, departureDate: selectedDate });
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  }

  if (!pkg) {
    return <View style={styles.center}><Text>Paket tidak ditemukan</Text></View>;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Ionicons name="airplane" size={48} color={COLORS.primary} />
        </View>
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{pkg.duration_days} Hari / {pkg.duration_nights} Malam</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{pkg.name}</Text>
        <Text style={styles.category}>{pkg.category_name}</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="location" size={20} color={COLORS.primary} />
            <Text style={styles.infoLabel}>Berangkat dari</Text>
            <Text style={styles.infoValue}>{pkg.departure_city}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="bed" size={20} color={COLORS.primary} />
            <Text style={styles.infoLabel}>Hotel Makkah</Text>
            <Text style={styles.infoValue}>{pkg.hotel_makkah}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="bed" size={20} color={COLORS.primary} />
            <Text style={styles.infoLabel}>Hotel Madinah</Text>
            <Text style={styles.infoValue}>{pkg.hotel_madinah}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="airplane" size={20} color={COLORS.primary} />
            <Text style={styles.infoLabel}>Maskapai</Text>
            <Text style={styles.infoValue}>{pkg.airline}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tentang Paket</Text>
          <Text style={styles.description}>{pkg.description}</Text>
        </View>

        {/* Highlights */}
        {pkg.highlights && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fasilitas</Text>
            {pkg.highlights.split(',').map((h, i) => (
              <View key={i} style={styles.highlightRow}>
                <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                <Text style={styles.highlightText}>{h.trim()}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Departure Dates */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Jadwal Keberangkatan</Text>
          {pkg.departure_dates?.map((dd) => (
            <TouchableOpacity
              key={dd.id}
              style={[
                styles.dateCard,
                selectedDate?.id === dd.id && styles.dateCardSelected,
                dd.status === 'full' && styles.dateCardFull,
              ]}
              onPress={() => dd.status !== 'full' && setSelectedDate(dd)}
              disabled={dd.status === 'full'}
            >
              <View style={styles.dateInfo}>
                <Ionicons name="calendar" size={20} color={selectedDate?.id === dd.id ? '#fff' : COLORS.primary} />
                <View style={{ marginLeft: 12 }}>
                  <Text style={[styles.dateText, selectedDate?.id === dd.id && { color: '#fff' }]}>
                    {new Date(dd.departure_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </Text>
                  <Text style={[styles.dateSubText, selectedDate?.id === dd.id && { color: '#fff' }]}>
                    {dd.status === 'full' ? 'Penuh' : `${dd.available_slots} slot tersedia`}
                  </Text>
                </View>
              </View>
              {selectedDate?.id === dd.id && <Ionicons name="checkmark-circle" size={22} color="#fff" />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Price & Booking */}
        <View style={styles.priceSection}>
          <View>
            <Text style={styles.priceLabel}>Harga Mulai Dari</Text>
            <Text style={styles.priceValue}>{formatPrice(pkg.discount_price || pkg.price)}</Text>
            <Text style={styles.priceNote}>Per Jemaah</Text>
          </View>
          <TouchableOpacity style={styles.bookButton} onPress={handleBooking}>
            <Text style={styles.bookButtonText}>Pesan Sekarang</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imageContainer: { height: 220, position: 'relative' },
  imagePlaceholder: { flex: 1, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center' },
  durationBadge: {
    position: 'absolute', bottom: 12, left: 16, backgroundColor: COLORS.primary,
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16,
  },
  durationText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  content: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.black, marginBottom: 4 },
  category: { fontSize: 14, color: COLORS.primary, marginBottom: 16 },
  infoRow: { flexDirection: 'row', marginBottom: 12 },
  infoItem: {
    flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 14, marginHorizontal: 4,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  infoLabel: { fontSize: 11, color: COLORS.gray, marginTop: 6 },
  infoValue: { fontSize: 13, fontWeight: '600', color: COLORS.black, marginTop: 2 },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 10 },
  description: { fontSize: 14, color: COLORS.gray, lineHeight: 22 },
  highlightRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  highlightText: { fontSize: 14, color: COLORS.black, marginLeft: 8 },
  dateCard: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 8,
    borderWidth: 2, borderColor: 'transparent',
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  dateCardSelected: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },
  dateCardFull: { opacity: 0.5 },
  dateInfo: { flexDirection: 'row', alignItems: 'center' },
  dateText: { fontSize: 14, fontWeight: '600', color: COLORS.black },
  dateSubText: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  priceSection: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginTop: 20, marginBottom: 30,
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  priceLabel: { fontSize: 12, color: COLORS.gray },
  priceValue: { fontSize: 22, fontWeight: 'bold', color: COLORS.primary, marginTop: 2 },
  priceNote: { fontSize: 12, color: COLORS.gray },
  bookButton: {
    backgroundColor: COLORS.primary, paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10,
  },
  bookButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
