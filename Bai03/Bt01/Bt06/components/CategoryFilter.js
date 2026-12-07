
import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView
} from 'react-native';

const categories = [
  'Tất cả',
  'Cá nhân',
  'Học tập',
  'Công việc',
  'Quan trọng'
];

export default function CategoryFilter({
  selected,
  setSelected
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
    >
      {categories.map(item => (
        <TouchableOpacity
          key={item}
          onPress={() => setSelected(item)}
          style={[
            styles.item,
            selected === item && styles.active
          ]}
        >
          <Text
            style={[
              styles.text,
              selected === item && styles.activeText
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginTop: 18,
    marginLeft: 15,
    maxHeight: 43
  },
  item: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8
  },
  active: {
    backgroundColor: '#6750E8'
  },
  text: {
    color: '#77738C',
    fontSize: 13
  },
  activeText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
