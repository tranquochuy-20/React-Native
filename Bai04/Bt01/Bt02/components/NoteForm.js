
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet
} from 'react-native';

export default function NoteForm({ initialNote, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Cá nhân');

  useEffect(() => {
    setTitle(initialNote ? initialNote.title : '');
    setContent(initialNote ? initialNote.content : '');
    setCategory(initialNote ? initialNote.category : 'Cá nhân');
  }, [initialNote]);

  function submit() {
    if (!title.trim() || !content.trim() || !category.trim()) {
      alert('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    onSave({
      id: initialNote ? initialNote.id : Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      category: category.trim(),
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {initialNote ? '✏️ SỬA GHI CHÚ' : '📝 THÊM GHI CHÚ'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề ghi chú"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.content]}
        placeholder="Nội dung ghi chú"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Danh mục"
        value={category}
        onChangeText={setCategory}
      />

      <View style={styles.actions}>
        <Pressable style={styles.save} onPress={submit}>
          <Text style={styles.btnText}>Lưu ghi chú</Text>
        </Pressable>

        <Pressable style={styles.cancel} onPress={onCancel}>
          <Text style={styles.btnText}>Hủy</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5145CD',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  content: {
    height: 90,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  save: {
    flex: 1,
    backgroundColor: '#6258E8',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancel: {
    backgroundColor: '#888',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
