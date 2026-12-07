
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TripStats({
  distance,
  startTime,
  tracking
}) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!tracking) return;

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [tracking]);

  const elapsed = tracking && startTime
    ? Math.floor((now - startTime) / 1000)
    : 0;

  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = elapsed % 60;

  const timeText = [
    String(hours).padStart(2, '0'),
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0')
  ].join(':');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>THỐNG KÊ HÀNH TRÌNH</Text>

      <View style={styles.row}>
        <View style={styles.box}>
          <Ionicons name="speedometer-outline" size={27} color="#536DFE" />
          <Text style={styles.label}>Quãng đường</Text>
          <Text style={styles.value}>{(distance / 1000).toFixed(3)}</Text>
          <Text style={styles.unit}>Kilomet (km)</Text>
        </View>

        <View style={styles.box}>
          <Ionicons name="time-outline" size={27} color="#16A67A" />
          <Text style={styles.label}>Thời gian</Text>
          <Text style={styles.value}>{timeText}</Text>
          <Text style={styles.unit}>Giờ : Phút : Giây</Text>
        </View>
      </View>

      <View style={[
        styles.status,
        { backgroundColor: tracking ? '#E0F8ED' : '#ECEEFF' }
      ]}>
        <View style={[
          styles.dot,
          { backgroundColor: tracking ? '#16A67A' : '#536DFE' }
        ]} />

        <Text style={[
          styles.statusText,
          { color: tracking ? '#16A67A' : '#536DFE' }
        ]}>
          {tracking ? 'Đang theo dõi hành trình' : 'Chưa bắt đầu hành trình'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { margin: 17, marginTop: 22 },
  heading: {
    color: '#7E86A7',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 12
  },
  row: { flexDirection: 'row', gap: 12 },
  box: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    elevation: 2
  },
  label: { color: '#9298B3', fontSize: 12, marginTop: 12 },
  value: {
    color: '#252B50',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 5
  },
  unit: { color: '#A3A8BE', fontSize: 10, marginTop: 4 },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 12,
    marginTop: 13
  },
  dot: { width: 9, height: 9, borderRadius: 5 },
  statusText: { fontWeight: 'bold', marginLeft: 9, fontSize: 12 }
});
