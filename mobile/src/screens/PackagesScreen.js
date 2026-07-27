import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import api from '../services/api';

export default function PackagesScreen({ navigation }) {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => { fetchPackages(1); }, []);

  const fetchPackages = async (pageNum) => {
    try {
      const res = await api.get(`/packages?page=${pageNum}&limit=10&search=${search}`);
      if (pageNum === 1) setPackages(res.data.packages);
      else setPackages(prev => [...prev, ...res.data.packages]);
      setHasMore(res.data.packages.length === 10);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => { setPage(1); setLoading(true); fetchPackages(1); };

  const formatPrice = (price) => `Rp${Number(price).toLocaleString('id-ID')}`;

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PackageDetail', { slug: item.slug })}>
      <View style={styles.cardImage}>
        <Ionicons name="airplane" size={32} color={COLORS.primary} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.duration_days}H/{item.duration_nights}M</Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={2}>{item.name}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={14} color={COLORS.gray} />
          <Text style={styles.metaText}>Dari {item.departure_city}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={14} color={COLORS.gray} />
          <Text style={styles.metaText}>{item.category_name}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          <Text style={styles.perPerson}>/orang</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={COLORS.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari paket umroh..."
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={handleSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => { setSearch(''); handleSearch(); }}>
            <Ionicons name="close-circle" size={20} color={COLORS.gray} />
          </TouchableOpacity>
        )}
      </View>

      {loading && packages.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={packages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onEndReached={() => { if (hasMore) { setPage(p => p + 1); fetchPackages(page + 1); } }}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            <View style={styles.center}>
              <Ionicons name="folder-open-outline" size={48} color={COLORS.grayMedium} />
              <Text style={styles.emptyText}>Tidak ada paket ditemukan</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    margin: 16, marginBottom: 8, paddingHorizontal: 14, borderRadius: 10,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1, shadowRadius: 2,
  },
  searchInput: { flex: 1, paddingVertical: 12, paddingHorizontal: 10, fontSize: 14 },
  list: { padding: 16, paddingTop: 8 },
  card: {
    backgroundColor: '#fff', borderRadius: 12, marginBottom: 14, overflow: 'hidden',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1, shadowRadius: 3,
  },
  cardImage: {
    height: 120, backgroundColor: COLORS.primaryLight, justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute', top: 10, right: 10, backgroundColor: COLORS.primary,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  cardBody: { padding: 14 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  metaText: { fontSize: 13, color: COLORS.gray, marginLeft: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 8 },
  price: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary },
  perPerson: { fontSize: 12, color: COLORS.gray, marginLeft: 4 },
  emptyText: { fontSize: 14, color: COLORS.gray, marginTop: 12 },
});
