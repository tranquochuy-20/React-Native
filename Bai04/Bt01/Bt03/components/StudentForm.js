
import React from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, ScrollView, StyleSheet
} from 'react-native';

export default function StudentForm({
  visible,
  form,
  classes,
  onChange,
  onSave,
  onCancel,
  editing
}) {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>
          {editing ? '✏️ Sửa sinh viên' : '➕ Thêm sinh viên'}
        </Text>

        <Text style={styles.label}>Chọn lớp học</Text>

        {classes.map(item => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.classButton,
              String(form.class_id) === String(item.id) &&
                styles.selected
            ]}
            onPress={() => onChange('class_id', String(item.id))}
          >
            <Text>{item.name}</Text>
          </TouchableOpacity>
        ))}

        {[
          ['code', 'Mã sinh viên', 'SV021'],
          ['fullname', 'Họ và tên', 'Nhập họ tên'],
          ['email', 'Email', 'example@gmail.com'],
          ['phone', 'Số điện thoại', 'Nhập số điện thoại'],
          ['score', 'Điểm', '0 - 10']
        ].map(item => (
          <View key={item[0]}>
            <Text style={styles.label}>{item[1]}</Text>
            <TextInput
              style={styles.input}
              placeholder={item[2]}
              value={String(form[item[0]] ?? '')}
              onChangeText={value => onChange(item[0], value)}
              keyboardType={
                item[0] === 'score' ? 'decimal-pad' : 'default'
              }
            />
          </View>
        ))}

        <TouchableOpacity style={styles.save} onPress={onSave}>
          <Text style={styles.buttonText}>Lưu thông tin</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancel} onPress={onCancel}>
          <Text style={styles.cancelText}>Hủy</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 15,
    margin: 10
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1D4ED8'
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 7,
    color: '#334155'
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 12,
    borderRadius: 8
  },
  classButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    marginBottom: 6
  },
  selected: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB'
  },
  save: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 20
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  cancel: {
    backgroundColor: '#E2E8F0',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 10
  },
  cancelText: {
    color: '#334155',
    fontWeight: 'bold'
  }
});
