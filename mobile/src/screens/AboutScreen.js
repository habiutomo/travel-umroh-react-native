import React from 'react';
import { View, Text, ScrollView, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Ionicons name="moon-outline" size={48} color={COLORS.primary} />
        <Text style={styles.logoText}>UMRONA</Text>
        <Text style={styles.tagline}>Platform Layanan Umroh Terpercaya dan Aman</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tentang Umrona</Text>
        <Text style={styles.paragraph}>
          Assalaamualaikum warahmatullahi wabarakaatuh. Panggilan Allah untuk mengunjungi baitullah tidak pernah terputus. UMRONA hadir untuk memberi kemudahan dalam menunaikan panggilan tersebut dengan mengadopsi teknologi digital.
        </Text>
        <Text style={styles.paragraph}>
          Hanya dengan sentuhan melalui HP di tangan, Anda sudah dapat melakukan pemesanan dan pendaftaran Umroh ke Tanah Suci dengan beragam pilihan Penerbangan dan Hotel sesuai jadwal yang diinginkan.
        </Text>
        <Text style={styles.paragraph}>
          Umrona sebagai perusahaan travel umroh, telah mengantongi izin dari Kemenag Republik Indonesia dengan izin PPIU Nomor 17102200620270002 Tahun 2023 di bawah payung PT. Umrona Digital Umroh.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Visi</Text>
        <Text style={styles.paragraph}>
          Menjadi perusahaan penyelenggara umroh berbasis digital yang terdepan dalam inovasi dan jaringan, serta mampu menyediakan layanan umroh yang mudah, terjangkau, dan berkualitas tinggi.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Misi</Text>
        {[
          'Penyelenggara Terbaik: Menawarkan layanan termudah dan termurah dengan teknologi terkini.',
          'Kreativitas dan Inovasi: Menyelenggarakan ibadah umroh yang sesuai tuntunan agama dengan inovasi.',
          'Akses Berkualitas: Menyediakan akses umroh berkualitas dengan biaya terjangkau.',
        ].map((item, i) => (
          <View key={i} style={styles.missionItem}>
            <Ionicons name="checkmark-circle" size={18} color={COLORS.primary} />
            <Text style={styles.missionText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Hubungi Kami</Text>
        <TouchableOpacity style={styles.contactRow} onPress={() => Linking.openURL('https://wa.me/081288811459')}>
          <Ionicons name="logo-whatsapp" size={22} color={COLORS.success} />
          <Text style={styles.contactText}>081288811459</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactRow} onPress={() => Linking.openURL('mailto:admin@umrona.com')}>
          <Ionicons name="mail-outline" size={22} color={COLORS.primary} />
          <Text style={styles.contactText}>admin@umrona.com</Text>
        </TouchableOpacity>
        <View style={styles.contactRow}>
          <Ionicons name="location-outline" size={22} color={COLORS.danger} />
          <Text style={styles.contactText}>Greenwich Blok A no.7, Bsd, Kab. Tangerang, Banten 15331</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ikuti Kami</Text>
        <View style={styles.socialRow}>
          {[
            { icon: 'logo-instagram', color: '#E4405F', url: 'https://instagram.com/umrona.official' },
            { icon: 'logo-youtube', color: '#FF0000', url: 'https://youtube.com/@umrona.official' },
            { icon: 'logo-tiktok', color: '#000', url: 'https://tiktok.com/@umrona.official' },
            { icon: 'logo-facebook', color: '#1877F2', url: 'https://facebook.com/travelumrona' },
            { icon: 'logo-twitter', color: '#1DA1F2', url: 'https://x.com/umrona_official' },
          ].map((s, i) => (
            <TouchableOpacity key={i} style={[styles.socialIcon, { backgroundColor: s.color }]} onPress={() => Linking.openURL(s.url)}>
              <Ionicons name={s.icon} size={22} color="#fff" />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Text style={styles.copyright}>© 2026 Umrona. All rights reserved.</Text>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, padding: 24, alignItems: 'center' },
  logoText: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  tagline: { fontSize: 13, color: '#fff', opacity: 0.8, marginTop: 4 },
  card: {
    backgroundColor: '#fff', marginHorizontal: 16, marginTop: 14, borderRadius: 12, padding: 16,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 10 },
  paragraph: { fontSize: 14, color: COLORS.gray, lineHeight: 22, marginBottom: 10 },
  missionItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  missionText: { fontSize: 13, color: COLORS.black, marginLeft: 8, flex: 1, lineHeight: 20 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  contactText: { fontSize: 14, color: COLORS.black, marginLeft: 12, flex: 1 },
  socialRow: { flexDirection: 'row', gap: 12 },
  socialIcon: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  copyright: { textAlign: 'center', color: COLORS.gray, fontSize: 12, marginTop: 20 },
});
