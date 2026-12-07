
import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Keyboard
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const categories = ['Cá nhân', 'Học tập', 'Công việc'];

export default function NoteEditor({
  draft,
  setDraft,
  onSave,
  onCancel,
  onPaste,
  isEditing
}) {
  const update = (key, value) => {
    setDraft(prev => ({ ...prev, [key]: value }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel}>
          <Ionicons name="arrow-back" size={25} color="#302B49" />
        </TouchableOpacity>

        <Text style={styles.heading}>
          {isEditing ? 'Sửa ghi chú' : 'Ghi chú mới'}
        </Text>

        <TouchableOpacity onPress={onSave}>
          <Text style={styles.save}>Lưu</Text>
        </TouchableOpacity>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        <TextInput
          style={styles.title}
          placeholder="Tiêu đề ghi chú..."
          value={draft.title}
          onChangeText={value => update('title', value)}
        />

        <Text style={styles.label}>Danh mục</Text>

        <View style={styles.categories}>
          {categories.map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.category,
                draft.category === item && styles.selected
              ]}
              onPress={() => update('category', item)}
            >
              <Text style={[
                styles.categoryText,
                draft.category === item && styles.selectedText
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Nội dung</Text>

        <TextInput
          style={styles.content}
          placeholder="Nhập nội dung ghi chú tại đây..."
          multiline
          textAlignVertical="top"
          value={draft.content}
          onChangeText={value => update('content', value)}
        />

        <TouchableOpacity style={styles.paste} onPress={onPaste}>
          <Ionicons name="clipboard-outline" size={20} color="#6750E8" />
          <Text style={styles.pasteText}>Dán từ Clipboard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.hideKeyboard}
          onPress={() => Keyboard.dismiss()}
        >
          <Text style={{ color: '#77738C' }}>Ẩn bàn phím</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
    padding: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    marginTop: 10
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#302B49'
  },
  save: {
    color: '#6750E8',
    fontSize: 17,
    fontWeight: 'bold'
  },
  title: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    fontSize: 20,
    fontWeight: 'bold'
  },
  label: {
    fontWeight: 'bold',
    color: '#302B49',
    marginTop: 25,
    marginBottom: 12
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  category: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12
  },
  selected: {
    backgroundColor: '#6750E8'
  },
  categoryText: {
    color: '#77738C'
  },
  selectedText: {
    color: '#FFFFFF'
  },
  content: {
    height: 250,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    fontSize: 15,
    lineHeight: 23
  },
  paste: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    marginTop: 18,
    backgroundColor: '#EAE6FF',
    borderRadius: 13
  },
  pasteText: {
    color: '#6750E8',
    marginLeft: 8,
    fontWeight: 'bold'
  },
  hideKeyboard: {
    alignItems: 'center',
    padding: 15
  }
});
