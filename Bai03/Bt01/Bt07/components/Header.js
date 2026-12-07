
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.subtitle}>XIN CHÀO!</Text>
        <Text style={styles.title}>GPS Tracker</Text>
        <Text style={styles.description}>
          Theo dõi hành trình của bạn
        </Text>
      </View>

      <View style={styles.icon}>
        <Ionicons
          name="navigate"
          size={32}
          color="#536DFE"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  subtitle: {
    color: '#8A91B5',
    fontWeight: 'bold',
    fontSize: 12
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#252B50',
    marginTop: 5
  },
  description: {
    color: '#9298B3',
    marginTop: 5
  },
  icon: {
    backgroundColor: '#E4E9FF',
    padding: 16,
    borderRadius: 20
  }
});
