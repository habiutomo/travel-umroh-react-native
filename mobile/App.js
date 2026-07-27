import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { AuthProvider } from './src/context/AuthContext';
import { COLORS } from './src/theme/colors';

import HomeScreen from './src/screens/HomeScreen';
import PackagesScreen from './src/screens/PackagesScreen';
import PackageDetailScreen from './src/screens/PackageDetailScreen';
import BookingScreen from './src/screens/BookingScreen';
import BookingConfirmScreen from './src/screens/BookingConfirmScreen';
import MyBookingsScreen from './src/screens/MyBookingsScreen';
import BookingDetailScreen from './src/screens/BookingDetailScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import AboutScreen from './src/screens/AboutScreen';
import FaqScreen from './src/screens/FaqScreen';
import BranchesScreen from './src/screens/BranchesScreen';
import WalletScreen from './src/screens/WalletScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Beranda') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Paket') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Booking Saya') iconName = focused ? 'receipt' : 'receipt-outline';
          else if (route.name === 'Profil') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} options={{ headerTitle: 'Umrona' }} />
      <Tab.Screen name="Paket" component={PackagesScreen} options={{ headerTitle: 'Paket Umroh' }} />
      <Tab.Screen name="Booking Saya" component={MyBookingsScreen} options={{ headerTitle: 'Booking Saya' }} />
      <Tab.Screen name="Profil" component={ProfileScreen} options={{ headerTitle: 'Profil' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.primary },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          <Stack.Screen name="Main" component={HomeTabs} options={{ headerShown: false }} />
          <Stack.Screen name="PackageDetail" component={PackageDetailScreen} options={{ headerTitle: 'Detail Paket' }} />
          <Stack.Screen name="Booking" component={BookingScreen} options={{ headerTitle: 'Pesan Paket' }} />
          <Stack.Screen name="BookingConfirm" component={BookingConfirmScreen} options={{ headerTitle: 'Konfirmasi Booking' }} />
          <Stack.Screen name="BookingDetail" component={BookingDetailScreen} options={{ headerTitle: 'Detail Booking' }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerTitle: 'Masuk' }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ headerTitle: 'Daftar' }} />
          <Stack.Screen name="About" component={AboutScreen} options={{ headerTitle: 'Tentang Umrona' }} />
          <Stack.Screen name="Faq" component={FaqScreen} options={{ headerTitle: 'Pusat Bantuan' }} />
          <Stack.Screen name="Branches" component={BranchesScreen} options={{ headerTitle: 'Kantor Perwakilan' }} />
          <Stack.Screen name="Wallet" component={WalletScreen} options={{ headerTitle: 'Dompet' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
