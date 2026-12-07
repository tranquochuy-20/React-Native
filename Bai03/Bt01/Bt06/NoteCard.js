
import React, { useRef } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, PanResponder
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function NoteCard({
  note, onPress, onDelete, onImportant, onCopy
}) {
  const responder = useRef(null);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -70) {
          onDelete();
        } else if (gesture.dx > 70) {
          onImportant();
        }
      }
    })
  ).current;

  return (
    <View
      ref={responder}
      {...panResponder.panHandlers}
      style={styles.card}
    >
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={styles.content}
      >
        <View style={styles.top}>
          <Text style={styles.title} numberOfLines={1}>
            {note.title || 'Không có tiêu đề'}
          </Text>

          {note.important && (
            <Ionicons name="star" size={19} color="#F5AE36" />
          )}
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {note.content}
        </Text>

        <View style={styles.bottom}>
          <Text style={styles.category}>{note.category}</Text>

          <Text style={styles.date}>
            {new Date(note.updatedAt).toLocaleDateString('vi-VN')}
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity onPress={onCopy}>
          <Ionicons name="copy-outline" size={21} color="#6750E8" />
        </TouchableOpacity>

        <TouchableOpacity onPress={onImportant}>
          <Ionicons
            name={note.important ? 'star' : 'star-outline'}
            size={21}
            color="#F5AE36"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete}>
          <Ionicons name="trash-outline" size={21} color="#E74C62" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    marginBottom: 13,
    padding: 15,
    elevation: 2
  },
  content: {
    marginBottom: 12
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#302B49',
    flex: 1
  },
  description: {
    fontSize: 14,
    color: '#858198',
    marginTop: 9,
    lineHeight: 21
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 13
  },
  category: {
    color: '#6750E8',
    fontSize: 12,
    fontWeight: 'bold'
  },
  date: {
    color: '#AAA6B8',
    fontSize: 11
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 23,
    borderTopWidth: 1,
    borderTopColor: '#F0EFF5',
    paddingTop: 12
  }
});
