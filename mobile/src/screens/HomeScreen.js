import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Dimensions, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import api from '../services/api';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [packages, setPackages] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBanner, setActiveBanner] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [pkgRes, bannerRes] = await Promise.all([
        api.get('/packages/featured'),
        api.get('/banners'),
      ]);
      setPackages(pkgRes.data);
      setBanners(bannerRes.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;

  const menuItems = [
    { icon: 'search', label: 'Cari Paket', screen: 'Paket' },
    { icon: 'receipt-outline', label: 'Booking Saya', screen: 'Booking Saya' },
    { icon: 'call-outline', label: 'Hubungi Kami', screen: 'About' },
    { icon: 'help-circle-outline', label: 'FAQ', screen: 'Faq' },
  ];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Banner Slider */}
      <View style={styles.bannerContainer}>
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
          {banners.length > 0 ? banners.map((banner, i) => (
            <View key={banner.id} style={styles.bannerSlide}>
              <View style={styles.bannerPlaceholder}>
                <Ionicons name="image-outline" size={48} color={COLORS.gray} />
                <Text style={styles.bannerPlaceholderText}>{banner.title}</Text>
              </View>
            </View>
          )) : (
            <View style={styles.bannerSlide}>
              <View style={styles.mainBanner}>
                <Text style={styles.bannerTitle}>Rangkul Panggilan Umroh</Text>
                <Text style={styles.bannerSubtitle}>Umrona membantu mewujudkan impian perjalanan suci Anda.</Text>
                <TouchableOpacity style={styles.bannerButton} onPress={() => navigation.navigate('Paket')}>
                  <Text style={styles.bannerButtonText}>Pilih Jadwal Umroh</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Menu Grid */}
      <View style={styles.menuGrid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem} onPress={() => navigation.navigate(item.screen)}>
            <View style={styles.menuIconContainer}>
              <Ionicons name={item.icon} size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Featured Packages */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Paket Umroh Terbaru</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Paket')}>
            <Text style={styles.sectionLink}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {packages.map((pkg) => (
          <TouchableOpacity key={pkg.id} style={styles.packageCard} onPress={() => navigation.navigate('PackageDetail', { slug: pkg.slug })}>
            <View style={styles.packageImageContainer}>
              <View style={styles.packageImagePlaceholder}>
                <Ionicons name="airplane" size={32} color={COLORS.primary} />
              </View>
            </View>
            <View style={styles.packageInfo}>
              <Text style={styles.packageName} numberOfLines={2}>{pkg.name}</Text>
              <View style={styles.packageMeta}>
                <Ionicons name="location-outline" size={14} color={COLORS.gray} />
                <Text style={styles.packageMetaText}>Dari {pkg.departure_city}</Text>
              </View>
              <View style={styles.packageMeta}>
                <Ionicons name="calendar-outline" size={14} color={COLORS.gray} />
                <Text style={styles.packageMetaText}>{pkg.duration_days} Hari / {pkg.duration_nights} Malam</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.packagePrice}>{formatPrice(pkg.price)}</Text>
                <Text style={styles.pricePer}>Per Jemaah</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Why Umrona */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mengapa Umrona?</Text>
        <View style={styles.whyGrid}>
          {[
            { icon: 'shield-checkmark-outline', title: 'PPIU Resmi', desc: 'Izin Kemenag RI' },
            { icon: 'bed-outline', title: 'Hotel Bintang 5', desc: 'Dekat Masjid' },
            { icon: 'airplane-outline', title: 'Maskapai Premium', desc: 'Saudi Airlines' },
            { icon: 'people-outline', title: 'Muthawif Ahli', desc: 'Bimbingan Ibadah' },
          ].map((item, i) => (
            <View key={i} style={styles.whyItem}>
              <Ionicons name={item.icon} size={32} color={COLORS.primary} />
              <Text style={styles.whyTitle}>{item.title}</Text>
              <Text style={styles.whyDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Testimonials */}
      <View style={[styles.section, { marginBottom: 20 }]}>
        <Text style={styles.sectionTitle}>Testimoni Jemaah</Text>
        {[
          { name: 'Ahmad Fauzi', comment: 'Alhamdulillah, perjalanan umroh dengan Umrona sangat nyaman dan terorganisir.', rating: 5 },
          { name: 'Siti Rahmawati', comment: 'Pelayanan sangat memuaskan! Tour leader ramah dan muthawif membimbing dengan sabar.', rating: 5 },
        ].map((t, i) => (
          <View key={i} style={styles.testimonialCard}>
            <View style={styles.testimonialHeader}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{t.name[0]}</Text>
              </View>
              <View>
                <Text style={styles.testimonialName}>{t.name}</Text>
                <Text style={styles.testimonialStars}>{'★'.repeat(t.rating)}</Text>
              </View>
            </View>
            <Text style={styles.testimonialComment}>{t.comment}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  bannerContainer: { height: 220 },
  bannerSlide: { width, height: 220 },
  mainBanner: {
    flex: 1, backgroundColor: COLORS.primary, padding: 24, justifyContent: 'center',
  },
  bannerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  bannerSubtitle: { fontSize: 14, color: '#fff', opacity: 0.9, marginBottom: 16 },
  bannerButton: {
    backgroundColor: COLORS.secondary, paddingVertical: 12, paddingHorizontal: 24,
    borderRadius: 8, alignSelf: 'flex-start',
  },
  bannerButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  bannerPlaceholder: { flex: 1, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  bannerPlaceholderText: { color: '#fff', fontSize: 16, marginTop: 8 },
  menuGrid: {
    flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 16,
    marginTop: -20, borderRadius: 12, padding: 16, elevation: 4, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  menuItem: { flex: 1, alignItems: 'center' },
  menuIconContainer: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center', marginBottom: 6,
  },
  menuLabel: { fontSize: 11, color: COLORS.black, textAlign: 'center' },
  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.black, marginBottom: 12 },
  sectionLink: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
  packageCard: {
    backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, overflow: 'hidden',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1, shadowRadius: 3,
  },
  packageImageContainer: { height: 140 },
  packageImagePlaceholder: {
    flex: 1, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center',
  },
  packageInfo: { padding: 14 },
  packageName: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 6 },
  packageMeta: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  packageMetaText: { fontSize: 13, color: COLORS.gray, marginLeft: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 8 },
  packagePrice: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary },
  pricePer: { fontSize: 12, color: COLORS.gray, marginLeft: 6 },
  whyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  whyItem: {
    width: '48%', backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12,
    alignItems: 'center', elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3,
  },
  whyTitle: { fontSize: 14, fontWeight: 'bold', color: COLORS.black, marginTop: 8 },
  whyDesc: { fontSize: 12, color: COLORS.gray, marginTop: 4 },
  testimonialCard: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 2,
  },
  testimonialHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatarCircle: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  testimonialName: { fontSize: 14, fontWeight: 'bold', color: COLORS.black },
  testimonialStars: { color: COLORS.secondary, fontSize: 12 },
  testimonialComment: { fontSize: 13, color: COLORS.gray, lineHeight: 20 },
});
