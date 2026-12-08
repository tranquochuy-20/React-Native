
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>🎓 StudentApp</Text>
      <Text style={styles.title}>{title || 'Quản lý sinh viên'}</Text>
      <Text style={styles.subtitle}>
        {subtitle || 'Hệ thống quản lý lớp học và sinh viên'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1D4ED8',
    padding: 20,
    paddingTop: 15,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white'
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 12
  },
  subtitle: {
    fontSize: 12,
    color: '#DBEAFE',
    marginTop: 5
  }
});
