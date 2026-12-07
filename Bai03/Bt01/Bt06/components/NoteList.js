
import React from 'react';
import { FlatList } from 'react-native';
import NoteCard from './NoteCard';
import EmptyState from './EmptyState';

export default function NoteList({
  notes,
  onPress,
  onDelete,
  onImportant,
  onCopy
}) {
  return (
    <FlatList
      data={notes}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <NoteCard
          note={item}
          onPress={() => onPress(item)}
          onDelete={() => onDelete(item.id)}
          onImportant={() => onImportant(item.id)}
          onCopy={() => onCopy(item)}
        />
      )}
      ListEmptyComponent={<EmptyState />}
    />
  );
}
