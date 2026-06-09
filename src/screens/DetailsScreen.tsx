import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../utils/types';
import { WeatherIcon } from '../components/WeatherIcon';
import { Feather } from '@expo/vector-icons';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

interface Props {
  route: DetailsScreenRouteProp;
}

export const DetailsScreen: React.FC<Props> = ({ route }) => {
  const { weather } = route.params;

  // Formata o horário (Unix timestamp para string local)
  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <WeatherIcon iconCode={weather.weather[0].icon} size={80} />
          <Text style={styles.cityName}>{weather.name}</Text>
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
          <Text style={styles.description}>
            {weather.weather[0].description.toUpperCase()}
          </Text>
        </View>

        <View style={styles.grid}>
          <DetailItem icon="thermometer" label="Sensação" value={`${Math.round(weather.main.feels_like)}°C`} />
          <DetailItem icon="droplet" label="Umidade" value={`${weather.main.humidity}%`} />
          <DetailItem icon="wind" label="Vento" value={`${weather.wind.speed} m/s`} />
          <DetailItem icon="compass" label="Pressão" value={`${weather.main.pressure} hPa`} />
          <DetailItem icon="eye" label="Visibilidade" value={`${(weather.visibility / 1000).toFixed(1)} km`} />
          <DetailItem icon="sun" label="Nascer do sol" value={formatTime(weather.sys.sunrise)} />
          <DetailItem icon="moon" label="Pôr do sol" value={formatTime(weather.sys.sunset)} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const DetailItem = ({ icon, label, value }: { icon: keyof typeof Feather.glyphMap; label: string; value: string }) => (
  <View style={styles.detailBox}>
    <Feather name={icon} size={24} color="#60A5FA" />
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  container: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  cityName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  temp: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 8,
  },
  description: {
    fontSize: 18,
    color: '#93C5FD',
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailBox: {
    width: '48%',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  detailLabel: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 4,
  },
  detailValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});