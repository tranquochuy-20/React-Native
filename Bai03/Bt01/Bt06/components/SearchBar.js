
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar({ search, setSearch }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={21} color="#8E8AA5" />

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
      />

      {search.length > 0 && (
        <Ionicons
          name="close-circle"
          size={20}
          color="#999"
          onPress={() => setSearch('')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15
  }
});
