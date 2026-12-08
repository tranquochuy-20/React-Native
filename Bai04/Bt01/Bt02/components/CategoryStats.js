
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CategoryStats({ notes }) {
  const stats = {};

  notes.forEach(note => {
    stats[note.category] = (stats[note.category] || 0) + 1;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📊 Thống kê danh mục</Text>

      <View style={styles.list}>
        {Object.keys(stats).map(category => (
          <View key={category} style={styles.item}>
            <Text style={styles.name}>{category}</Text>
            <Text style={styles.count}>{stats[category]} ghi chú</Text>
          </View>
        ))}

        {Object.keys(stats).length === 0 && (
          <Text>Chưa có dữ liệu thống kê</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EDEBFF',
    padding: 15,
    borderRadius: 14,
    marginBottom: 15,
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#5145CD',
    marginBottom: 10,
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 9,
  },
  name: {
    fontWeight: 'bold',
    color: '#333',
  },
  count: {
    color: '#6258E8',
    marginTop: 4,
  },
});
