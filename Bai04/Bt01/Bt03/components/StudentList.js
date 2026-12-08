
import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet
} from 'react-native';

export default function StudentList({
  students,
  onEdit,
  onDelete
}) {
  return (
    <View>
      <Text style={styles.heading}>
        Danh sách sinh viên ({students.length})
      </Text>

      {students.map(student => (
        <View key={student.id} style={styles.card}>
          <View style={styles.top}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {student.fullname}
              </Text>
              <Text style={styles.code}>
                Mã sinh viên: {student.code}
              </Text>
            </View>

            <Text style={styles.score}>
              ⭐ {student.score}
            </Text>
          </View>

          <Text style={styles.info}>
            🏫 Lớp: {student.class_name}
          </Text>

          <Text style={styles.info}>
            ✉️ {student.email}
          </Text>

          <Text style={styles.info}>
            📞 {student.phone}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.edit}
              onPress={() => onEdit(student)}
            >
              <Text style={styles.buttonText}>✏️ Sửa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.delete}
              onPress={() => onDelete(student.id)}
            >
              <Text style={styles.buttonText}>🗑 Xóa</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {students.length === 0 && (
        <Text style={styles.empty}>
          Không tìm thấy sinh viên!
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#1E293B'
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  code: {
    color: '#64748B',
    marginTop: 5
  },
  score: {
    color: '#D97706',
    fontWeight: 'bold'
  },
  info: {
    color: '#475569',
    marginTop: 8,
    fontSize: 13
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15
  },
  edit: {
    flex: 1,
    backgroundColor: '#0D9488',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center'
  },
  delete: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  empty: {
    textAlign: 'center',
    padding: 25,
    color: '#64748B'
  }
});
