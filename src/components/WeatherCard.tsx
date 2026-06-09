import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { WeatherData } from '../utils/types';
import { WeatherIcon } from './WeatherIcon';

interface WeatherCardProps {
  weather: WeatherData;
  onPress: () => void;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.cityName}>{weather.name}</Text>
      
      <View style={styles.mainInfo}>
        <WeatherIcon iconCode={weather.weather[0].icon} size={64} />
        <Text style={styles.temperature}>{Math.round(weather.main.temp)}°C</Text>
      </View>

      <Text style={styles.description}>
        {weather.weather[0].description.charAt(0).toUpperCase() + weather.weather[0].description.slice(1)}
      </Text>

      <View style={styles.minMaxContainer}>
        <Text style={styles.minMaxText}>Min: {Math.round(weather.main.temp_min)}°C</Text>
        <Text style={styles.minMaxText}>Máx: {Math.round(weather.main.temp_max)}°C</Text>
      </View>

      <Text style={styles.detailsButton}>Toque para ver detalhes</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
    marginVertical: 20,
  },
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  mainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 16,
  },
  description: {
    fontSize: 20,
    color: '#DBEAFE',
    marginBottom: 16,
  },
  minMaxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  minMaxText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  detailsButton: {
    color: '#EFF6FF',
    fontSize: 14,
    opacity: 0.8,
    marginTop: 8,
  },
});