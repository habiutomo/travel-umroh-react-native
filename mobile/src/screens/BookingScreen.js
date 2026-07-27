import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function BookingScreen({ route, navigation }) {
  const { package: pkg, departureDate } = route.params;
  const { user } = useContext(AuthContext);
  const [numParticipants, setNumParticipants] = useState(1);
  const [participants, setParticipants] = useState([{ full_name: '', passport_number: '', gender: 'male', phone: '' }]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;
  const totalPrice = (pkg.discount_price || pkg.price) * numParticipants;

  const addParticipant = () => {
    if (numParticipants >= 10) return Alert.alert('Maksimal 10 jemaah per booking');
    setNumParticipants(n => n + 1);
    setParticipants(prev => [...prev, { full_name: '', passport_number: '', gender: 'male', phone: '' }]);
  };

  const removeParticipant = (index) => {
    if (numParticipants <= 1) return;
    setNumParticipants(n => n - 1);
    setParticipants(prev => prev.filter((_, i) => i !== index));
  };

  const updateParticipant = (index, field, value) => {
    const updated = [...participants];
    updated[index][field] = value;
    setParticipants(updated);
  };

  const handleBooking = async () => {
    const isValid = participants.every(p => p.full_name.trim() !== '' && p.passport_number.trim() !== '');
    if (!isValid) return Alert.alert('Perhatian', 'Lengkapi data semua jemaah');

    setLoading(true);
    try {
      const res = await api.post('/bookings', {
        package_id: pkg.id,
        departure_date_id: departureDate.id,
        num_participants: numParticipants,
        participants,
        notes,
      });
      navigation.replace('BookingConfirm', {
        booking_code: res.data.booking_code,
        total_price: res.data.total_price,
        package_name: pkg.name,
        departure_date: departureDate.departure_date,
      });
    } catch (err) {
      Alert.alert('Gagal', err.response?.data?.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Package Summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>{pkg.name}</Text>
        <Text style={styles.summaryDate}>
          Berangkat: {new Date(departureDate.departure_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </Text>
        <Text style={styles.summaryPrice}>Harga: {formatPrice(pkg.discount_price || pkg.price)} /orang</Text>
      </View>

      {/* Number of Participants */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Jumlah Jemaah</Text>
        <View style={styles.counterRow}>
          <TouchableOpacity style={styles.counterButton} onPress={removeParticipant}>
            <Ionicons name="remove" size={22} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.counterValue}>{numParticipants}</Text>
          <TouchableOpacity style={styles.counterButton} onPress={addParticipant}>
            <Ionicons name="add" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Participant Forms */}
      {participants.map((p, index) => (
        <View key={index} style={styles.participantCard}>
          <Text style={styles.participantTitle}>Jemaah {index + 1}</Text>
          <Text style={styles.inputLabel}>Nama Lengkap *</Text>
          <TextInput style={styles.input} value={p.full_name} onChangeText={(v) => updateParticipant(index, 'full_name', v)} placeholder="Masukkan nama sesuai paspor" />

          <Text style={styles.inputLabel}>Nomor Paspor *</Text>
          <TextInput style={styles.input} value={p.passport_number} onChangeText={(v) => updateParticipant(index, 'passport_number', v)} placeholder="Nomor paspor" />

          <Text style={styles.inputLabel}>Jenis Kelamin</Text>
          <View style={styles.genderRow}>
            <TouchableOpacity
              style={[styles.genderButton, p.gender === 'male' && styles.genderActive]}
              onPress={() => updateParticipant(index, 'gender', 'male')}
            >
              <Text style={[styles.genderText, p.gender === 'male' && styles.genderTextActive]}>Laki-laki</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.genderButton, p.gender === 'female' && styles.genderActive]}
              onPress={() => updateParticipant(index, 'gender', 'female')}
            >
              <Text style={[styles.genderText, p.gender === 'female' && styles.genderTextActive]}>Perempuan</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.inputLabel}>No. Telepon</Text>
          <TextInput style={styles.input} value={p.phone} onChangeText={(v) => updateParticipant(index, 'phone', v)} placeholder="No. telepon" keyboardType="phone-pad" />
        </View>
      ))}

      {/* Notes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Catatan (Opsional)</Text>
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
          value={notes}
          onChangeText={setNotes}
          placeholder="Catatan untuk pihak travel..."
          multiline
        />
      </View>

      {/* Total & Submit */}
      <View style={styles.totalSection}>
        <Text style={styles.totalLabel}>Total Harga</Text>
        <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
      </View>

      <TouchableOpacity style={[styles.submitButton, loading && { opacity: 0.6 }]} onPress={handleBooking} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitText}>Konfirmasi Booking</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16 },
  summaryCard: {
    backgroundColor: COLORS.primary, borderRadius: 12, padding: 16, marginBottom: 20,
  },
  summaryTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  summaryDate: { fontSize: 13, color: '#fff', opacity: 0.9 },
  summaryPrice: { fontSize: 14, color: COLORS.secondary, fontWeight: 'bold', marginTop: 6 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 10 },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  counterButton: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
  },
  counterValue: { fontSize: 24, fontWeight: 'bold', color: COLORS.black, marginHorizontal: 24 },
  participantCard: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 14,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  participantTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.primary, marginBottom: 12 },
  inputLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 6, marginTop: 8 },
  input: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 12,
    paddingVertical: 10, fontSize: 14, backgroundColor: COLORS.grayLight,
  },
  genderRow: { flexDirection: 'row', gap: 10 },
  genderButton: {
    flex: 1, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', backgroundColor: COLORS.grayLight,
  },
  genderActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  genderText: { fontSize: 14, color: COLORS.gray },
  genderTextActive: { color: '#fff', fontWeight: 'bold' },
  totalSection: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3,
  },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: COLORS.black },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary },
  submitButton: {
    backgroundColor: COLORS.primary, borderRadius: 12, paddingVertical: 16, alignItems: 'center',
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
