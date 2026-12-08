
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Statistics({
  statistics,
  totalStudents,
  totalClasses,
  averageScore
}) {
  return (
    <View>
      <Text style={styles.title}>📊 Thống kê sinh viên</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          🏫 Tổng số lớp: {totalClasses}
        </Text>

        <Text style={styles.summaryText}>
          👨‍🎓 Tổng sinh viên: {totalStudents}
        </Text>

        <Text style={styles.summaryText}>
          ⭐ Điểm trung bình: {averageScore}
        </Text>
      </View>

      <Text style={styles.heading}>
        Thống kê chi tiết từng lớp
      </Text>

      {statistics.map(item => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.info}>
            Số lượng sinh viên: {item.total_students}
          </Text>

          <Text style={styles.info}>
            Điểm trung bình: {item.average_score ?? 'Chưa có'}
          </Text>

          <View style={styles.progressBackground}>
            <View style={[
              styles.progress,
              {
                width: `${Math.max(
                  0,
                  Math.min(100, Number(item.average_score || 0) * 10)
                )}%`
              }
            ]} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  summary: {
    backgroundColor: '#DBEAFE',
    padding: 16,
    borderRadius: 12,
    marginTop: 15
  },
  summaryText: {
    fontSize: 15,
    color: '#1E40AF',
    fontWeight: 'bold',
    marginVertical: 6
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 22,
    marginBottom: 10,
    color: '#1E293B'
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1E293B'
  },
  info: {
    color: '#475569',
    marginTop: 8
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden'
  },
  progress: {
    height: 9,
    backgroundColor: '#2563EB',
    borderRadius: 10
  }
});
