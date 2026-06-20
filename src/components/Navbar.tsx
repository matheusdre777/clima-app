import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

interface NavbarProps {
  onRefresh: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRefresh }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ClimaApp</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onRefresh} style={styles.button}>
          <Feather name="refresh-cw" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Feather name="settings" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1E3A8A',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  actions: {
    flexDirection: 'row',
  },
  button: {
    marginLeft: 16,
  },
});