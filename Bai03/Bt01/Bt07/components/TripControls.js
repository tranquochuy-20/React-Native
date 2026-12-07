
import React from 'react';

import {
  View, Text, TouchableOpacity,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function TripControls({
  tracking,
  onStart,
  onStop
}) {
  return (
    <View style={styles.container}>
      {!tracking ? (
        <TouchableOpacity
          style={[styles.button, styles.start]}
          onPress={onStart}
        >
          <Ionicons
            name="play-circle"
            size={27}
            color="#FFFFFF"
          />
          <Text style={styles.buttonText}>
            BẮT ĐẦU HÀNH TRÌNH
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[styles.button, styles.stop]}
          onPress={onStop}
        >
          <Ionicons
            name="stop-circle"
            size={27}
            color="#FFFFFF"
          />
          <Text style={styles.buttonText}>
            KẾT THÚC HÀNH TRÌNH
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 17,
    marginBottom: 15
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 17,
    borderRadius: 15,
    elevation: 3
  },
  start: {
    backgroundColor: '#536DFE'
  },
  stop: {
    backgroundColor: '#E84D63'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 14
  }
});
