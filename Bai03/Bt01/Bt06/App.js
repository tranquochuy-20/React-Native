
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  FlatList, Alert, AppState, Keyboard,
  SafeAreaView, StatusBar
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import EmptyState from './components/EmptyState';

const STORAGE_KEY = 'OFFLINE_NOTES';
const DRAFT_KEY = 'OFFLINE_NOTE_DRAFT';

const EMPTY_DRAFT = {
  title: '',
  content: '',
  category: 'Cá nhân'
};

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [editing, setEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);

  const [draft, setDraft] = useState(EMPTY_DRAFT);

  const notesRef = useRef([]);
  const draftRef = useRef(EMPTY_DRAFT);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    notesRef.current = notes;
  }, [notes]);

  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);

  // Tải dữ liệu một lần khi mở ứng dụng
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedNotes = await AsyncStorage.getItem(STORAGE_KEY);
        const savedDraft = await AsyncStorage.getItem(DRAFT_KEY);

        if (savedNotes) {
          const data = JSON.parse(savedNotes);
          setNotes(data);
          notesRef.current = data;
        }

        if (savedDraft) {
          const data = JSON.parse(savedDraft);
          setDraft(data);
          draftRef.current = data;
          setHasDraft(true);
        }
      } catch (error) {
        console.log('Lỗi tải dữ liệu:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadData();

    const subscription = AppState.addEventListener(
      'change',
      async nextState => {
        if (
          appState.current === 'active' &&
          (nextState === 'inactive' || nextState === 'background')
        ) {
          try {
            await AsyncStorage.setItem(
              STORAGE_KEY,
              JSON.stringify(notesRef.current)
            );

            if (
              draftRef.current.title.trim() ||
              draftRef.current.content.trim()
            ) {
              await AsyncStorage.setItem(
                DRAFT_KEY,
                JSON.stringify(draftRef.current)
              );
            }
          } catch (error) {
            console.log('Lỗi tự động lưu:', error);
          }
        }

        appState.current = nextState;
      }
    );

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!loaded || !editing) return;

    const save = async () => {
      try {
        if (draft.title.trim() || draft.content.trim()) {
          await AsyncStorage.setItem(
            DRAFT_KEY,
            JSON.stringify(draft)
          );
          setHasDraft(true);
        } else {
          await AsyncStorage.removeItem(DRAFT_KEY);
          setHasDraft(false);
        }
      } catch (error) {
        console.log('Lỗi lưu bản nháp:', error);
      }
    };

    save();
  }, [draft, editing, loaded]);

  const saveNotes = async data => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );
    } catch (error) {
      console.log(error);
    }
  };

  const updateNotes = async data => {
    notesRef.current = data;
    setNotes(data);
    await saveNotes(data);
  };

  const openEditor = () => {
    setCurrentNote(null);
    setDraft(EMPTY_DRAFT);
    draftRef.current = EMPTY_DRAFT;
    setEditing(true);
  };

  const editNote = note => {
    const data = {
      title: note.title,
      content: note.content,
      category: note.category
    };

    setCurrentNote(note);
    setDraft(data);
    draftRef.current = data;
    setEditing(true);
  };

  const restoreDraft = () => {
    setCurrentNote(null);
    setEditing(true);
  };

  const saveNote = async () => {
    if (!draft.title.trim() && !draft.content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung!');
      return;
    }

    let data;

    if (currentNote) {
      data = notes.map(note =>
        note.id === currentNote.id
          ? {
              ...note,
              ...draft,
              updatedAt: new Date().toISOString()
            }
          : note
      );
    } else {
      data = [
        {
          id: Date.now().toString(),
          ...draft,
          important: false,
          updatedAt: new Date().toISOString()
        },
        ...notes
      ];
    }

    await updateNotes(data);
    await AsyncStorage.removeItem(DRAFT_KEY);

    setHasDraft(false);
    setDraft(EMPTY_DRAFT);
    draftRef.current = EMPTY_DRAFT;
    setCurrentNote(null);
    setEditing(false);
    Keyboard.dismiss();

    Alert.alert('Thành công', 'Đã lưu ghi chú!');
  };

  const deleteNote = id => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa ghi chú này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            const data = notes.filter(note => note.id !== id);
            await updateNotes(data);
          }
        }
      ]
    );
  };

  const toggleImportant = async id => {
    const data = notes.map(note =>
      note.id === id
        ? { ...note, important: !note.important }
        : note
    );

    await updateNotes(data);
  };

  const copyNote = async note => {
    await Clipboard.setStringAsync(
      note.title + '\n' + note.content
    );

    Alert.alert('Thông báo', 'Đã sao chép ghi chú!');
  };

  const pasteNote = async () => {
    const text = await Clipboard.getStringAsync();

    if (!text) {
      Alert.alert('Thông báo', 'Clipboard đang trống!');
      return;
    }

    setDraft(prev => ({
      ...prev,
      content: prev.content
        ? prev.content + '\n' + text
        : text
    }));
  };

  const filteredNotes = notes.filter(note => {
    const keyword = search.toLowerCase();

    const matchSearch =
      note.title.toLowerCase().includes(keyword) ||
      note.content.toLowerCase().includes(keyword);

    const matchCategory =
      category === 'Tất cả' ||
      (category === 'Quan trọng'
        ? note.important
        : note.category === category);

    return matchSearch && matchCategory;
  });

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Text>Đang tải ghi chú...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F5F7FF"
        barStyle="dark-content"
      />

      {editing ? (
        <NoteEditor
          draft={draft}
          setDraft={setDraft}
          onSave={saveNote}
          onCancel={() => {
            setEditing(false);
            Keyboard.dismiss();
          }}
          onPaste={pasteNote}
          isEditing={!!currentNote}
        />
      ) : (
        <>
          <Header count={notes.length} />

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <CategoryFilter
            selected={category}
            setSelected={setCategory}
          />

          {hasDraft && (
            <TouchableOpacity
              style={styles.restore}
              onPress={restoreDraft}
            >
              <Ionicons
                name="document-text-outline"
                size={20}
                color="#6750E8"
              />
              <Text style={styles.restoreText}>
                Tiếp tục bản nháp chưa lưu
              </Text>
            </TouchableOpacity>
          )}

          <FlatList
            data={filteredNotes}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <NoteCard
                note={item}
                onPress={() => editNote(item)}
                onDelete={() => deleteNote(item.id)}
                onImportant={() => toggleImportant(item.id)}
                onCopy={() => copyNote(item)}
              />
            )}
            ListEmptyComponent={<EmptyState />}
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={openEditor}
          >
            <Ionicons name="add" size={28} color="#FFFFFF" />
            <Text style={styles.addText}>Tạo ghi chú</Text>
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF'
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  list: {
    padding: 16,
    paddingBottom: 100
  },
  restore: {
    marginHorizontal: 18,
    marginTop: 12,
    padding: 13,
    backgroundColor: '#EAE6FF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  restoreText: {
    color: '#6750E8',
    fontWeight: 'bold',
    marginLeft: 8
  },
  addButton: {
    position: 'absolute',
    bottom: 22,
    right: 20,
    backgroundColor: '#6750E8',
    borderRadius: 30,
    paddingHorizontal: 22,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 5
  },
  addText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 7
  }
});
