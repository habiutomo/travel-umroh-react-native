import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AuthContext } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) return Alert.alert('Perhatian', 'Semua field harus diisi');
    if (password.length < 6) return Alert.alert('Perhatian', 'Password minimal 6 karakter');
    setLoading(true);
    try {
      await register(name, email, phone, password);
      navigation.goBack();
    } catch (err) {
      Alert.alert('Gagal Daftar', err.response?.data?.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.inner}>
        <View style={styles.logoContainer}>
          <Ionicons name="moon-outline" size={48} color={COLORS.primary} />
          <Text style={styles.logoText}>Daftar Akun</Text>
          <Text style={styles.tagline}>Bergabung dengan Umrona</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.inputLabel}>Nama Lengkap</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color={COLORS.gray} />
            <TextInput style={styles.input} placeholder="Masukkan nama lengkap" value={name} onChangeText={setName} />
          </View>

          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color={COLORS.gray} />
            <TextInput style={styles.input} placeholder="Masukkan email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          </View>

          <Text style={styles.inputLabel}>No. Telepon</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={20} color={COLORS.gray} />
            <TextInput style={styles.input} placeholder="Masukkan no. telepon" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          </View>

          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color={COLORS.gray} />
            <TextInput style={styles.input} placeholder="Minimal 6 karakter" value={password} onChangeText={setPassword} secureTextEntry />
          </View>

          <TouchableOpacity style={[styles.registerButton, loading && { opacity: 0.6 }]} onPress={handleRegister} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.registerButtonText}>Daftar</Text>}
          </TouchableOpacity>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Masuk</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  inner: { justifyContent: 'center', padding: 24, paddingTop: 60 },
  logoContainer: { alignItems: 'center', marginBottom: 32 },
  logoText: { fontSize: 24, fontWeight: 'bold', color: COLORS.primary, marginTop: 8 },
  tagline: { fontSize: 14, color: COLORS.gray, marginTop: 4 },
  form: {},
  inputLabel: { fontSize: 13, color: COLORS.gray, marginBottom: 6, marginTop: 12 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10,
    paddingHorizontal: 14, borderWidth: 1, borderColor: COLORS.border,
  },
  input: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, fontSize: 14 },
  registerButton: {
    backgroundColor: COLORS.primary, borderRadius: 10, paddingVertical: 16, alignItems: 'center', marginTop: 24,
  },
  registerButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 16, marginBottom: 40 },
  loginText: { fontSize: 14, color: COLORS.gray },
  loginLink: { fontSize: 14, color: COLORS.primary, fontWeight: 'bold' },
});
