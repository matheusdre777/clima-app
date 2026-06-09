import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Footer: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ClimaApp v1.0.0</Text>
      <Text style={styles.text}>Desenvolvido com OpenWeatherMap API</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
  },
  text: {
    color: '#93C5FD',
    fontSize: 12,
    marginBottom: 4,
  },
});