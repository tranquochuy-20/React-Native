
import React, {
  useState,
  useEffect,
  useCallback
} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';
import CategoryStats from './components/CategoryStats';

const NOTES_FILE =
  FileSystem.documentDirectory + 'notes.json';

const BACKUP_FILE =
  FileSystem.documentDirectory + 'notes_backup.json';

const SAMPLE_NOTES = [
  {
    id: '01',
    title: 'Học React Native',
    content: 'Ôn tập component và props.',
    category: 'Học tập',
    updatedAt: '08/12/2026'
  },
  {
    id: '02',
    title: 'Bài tập JavaScript',
    content: 'Thực hành useState và useEffect.',
    category: 'Học tập',
    updatedAt: '08/12/2026'
  },
  {
    id: '03',
    title: 'Mua sách',
    content: 'Mua sách lập trình React Native.',
    category: 'Cá nhân',
    updatedAt: '08/12/2026'
  },
  {
    id: '04',
    title: 'Làm bài tập',
    content: 'Hoàn thành bài thực hành số 4.',
    category: 'Học tập',
    updatedAt: '08/12/2026'
  },
  {
    id: '05',
    title: 'Lịch họp nhóm',
    content: 'Trao đổi bài tập cùng các bạn.',
    category: 'Công việc',
    updatedAt: '08/12/2026'
  },
  {
    id: '06',
    title: 'Đọc tài liệu',
    content: 'Tìm hiểu về FlatList.',
    category: 'Học tập',
    updatedAt: '08/12/2026'
  },
  {
    id: '07',
    title: 'Kế hoạch tuần',
    content: 'Sắp xếp công việc trong tuần.',
    category: 'Cá nhân',
    updatedAt: '08/12/2026'
  },
  {
    id: '08',
    title: 'Thiết kế ứng dụng',
    content: 'Hoàn thiện giao diện NotebookApp.',
    category: 'Công việc',
    updatedAt: '08/12/2026'
  },
  {
    id: '09',
    title: 'Ôn thi',
    content: 'Ôn lại kiến thức lập trình.',
    category: 'Học tập',
    updatedAt: '08/12/2026'
  },
  {
    id: '10',
    title: 'Ghi chú cá nhân',
    content: 'Lưu lại những việc cần làm.',
    category: 'Cá nhân',
    updatedAt: '08/12/2026'
  }
];

function validateNotes(data) {
  return (
    Array.isArray(data) &&
    data.every(note =>
      note &&
      typeof note.id === 'string' &&
      typeof note.title === 'string' &&
      typeof note.content === 'string' &&
      typeof note.category === 'string' &&
      typeof note.updatedAt === 'string'
    )
  );
}

