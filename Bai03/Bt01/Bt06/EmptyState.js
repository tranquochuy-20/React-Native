
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="document-text-outline"
        size={65}
        color="#B9B1E8"
      />

      <Text style={styles.title}>
        Chưa có ghi chú nào
      </Text>

      <Text style={styles.subtitle}>
        Hãy tạo ghi chú đầu tiên của bạn nhé!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 65
  },
  title: {
    color: '#302B49',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15
  },
  subtitle: {
    color: '#9994AA',
    marginTop: 8,
    fontSize: 13
  }
});
