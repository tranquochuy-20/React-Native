
import React from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet
} from 'react-native';

export default function ClassManager({
  classes,
  onAdd,
  onEdit,
  onDelete
}) {
  return (
    <View>
      <Text style={styles.title}>🏫 Quản lý lớp học</Text>

      <TouchableOpacity style={styles.add} onPress={onAdd}>
        <Text style={styles.buttonText}>＋ Thêm lớp học</Text>
      </TouchableOpacity>

      {classes.map(item => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.code}>Mã lớp: {item.id}</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.edit}
              onPress={() => onEdit(item)}
            >
              <Text style={styles.buttonText}>✏️ Sửa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.delete}
              onPress={() => onDelete(item.id)}
            >
              <Text style={styles.buttonText}>🗑 Xóa</Text>
            </TouchableOpacity>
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
  add: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 15
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  code: {
    color: '#64748B',
    marginTop: 6
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12
  },
  edit: {
    flex: 1,
    backgroundColor: '#0D9488',
    padding: 11,
    alignItems: 'center',
    borderRadius: 8
  },
  delete: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 11,
    alignItems: 'center',
    borderRadius: 8
  }
});
