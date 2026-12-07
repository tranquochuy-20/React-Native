
import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  AppState,
  ActivityIndicator
} from 'react-native';

import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import LocationCard from './components/LocationCard';
import TripControls from './components/TripControls';
import TripStats from './components/TripStats';
import TripHistory from './components/TripHistory';

const STORAGE_KEY = 'GPS_TRIP_HISTORY';

export default function App() {
  const [location, setLocation] = useState(null);
  const [permission, setPermission] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [history, setHistory] = useState([]);
  const [distance, setDistance] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [loading, setLoading] = useState(true);

  const watcher = useRef(null);
  const trackingRef = useRef(false);
  const pointsRef = useRef([]);
  const historyRef = useRef([]);
  const appState = useRef(AppState.currentState);

  // Tính khoảng cách giữa hai tọa độ bằng công thức Haversine
  const calculateDistance = (p1, p2) => {
    const R = 6371000;
    const toRad = value => value * Math.PI / 180;

    const lat1 = toRad(p1.latitude);
    const lat2 = toRad(p2.latitude);
    const dLat = toRad(p2.latitude - p1.latitude);
    const dLon = toRad(p2.longitude - p1.longitude);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) *
      Math.sin(dLon / 2) ** 2;

    return 2 * R * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );
  };

  // Tải lịch sử
  useEffect(() => {
    loadHistory();
    requestLocationPermission();

    const subscription = AppState.addEventListener(
      'change',
      nextState => {
        appState.current = nextState;

        if (nextState === 'active' && trackingRef.current) {
          startWatching();
        } else if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {
          stopWatching();
        }
      }
    );

    return () => {
      subscription.remove();
      stopWatching();
    };
  }, []);

  // Tải lịch sử từ AsyncStorage
  const loadHistory = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const parsed = JSON.parse(data);
        setHistory(parsed);
        historyRef.current = parsed;
      }
    } catch (error) {
      console.log('Lỗi tải lịch sử:', error);
    }
  };

  // Lưu lịch sử
  const saveHistory = async data => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );

      historyRef.current = data;
      setHistory(data);
    } catch (error) {
      console.log('Lỗi lưu lịch sử:', error);
    }
  };

  // Xin quyền truy cập vị trí
  const requestLocationPermission = async () => {
    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      setPermission(status);

      if (status !== 'granted') {
        Alert.alert(
          'Chưa được cấp quyền vị trí',
          'GPSApp cần quyền truy cập vị trí để theo dõi hành trình.',
          [
            { text: 'Để sau', style: 'cancel' },
            {
              text: 'Cài đặt',
              onPress: () => Location.enableNetworkProviderAsync()
                .catch(() => {})
            }
          ]
        );
        setLoading(false);
        return;
      }

      await getCurrentLocation();
    } catch (error) {
      Alert.alert('Lỗi GPS', 'Không thể yêu cầu quyền vị trí.');
      setLoading(false);
    }
  };

  // Lấy vị trí hiện tại
  const getCurrentLocation = async () => {
    try {
      const result = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      setLocation(result);
    } catch (error) {
      Alert.alert(
        'Thông báo',
        'Không lấy được vị trí. Hãy kiểm tra GPS thiết bị.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Bắt đầu theo dõi GPS
  const startWatching = async () => {
    if (watcher.current || !trackingRef.current) return;

    try {
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 5
        },
        result => {
          setLocation(result);

          const current = {
            latitude: result.coords.latitude,
            longitude: result.coords.longitude,
            accuracy: result.coords.accuracy,
            timestamp: result.timestamp
          };

          const points = pointsRef.current;

          if (points.length > 0) {
            const previous = points[points.length - 1];
            const moved = calculateDistance(previous, current);

            // Bỏ qua thay đổi quá nhỏ hoặc GPS nhảy bất thường
            if (moved >= 3 && moved <= 1000) {
              pointsRef.current = [...points, current];
              setDistance(old => old + moved);
            }
          } else {
            pointsRef.current = [current];
          }
        }
      );

      if (trackingRef.current && appState.current === 'active') {
        watcher.current = subscription;
      } else {
        subscription.remove();
      }
    } catch (error) {
      Alert.alert('Lỗi GPS', 'Không thể theo dõi vị trí.');
    }
  };

  // Dừng theo dõi GPS
  const stopWatching = () => {
    if (watcher.current) {
      watcher.current.remove();
      watcher.current = null;
    }
  };

  // Bắt đầu hành trình
  const startTrip = async () => {
    if (permission !== 'granted') {
      Alert.alert(
        'Chưa có quyền GPS',
        'Vui lòng cấp quyền vị trí trước khi bắt đầu.'
      );
      return;
    }

    if (trackingRef.current) return;

    try {
      const result = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      const firstPoint = {
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        accuracy: result.coords.accuracy,
        timestamp: result.timestamp
      };

      setLocation(result);
      pointsRef.current = [firstPoint];
      setDistance(0);

      const now = Date.now();
      setStartTime(now);
      trackingRef.current = true;
      setTracking(true);

      await startWatching();

      Alert.alert('GPSApp', 'Đã bắt đầu hành trình!');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể bắt đầu hành trình GPS.');
    }
  };

  // Kết thúc và lưu hành trình
  const stopTrip = async () => {
    if (!trackingRef.current) return;

    trackingRef.current = false;
    setTracking(false);
    stopWatching();

    const endTime = Date.now();
    const points = pointsRef.current;

    const trip = {
      id: Date.now().toString(),
      distance: distance,
      startTime: startTime,
      endTime: endTime,
      points: points,
      createdAt: new Date().toISOString()
    };

    const newHistory = [trip, ...historyRef.current];

    await saveHistory(newHistory);

    pointsRef.current = [];
    setStartTime(null);
    setDistance(0);

    Alert.alert(
      'Hoàn thành',
      'Hành trình đã được lưu thành công!'
    );
  };

  // Sao chép thông tin hành trình
  const copyTrip = async trip => {
    const text = [
      'GPSAPP - THÔNG TIN HÀNH TRÌNH',
      'Ngày: ' + new Date(trip.startTime).toLocaleString('vi-VN'),
      'Quãng đường: ' + (trip.distance / 1000).toFixed(2) + ' km',
      'Số điểm GPS: ' + trip.points.length,
      'Kết thúc: ' + new Date(trip.endTime).toLocaleString('vi-VN')
    ].join('\n');

    await Clipboard.setStringAsync(text);

    Alert.alert('Thông báo', 'Đã sao chép thông tin hành trình!');
  };

  // Xóa lịch sử
  const deleteTrip = id => {
    Alert.alert(
      'Xác nhận',
      'Bạn có muốn xóa hành trình này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            const data = historyRef.current.filter(
              item => item.id !== id
            );
            await saveHistory(data);
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#536DFE" />
        <Text style={{ marginTop: 12 }}>Đang lấy vị trí GPS...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F4F6FF"
        barStyle="dark-content"
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />

        <LocationCard
          location={location}
          permission={permission}
          onRefresh={getCurrentLocation}
        />

        <TripStats
          distance={distance}
          startTime={startTime}
          tracking={tracking}
        />

        <TripControls
          tracking={tracking}
          onStart={startTrip}
          onStop={stopTrip}
        />

        <TripHistory
          history={history}
          onCopy={copyTrip}
          onDelete={deleteTrip}
        />

        <Text style={styles.footer}>
          GPSApp - Theo dõi hành trình của bạn
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FF'
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F6FF'
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    marginVertical: 25,
    fontSize: 12
  }
});
