import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert('Keluar', 'Yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  const menuItems = [
    { icon: 'receipt-outline', label: 'Booking Saya', screen: 'MyBookingsTab' },
    { icon: 'wallet-outline', label: 'Dompet', screen: 'Wallet' },
    { icon: 'information-circle-outline', label: 'Tentang Umrona', screen: 'About' },
    { icon: 'map-outline', label: 'Kantor Perwakilan', screen: 'Branches' },
    { icon: 'help-circle-outline', label: 'Pusat Bantuan', screen: 'Faq' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{user ? user.name[0] : '?'}</Text>
        </View>
        {user ? (
          <>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </>
        ) : (
          <>
            <Text style={styles.userName}>Selamat Datang</Text>
            <Text style={styles.userEmail}>Silakan login untuk melanjutkan</Text>
            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginButtonText}>Masuk / Daftar</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Ionicons name={item.icon} size={22} color={COLORS.primary} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.grayMedium} />
          </TouchableOpacity>
        ))}
      </View>

      {user && (
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.version}>Umrona v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  profileHeader: {
    backgroundColor: COLORS.primary, padding: 24, alignItems: 'center', paddingTop: 20, paddingBottom: 32,
  },
  avatarCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  avatarText: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  userName: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  userEmail: { fontSize: 13, color: '#fff', opacity: 0.8, marginTop: 4 },
  loginButton: {
    backgroundColor: COLORS.secondary, paddingHorizontal: 24, paddingVertical: 10,
    borderRadius: 8, marginTop: 14,
  },
  loginButtonText: { color: '#fff', fontWeight: 'bold' },
  menuContainer: {
    backgroundColor: '#fff', marginHorizontal: 16, marginTop: -16, borderRadius: 12,
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', padding: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.grayLight,
  },
  menuLabel: { flex: 1, fontSize: 14, color: COLORS.black, marginLeft: 14 },
  logoutButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginHorizontal: 16, marginTop: 20, padding: 16, backgroundColor: '#fff',
    borderRadius: 12, borderWidth: 1, borderColor: COLORS.danger,
  },
  logoutText: { color: COLORS.danger, fontWeight: 'bold', fontSize: 14, marginLeft: 8 },
  version: { textAlign: 'center', color: COLORS.gray, fontSize: 12, marginTop: 24, marginBottom: 20 },
});
