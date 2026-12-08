
import React from 'react';
import {
  View, Text, Pressable, StyleSheet
} from 'react-native';

export default function NoteCard({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>

      <Text style={styles.content}>{item.content}</Text>

      <Text style={styles.date}>
        Mã: {item.id} | Cập nhật: {item.updatedAt}
      </Text>

      <View style={styles.actions}>
        <Pressable style={styles.edit} onPress={onEdit}>
          <Text style={styles.btnText}>✏️ Sửa</Text>
        </Pressable>

        <Pressable style={styles.delete} onPress={onDelete}>
          <Text style={styles.btnText}>🗑 Xóa</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 12,
    borderRadius: 14,
    elevation: 3,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#26345C',
    flex: 1,
  },
  category: {
    color: '#6C63FF',
    fontWeight: 'bold',
  },
  content: {
    marginTop: 10,
    fontSize: 14,
    color: '#555',
  },
  date: {
    marginTop: 10,
    color: '#999',
    fontSize: 11,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 10,
  },
  edit: {
    backgroundColor: '#E9E7FF',
    padding: 9,
    borderRadius: 8,
  },
  delete: {
    backgroundColor: '#FFE6E6',
    padding: 9,
    borderRadius: 8,
  },
  btnText: {
    fontWeight: 'bold',
  },
});
