
import React from 'react';

import {
  View, Text, StyleSheet,
  TouchableOpacity
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function LocationCard({
  location,
  permission,
  onRefresh
}) {
  const coords = location?.coords;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.heading}>
          <Ionicons
            name="location"
            size={23}
            color="#536DFE"
          />
          <Text style={styles.title}>Vị trí hiện tại</Text>
        </View>

        <TouchableOpacity onPress={onRefresh}>
          <Ionicons
            name="refresh-circle"
            size={28}
            color="#536DFE"
          />
        </TouchableOpacity>
      </View>

      {permission !== 'granted' ? (
        <View style={styles.warning}>
          <Ionicons
            name="warning-outline"
            size={24}
            color="#E49A31"
          />
          <Text style={styles.warningText}>
            Bạn chưa cấp quyền truy cập vị trí.
          </Text>
        </View>
      ) : coords ? (
        <>
          <View style={styles.info}>
            <Text style={styles.label}>Vĩ độ (Latitude)</Text>
            <Text style={styles.value}>
              {coords.latitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.label}>Kinh độ (Longitude)</Text>
            <Text style={styles.value}>
              {coords.longitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.row}>
            <View style={styles.smallInfo}>
              <Ionicons
                name="radio-outline"
                size={19}
                color="#536DFE"
              />
              <Text style={styles.smallText}>
                Độ chính xác
              </Text>
              <Text style={styles.smallValue}>
                {coords.accuracy != null
                  ? `±${coords.accuracy.toFixed(1)} m`
                  : 'Không rõ'}
              </Text>
            </View>

            <View style={styles.smallInfo}>
              <Ionicons
                name="time-outline"
                size={19}
                color="#536DFE"
              />
              <Text style={styles.smallText}>
                Thời gian
              </Text>
              <Text style={styles.smallValue}>
                {new Date(location.timestamp).toLocaleTimeString('vi-VN')}
              </Text>
            </View>
          </View>
        </>
      ) : (
        <Text style={styles.warningText}>
          Chưa nhận được dữ liệu GPS.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 17,
    padding: 18,
    borderRadius: 20,
    elevation: 3
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252B50',
    marginLeft: 8
  },
  info: {
    backgroundColor: '#F4F6FF',
    padding: 13,
    borderRadius: 12,
    marginBottom: 10
  },
  label: {
    color: '#9298B3',
    fontSize: 12
  },
  value: {
    color: '#30395F',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 5
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5
  },
  smallInfo: {
    flex: 1,
    backgroundColor: '#F4F6FF',
    padding: 12,
    borderRadius: 12,
    marginRight: 6
  },
  smallText: {
    color: '#9298B3',
    fontSize: 11,
    marginTop: 5
  },
  smallValue: {
    color: '#30395F',
    fontWeight: 'bold',
    marginTop: 4,
    fontSize: 13
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  warningText: {
    color: '#D18B28',
    marginLeft: 8,
    flexShrink: 1
  }
});
