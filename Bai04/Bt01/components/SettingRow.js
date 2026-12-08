
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingRow({ title, children, dark }) {
  return (
    <View style={[
      styles.container,
      { backgroundColor: dark ? '#292929' : '#FFFFFF' }
    ]}>
      <Text style={[
        styles.title,
        { color: dark ? '#FFFFFF' : '#222222' }
      ]}>
        {title}
      </Text>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
