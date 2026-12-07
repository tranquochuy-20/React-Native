
import React from 'react';

import {
  View, Text, StyleSheet,
  TouchableOpacity, FlatList
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function TripHistory({
  history,
  onCopy,
  onDelete
}) {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.icon}>
          <Ionicons
            name="navigate-circle"
            size={27}
            color="#536DFE"
          />
        </View>

        <View style={styles.info}>
          <Text style={styles.title}>
            Hành trình #{item.id.slice(-5)}
          </Text>

          <Text style={styles.date}>
            {new Date(item.startTime).toLocaleString('vi-VN')}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.distance}>
          {(item.distance / 1000).toFixed(3)} km
        </Text>

        <Text style={styles.points}>
          {item.points.length} điểm GPS
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.action}
          onPress={() => onCopy(item)}
        >
          <Ionicons
            name="copy-outline"
            size={18}
            color="#536DFE"
          />
          <Text style={styles.copyText}>Sao chép</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.action}
          onPress={() => onDelete(item.id)}
        >
          <Ionicons
            name="trash-outline"
            size={18}
            color="#E84D63"
          />
          <Text style={styles.deleteText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        LỊCH SỬ HÀNH TRÌNH
      </Text>

      {history.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="map-outline"
            size={50}
            color="#BBC2E3"
          />

          <Text style={styles.emptyTitle}>
            Chưa có hành trình
          </Text>

          <Text style={styles.emptyText}>
            Hãy bắt đầu hành trình đầu tiên của bạn!
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          scrollEnabled={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 17,
    marginTop: 15
  },
  heading: {
    color: '#7E86A7',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 12
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 17,
    marginBottom: 12,
    elevation: 2
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  icon: {
    backgroundColor: '#EAEFFF',
    padding: 9,
    borderRadius: 12
  },
  info: {
    marginLeft: 12,
    flex: 1
  },
  title: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#30395F'
  },
  date: {
    fontSize: 11,
    color: '#9298B3',
    marginTop: 5
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    padding: 12,
    backgroundColor: '#F4F6FF',
    borderRadius: 10
  },
  distance: {
    color: '#536DFE',
    fontWeight: 'bold',
    fontSize: 16
  },
  points: {
    color: '#9298B3',
    fontSize: 12
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 20
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  copyText: {
    color: '#536DFE',
    marginLeft: 5,
    fontSize: 12
  },
  deleteText: {
    color: '#E84D63',
    marginLeft: 5,
    fontSize: 12
  },
  empty: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 17
  },
  emptyTitle: {
    color: '#30395F',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 10
  },
  emptyText: {
    color: '#9298B3',
    fontSize: 12,
    marginTop: 7,
    textAlign: 'center'
  }
});
