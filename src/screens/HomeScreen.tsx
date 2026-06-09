import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWeather } from '../hooks/useWeather';
import { RootStackParamList } from '../utils/types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WeatherCard } from '../components/WeatherCard';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  // Lê a cidade padrão da variável de ambiente ou usa "São Paulo"
  const defaultCity = process.env.EXPO_PUBLIC_DEFAULT_CITY || 'São Paulo';
  const { weather, loading, refreshing, error, refetch } = useWeather(defaultCity);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Navbar onRefresh={refetch} />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refetch} tintColor="#fff" />
        }
      >
        {loading && !refreshing ? (
          <ActivityIndicator size="large" color="#3B82F6" style={styles.center} />
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : weather ? (
          <WeatherCard 
            weather={weather} 
            onPress={() => navigation.navigate('Details', { weather })} 
          />
        ) : (
          <View style={styles.center}>
            <Text style={styles.errorText}>Nenhum dado encontrado.</Text>
          </View>
        )}
      </ScrollView>

      <Footer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 16,
    textAlign: 'center',
  },
});