export default function App() {

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');

  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState('');

  const [confirmClear, setConfirmClear] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  function showMessage(text) {
    setMessage(text);
  }

  const loadNotes = useCallback(async () => {
    try {

      const info =
        await FileSystem.getInfoAsync(NOTES_FILE);

      if (info.exists) {

        const content =
          await FileSystem.readAsStringAsync(NOTES_FILE);

        const data = JSON.parse(content);

        if (!validateNotes(data)) {
          throw new Error('Dữ liệu ghi chú không hợp lệ');
        }

        setNotes(data);

      } else {

        setNotes(SAMPLE_NOTES);

        await FileSystem.writeAsStringAsync(
          NOTES_FILE,
          JSON.stringify(SAMPLE_NOTES, null, 2)
        );

      }

    } catch (error) {

      console.log('Lỗi đọc dữ liệu:', error);

      setNotes(SAMPLE_NOTES);

      try {
        await FileSystem.writeAsStringAsync(
          NOTES_FILE,
          JSON.stringify(SAMPLE_NOTES, null, 2)
        );
      } catch (saveError) {
        console.log('Lỗi tạo file:', saveError);
      }

      setMessage('Đã tải dữ liệu mẫu.');

    } finally {

      setLoading(false);

    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const saveNotes = useCallback(async () => {

    try {

      await FileSystem.writeAsStringAsync(
        NOTES_FILE,
        JSON.stringify(notes, null, 2)
      );

    } catch (error) {

      console.log('Lỗi lưu dữ liệu:', error);
      setMessage('Không thể lưu dữ liệu!');

    }

  }, [notes]);

  useEffect(() => {

    if (!loading) {
      saveNotes();
    }

  }, [notes, loading, saveNotes]);


  function handleSave(note) {

    let updatedNotes;

    if (editingNote) {

      updatedNotes = notes.map(item =>
        item.id === note.id ? note : item
      );

    } else {

      updatedNotes = [note, ...notes];

    }

    setNotes(updatedNotes);

    setShowForm(false);
    setEditingNote(null);

    showMessage('Đã lưu ghi chú thành công!');

  }


  function deleteNote(id) {
    setDeleteId(id);
  }

  async function confirmDeleteNote() {

    try {

      const updatedNotes =
        notes.filter(note => note.id !== deleteId);

      await FileSystem.writeAsStringAsync(
        NOTES_FILE,
        JSON.stringify(updatedNotes, null, 2)
      );

      setNotes(updatedNotes);
      setDeleteId(null);

      showMessage('Đã xóa ghi chú thành công!');

    } catch (error) {

      console.log('Lỗi xóa ghi chú:', error);
      showMessage('Không thể xóa ghi chú!');

    }
  }

  async function backupNotes() {

    try {

      await FileSystem.writeAsStringAsync(
        BACKUP_FILE,
        JSON.stringify(notes, null, 2)
      );

      showMessage(
        'Sao lưu thành công ' +
        notes.length +
        ' ghi chú!'
      );

    } catch (error) {

      console.log('Lỗi sao lưu:', error);

      showMessage('Không thể sao lưu dữ liệu!');

    }
  }

  async function restoreNotes() {

    try {

      const info =
        await FileSystem.getInfoAsync(BACKUP_FILE);

      if (!info.exists) {

        showMessage('Chưa có dữ liệu sao lưu!');

        return;
      }

      const content =
        await FileSystem.readAsStringAsync(BACKUP_FILE);

      const data = JSON.parse(content);

      if (!validateNotes(data)) {
        throw new Error('Dữ liệu sao lưu không hợp lệ');
      }

      await FileSystem.writeAsStringAsync(
        NOTES_FILE,
        JSON.stringify(data, null, 2)
      );

      setNotes(data);

      setConfirmClear(false);
      setDeleteId(null);

      showMessage(
        'Khôi phục thành công ' +
        data.length +
        ' ghi chú!'
      );

    } catch (error) {

      console.log('Lỗi khôi phục:', error);

      showMessage('Không thể khôi phục dữ liệu!');

    }
  }
  function clearNotes() {
    setConfirmClear(true);
  }

  async function confirmDeleteAll() {

    try {

      await FileSystem.writeAsStringAsync(
        NOTES_FILE,
        JSON.stringify([], null, 2)
      );

      setNotes([]);

      setConfirmClear(false);

      setShowForm(false);
      setEditingNote(null);

      showMessage('Đã xóa toàn bộ ghi chú!');

    } catch (error) {

      console.log('Lỗi xóa tất cả:', error);

      showMessage('Không thể xóa dữ liệu!');

    }
  }

  const filteredNotes = notes.filter(note => {

    const keyword = search.toLowerCase().trim();

    return (
      note.title.toLowerCase().includes(keyword) ||
      note.content.toLowerCase().includes(keyword) ||
      note.category.toLowerCase().includes(keyword)
    );

  });

  if (loading) {

    return (

      <View style={styles.loading}>

        <ActivityIndicator
          size="large"
          color="#6258E8"
        />

        <Text style={styles.loadingText}>
          Đang tải ghi chú...
        </Text>

      </View>

    );
  }

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          📒 NotebookApp
        </Text>

        <Text style={styles.subtitle}>
          Quản lý ghi chú cá nhân
        </Text>

      </View>
}

      <View style={styles.summary}>

        <Text style={styles.summaryText}>
          📝 Tổng số ghi chú: {notes.length}
        </Text>

      </View>

      <CategoryStats notes={notes} />


      {showForm ? (

        <NoteForm
          initialNote={editingNote}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingNote(null);
          }}
        />

      ) : (

        <Pressable
          style={styles.addButton}
          onPress={() => {
            setEditingNote(null);
            setShowForm(true);
          }}
        >

          <Text style={styles.buttonText}>
            ＋ Thêm ghi chú mới
          </Text>

        </Pressable>

      )}

      <TextInput
        style={styles.search}
        placeholder="🔍 Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.backupRow}>

        <Pressable
          style={styles.backupButton}
          onPress={backupNotes}
        >

          <Text style={styles.buttonText}>
            💾 Sao lưu
          </Text>

        </Pressable>

        <Pressable
          style={styles.restoreButton}
          onPress={restoreNotes}
        >

          <Text style={styles.buttonText}>
            📥 Khôi phục
          </Text>

        </Pressable>

        <Pressable
          style={styles.clearButton}
          onPress={clearNotes}
        >

          <Text style={styles.buttonText}>
            🗑 Xóa tất cả
          </Text>

        </Pressable>

      </View>

      {message !== '' && (

        <View style={styles.messageBox}>

          <Text style={styles.messageText}>
            {message}
          </Text>

          <Pressable
            onPress={() => setMessage('')}
          >

            <Text style={styles.closeMessage}>
              ✕
            </Text>

          </Pressable>

        </View>

      )}

      {confirmClear && (

        <View style={styles.confirmBox}>

          <Text style={styles.confirmTitle}>
            ⚠️ XÁC NHẬN XÓA
          </Text>

          <Text style={styles.confirmText}>
            Bạn có chắc chắn muốn xóa toàn bộ ghi chú không?
          </Text>

          <View style={styles.confirmRow}>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setConfirmClear(false)}
            >

              <Text style={styles.buttonText}>
                Hủy
              </Text>

            </Pressable>

            <Pressable
              style={styles.confirmDeleteButton}
              onPress={confirmDeleteAll}
            >

              <Text style={styles.buttonText}>
                Xác nhận xóa
              </Text>

            </Pressable>

          </View>

        </View>

      )}

      {deleteId !== null && (

        <View style={styles.confirmBox}>

          <Text style={styles.confirmText}>
            Bạn có chắc chắn muốn xóa ghi chú này?
          </Text>

          <View style={styles.confirmRow}>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setDeleteId(null)}
            >

              <Text style={styles.buttonText}>
                Hủy
              </Text>

            </Pressable>

            <Pressable
              style={styles.confirmDeleteButton}
              onPress={confirmDeleteNote}
            >

              <Text style={styles.buttonText}>
                Xóa
              </Text>

            </Pressable>

          </View>

        </View>

      )}

      <Text style={styles.listTitle}>
        DANH SÁCH GHI CHÚ ({filteredNotes.length})
      </Text>

      <FlatList
        style={styles.flatList}
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (

          <NoteCard
            item={item}
            onEdit={() => {
              setEditingNote(item);
              setShowForm(true);
            }}
            onDelete={() => deleteNote(item.id)}
          />

        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={true}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        ListEmptyComponent={

          <Text style={styles.empty}>
            Không tìm thấy ghi chú nào!
          </Text>

        }
      />

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F3FC',
    paddingHorizontal: 15,
    paddingTop: 15
  },

  header: {
    backgroundColor: '#6258E8',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#E4E1FF',
    marginTop: 5,
    fontSize: 14
  },

  summary: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12
  },

  summaryText: {
    color: '#5145CD',
    fontSize: 16,
    fontWeight: 'bold'
  },

  addButton: {
    backgroundColor: '#6258E8',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13
  },

  search: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#DDD'
  },

  backupRow: {
    flexDirection: 'row',
    gap: 7,
    marginBottom: 12
  },

  backupButton: {
    flex: 1,
    backgroundColor: '#278B70',
    padding: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9
  },

  restoreButton: {
    flex: 1,
    backgroundColor: '#2878C8',
    padding: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9
  },

  clearButton: {
    flex: 1,
    backgroundColor: '#D94C58',
    padding: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9
  },

  messageBox: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#81C784',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  messageText: {
    color: '#26733B',
    fontWeight: 'bold',
    fontSize: 13,
    flex: 1
  },

  closeMessage: {
    color: '#26733B',
    fontWeight: 'bold',
    paddingLeft: 10,
    fontSize: 16
  },

  confirmBox: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDD'
  },

  confirmTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#D94C58',
    textAlign: 'center',
    marginBottom: 10
  },

  confirmText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 14,
    color: '#333'
  },

  confirmRow: {
    flexDirection: 'row',
    gap: 10
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#888888',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },

  confirmDeleteButton: {
    flex: 1,
    backgroundColor: '#D94C58',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },

  listTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#5145CD',
    marginBottom: 10
  },

  flatList: {
    flex: 1
  },

  list: {
    paddingBottom: 30
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#888',
    fontSize: 15
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10
  },

  loadingText: {
    color: '#6258E8',
    fontSize: 15
  }

});
