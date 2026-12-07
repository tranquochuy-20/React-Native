
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ count }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>XIN CHÀO!</Text>
        <Text style={styles.title}>Ghi chú của tôi</Text>
        <Text style={styles.subtitle}>
          Bạn có {count} ghi chú
        </Text>
      </View>

      <View style={styles.icon}>
        <Ionicons name="document-text" size={30} color="#6750E8" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  greeting: {
    color: '#8C83B5',
    fontSize: 12,
    fontWeight: 'bold'
  },
  title: {
    color: '#25213E',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 5
  },
  subtitle: {
    color: '#88849C',
    marginTop: 5
  },
  icon: {
    backgroundColor: '#E9E5FF',
    padding: 15,
    borderRadius: 18
  }
});
