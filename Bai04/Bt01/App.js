
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  Switch,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Modal
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import SettingRow from './components/SettingRow';

const DEFAULT_SETTINGS = {
  name: 'Trần Quốc Huy',
  email: 'huy@gmail.com',
  language: 'Tiếng Việt',
  fontSize: 'Vừa',
  darkMode: false,
  notifications: true,
};

export default function App() {

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const [showReset, setShowReset] = useState(false);

  const fontSizes = {
    'Nhỏ': 14,
    'Vừa': 17,
    'Lớn': 21,
  };

  const size = fontSizes[settings.fontSize];

  const dark = settings.darkMode;

  const colors = {
    background: dark ? '#121212' : '#F2F5FA',
    text: dark ? '#FFFFFF' : '#222222',
    primary: '#3978E8',
  };

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const data = await AsyncStorage.getItem('mySettings');

        if (data !== null) {
          setSettings({
            ...DEFAULT_SETTINGS,
            ...JSON.parse(data),
          });
        }
      } catch (error) {
        console.log('Lỗi đọc dữ liệu:', error);
      } finally {
        setReady(true);
      }
    };

    loadSettings();
  }, []);

  useEffect(() => {
    if (!ready) return;

    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(
          'mySettings',
          JSON.stringify(settings)
        );
      } catch (error) {
        console.log('Lỗi lưu dữ liệu:', error);
      }
    };

    saveSettings();
  }, [settings, ready]);

  const updateSetting = (key, value) => {
    setSettings(previous => ({
      ...previous,
      [key]: value,
    }));
  };

  const resetSettings = () => {
    setShowReset(true);
  };

  const confirmReset = async () => {
    try {
      await AsyncStorage.setItem(
        'mySettings',
        JSON.stringify(DEFAULT_SETTINGS)
      );

      setSettings({ ...DEFAULT_SETTINGS });
      setShowReset(false);

    } catch (error) {
      console.log('Lỗi khôi phục:', error);
    }
  };

  const OptionButton = ({ value, current, onPress }) => (
    <Pressable
      onPress={onPress}
      style={[
        styles.option,
        {
          backgroundColor:
            current === value ? colors.primary : colors.background,
        },
      ]}
    >
      <Text style={{
        color: current === value ? '#FFFFFF' : colors.text,
        fontWeight: 'bold',
      }}>
        {value}
      </Text>
    </Pressable>
  );

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#3978E8" />
        <Text>Đang tải cài đặt...</Text>
      </View>
    );
  }

  return (
    <View style={[
      styles.container,
      { backgroundColor: colors.background },
    ]}>

      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.headerIcon}>⚙️</Text>

          <Text style={styles.headerTitle}>
            SettingsApp
          </Text>

          <Text style={styles.subtitle}>
            Cài đặt thông tin cá nhân
          </Text>
        </View>

        <SettingRow title="👤 Thông tin cá nhân" dark={dark}>

          <Text style={[styles.label, { color: colors.text }]}>
            Họ và tên
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
              },
            ]}
            value={settings.name}
            onChangeText={value => updateSetting('name', value)}
            placeholder="Nhập họ tên"
            placeholderTextColor="#888"
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Email
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
              },
            ]}
            value={settings.email}
            onChangeText={value => updateSetting('email', value)}
            placeholder="Nhập email"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
          />

        </SettingRow>

        <SettingRow title="🌐 Ngôn ngữ" dark={dark}>

          <View style={styles.options}>
            {['Tiếng Việt', 'English'].map(item => (
              <OptionButton
                key={item}
                value={item}
                current={settings.language}
                onPress={() => updateSetting('language', item)}
              />
            ))}
          </View>

        </SettingRow>

        <SettingRow title="🔠 Kích thước chữ" dark={dark}>

          <View style={styles.options}>
            {['Nhỏ', 'Vừa', 'Lớn'].map(item => (
              <OptionButton
                key={item}
                value={item}
                current={settings.fontSize}
                onPress={() => updateSetting('fontSize', item)}
              />
            ))}
          </View>

          <Text style={{
            color: colors.text,
            fontSize: size,
            marginTop: 15,
          }}>
            Đây là chữ xem trước
          </Text>

        </SettingRow>

        <SettingRow title="🎨 Giao diện" dark={dark}>

          <View style={styles.switchRow}>
            <Text style={[styles.label, { color: colors.text }]}>
              {dark ? '🌙 Chế độ tối' : '☀️ Chế độ sáng'}
            </Text>

            <Switch
              value={settings.darkMode}
              onValueChange={value =>
                updateSetting('darkMode', value)
              }
            />
          </View>

        </SettingRow>

        <SettingRow title="🔔 Thông báo" dark={dark}>

          <View style={styles.switchRow}>
            <Text style={[styles.label, { color: colors.text }]}>
              Cho phép thông báo
            </Text>

            <Switch
              value={settings.notifications}
              onValueChange={value =>
                updateSetting('notifications', value)
              }
            />
          </View>

          <Text style={{ color: colors.text }}>
            Trạng thái: {settings.notifications ? 'Đang bật' : 'Đang tắt'}
          </Text>

        </SettingRow>

        <Pressable
          style={styles.resetButton}
          onPress={resetSettings}
        >
          <Text style={styles.resetText}>
            ↻ Khôi phục cài đặt mặc định
          </Text>
        </Pressable>

        <Text style={[styles.footer, { color: colors.text }]}>
          ✓ Cài đặt được lưu tự động
        </Text>

      </ScrollView>

      <Modal
        visible={showReset}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowReset(false)}
      >

        <View style={styles.modalOverlay}>

          <View style={[
            styles.modalBox,
            { backgroundColor: dark ? '#292929' : '#FFFFFF' },
          ]}>

            <Text style={styles.modalIcon}>⚠️</Text>

            <Text style={[
              styles.modalTitle,
              { color: colors.text },
            ]}>
              Xác nhận khôi phục
            </Text>

            <Text style={[
              styles.modalMessage,
              { color: colors.text },
            ]}>
              Bạn có chắc chắn muốn khôi phục tất cả cài đặt về mặc định?
            </Text>

            <View style={styles.modalButtons}>

              <Pressable
                style={styles.cancelButton}
                onPress={() => setShowReset(false)}
              >
                <Text style={styles.buttonText}>
                  Hủy
                </Text>
              </Pressable>

              <Pressable
                style={styles.confirmButton}
                onPress={confirmReset}
              >
                <Text style={styles.buttonText}>
                  Đồng ý
                </Text>
              </Pressable>

            </View>

          </View>

        </View>

      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  header: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  headerIcon: {
    fontSize: 40,
  },

  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#3978E8',
    marginTop: 5,
  },

  subtitle: {
    fontSize: 14,
    color: '#888888',
    marginTop: 5,
  },

  label: {
    fontSize: 15,
    marginBottom: 8,
  },

  input: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  option: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  resetButton: {
    backgroundColor: '#E74C3C',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },

  resetText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    marginVertical: 25,
    fontSize: 13,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalBox: {
    width: '100%',
    maxWidth: 350,
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
  },

  modalIcon: {
    fontSize: 40,
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  modalMessage: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 25,
  },

  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#888888',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },

  confirmButton: {
    flex: 1,
    backgroundColor: '#E74C3C',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

});
