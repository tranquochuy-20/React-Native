import React, { useState, useEffect, useCallback } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  ActivityIndicator,
  StatusBar
} from 'react-native';

import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import ClassManager from './components/ClassManager';
import Statistics from './components/Statistics';

import {
  initDatabase,
  getClasses,
  addClass,
  updateClass,
  deleteClass,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getStatistics
} from './database/database';

export default function App() {
  const [ready, setReady] = useState(false);

  const [tab, setTab] = useState('home');

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [statistics, setStatistics] = useState([]);

  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('all');
  const [sort, setSort] = useState('name');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('student');
  const [editingId, setEditingId] = useState(null);

  const emptyStudent = {
    class_id: '1',
    code: '',
    fullname: '',
    email: '',
    phone: '',
    score: ''
  };

  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [className, setClassName] = useState('');

  // TẢI LẠI TOÀN BỘ DỮ LIỆU
  const refreshData = useCallback(async () => {
    try {
      const classData = await getClasses();
      const studentData = await getStudents(
        search,
        filterClass,
        sort
      );
      const statsData = await getStatistics();

      setClasses(classData);
      setStudents(studentData);
      setStatistics(statsData);
    } catch (error) {
      Alert.alert(
        'Lỗi',
        error.message || 'Không thể tải dữ liệu.'
      );
    }
  }, [search, filterClass, sort]);

  // TẢI DANH SÁCH SINH VIÊN
  const refreshStudents = useCallback(async () => {
    try {
      const studentData = await getStudents(
        search,
        filterClass,
        sort
      );

      setStudents(studentData);
    } catch (error) {
      Alert.alert(
        'Lỗi',
        error.message || 'Không thể tải danh sách sinh viên.'
      );
    }
  }, [search, filterClass, sort]);

  // KHỞI TẠO DATABASE
  const startApp = useCallback(async () => {
    try {
      await initDatabase();

      const classData = await getClasses();
      const studentData = await getStudents('', 'all', 'name');
      const statsData = await getStatistics();

      setClasses(classData);
      setStudents(studentData);
      setStatistics(statsData);

      setReady(true);
    } catch (error) {
      Alert.alert(
        'Lỗi',
        error.message || 'Không thể khởi tạo cơ sở dữ liệu.'
      );
    }
  }, []);

  // CHẠY KHI MỞ ỨNG DỤNG
  useEffect(() => {
    startApp();
  }, [startApp]);

  // TỰ ĐỘNG TÌM KIẾM, LỌC VÀ SẮP XẾP
  useEffect(() => {
    if (ready) {
      refreshStudents();
    }
  }, [ready, refreshStudents]);

  // TÍNH TỔNG SINH VIÊN
  const totalStudents = statistics.reduce(
    (sum, item) =>
      sum + Number(item.total_students),
    0
  );

  // TÍNH ĐIỂM TRUNG BÌNH TOÀN TRƯỜNG
  const averageScore = totalStudents
    ? (
        statistics.reduce(
          (sum, item) =>
            sum +
            Number(item.average_score || 0) *
            Number(item.total_students),
          0
        ) / totalStudents
      ).toFixed(2)
    : '0.00';

  // CHUYỂN TAB
  function changeTab(value) {
    setTab(value);
    setSearch('');
    setFilterClass('all');
  }

  // MỞ FORM SINH VIÊN
  function showStudentForm(student = null) {
    if (classes.length === 0) {
      Alert.alert(
        'Thông báo',
        'Vui lòng tạo lớp học trước!'
      );
      return;
    }

    setModalType('student');
    setEditingId(student ? student.id : null);

    setStudentForm(
      student
        ? {
            class_id: String(student.class_id),
            code: student.code,
            fullname: student.fullname,
            email: student.email,
            phone: student.phone,
            score: String(student.score)
          }
        : {
            ...emptyStudent,
            class_id: String(classes[0].id)
          }
    );

    setModalVisible(true);
  }

  // MỞ FORM LỚP HỌC
  function showClassForm(item = null) {
    setModalType('class');
    setEditingId(item ? item.id : null);
    setClassName(item ? item.name : '');
    setModalVisible(true);
  }

  // THAY ĐỔI FORM SINH VIÊN
  function handleStudentChange(field, value) {
    setStudentForm(previous => ({
      ...previous,
      [field]: value
    }));
  }

  // LƯU SINH VIÊN
  async function saveStudent() {
    const {
      class_id,
      code,
      fullname,
      email,
      phone,
      score
    } = studentForm;

    if (
      !class_id ||
      !code.trim() ||
      !fullname.trim() ||
      !email.trim() ||
      !phone.trim() ||
      score.trim() === ''
    ) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập đầy đủ thông tin!'
      );
      return;
    }

    const numberScore = Number(score);

    if (
      !Number.isFinite(numberScore) ||
      numberScore < 0 ||
      numberScore > 10
    ) {
      Alert.alert(
        'Lỗi',
        'Điểm phải từ 0 đến 10!'
      );
      return;
    }

    if (!/^[A-Za-z0-9_-]+$/.test(code.trim())) {
      Alert.alert(
        'Lỗi',
        'Mã sinh viên không hợp lệ!'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert(
        'Lỗi',
        'Email không hợp lệ!'
      );
      return;
    }

    try {
      const studentData = {
        ...studentForm,
        class_id: Number(class_id),
        code: code.trim(),
        fullname: fullname.trim(),
        email: email.trim(),
        phone: phone.trim(),
        score: numberScore
      };

      if (editingId) {
        await updateStudent(editingId, studentData);

        Alert.alert(
          'Thành công',
          'Đã cập nhật sinh viên!'
        );
      } else {
        await addStudent(studentData);

        Alert.alert(
          'Thành công',
          'Đã thêm sinh viên!'
        );
      }

      setModalVisible(false);
      await refreshData();

    } catch (error) {
      if (
        error.message &&
        error.message.includes('UNIQUE')
      ) {
        Alert.alert(
          'Lỗi',
          'Mã sinh viên đã tồn tại!'
        );
      } else {
        Alert.alert(
          'Lỗi',
          error.message || 'Không thể lưu sinh viên.'
        );
      }
    }
  }

  // LƯU LỚP HỌC
  async function saveClass() {
    if (!className.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tên lớp!'
      );
      return;
    }

    try {
      if (editingId) {
        await updateClass(editingId, className.trim());

        Alert.alert(
          'Thành công',
          'Đã sửa lớp học!'
        );
      } else {
        await addClass(className.trim());

        Alert.alert(
          'Thành công',
          'Đã thêm lớp học!'
        );
      }

      setModalVisible(false);
      await refreshData();

    } catch (error) {
      Alert.alert(
        'Lỗi',
        'Tên lớp đã tồn tại hoặc không hợp lệ!'
      );
    }
  }

  // XÓA SINH VIÊN
  function confirmDeleteStudent(id) {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa sinh viên này?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteStudent(id);
              await refreshData();

              Alert.alert(
                'Thành công',
                'Đã xóa sinh viên!'
              );
            } catch (error) {
              Alert.alert('Lỗi', error.message);
            }
          }
        }
      ]
    );
  }

  // XÓA LỚP
  function confirmDeleteClass(id) {
    Alert.alert(
      'Xác nhận xóa lớp',
      'Xóa lớp sẽ xóa toàn bộ sinh viên thuộc lớp này. Bạn có chắc không?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteClass(id);
              await refreshData();

              Alert.alert(
                'Thành công',
                'Đã xóa lớp học!'
              );
            } catch (error) {
              Alert.alert('Lỗi', error.message);
            }
          }
        }
      ]
    );
  }

  // MÀN HÌNH ĐANG TẢI
  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />

        <Text style={styles.loadingText}>
          Đang tải StudentApp...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#1D4ED8"
        barStyle="light-content"
      />

      {/* HEADER */}
      <Header
        title="Quản lý sinh viên"
        subtitle="Hệ thống quản lý lớp học và sinh viên"
      />

      {/* MENU */}
      <View style={styles.tabs}>
        {[
          ['home', '🏠 Tổng quan'],
          ['students', '👨‍🎓 Sinh viên'],
          ['classes', '🏫 Lớp học'],
          ['stats', '📊 Thống kê']
        ].map(item => (
          <TouchableOpacity
            key={item[0]}
            style={[
              styles.tab,
              tab === item[0] && styles.activeTab
            ]}
            onPress={() => changeTab(item[0])}
          >
            <Text
              style={[
                styles.tabText,
                tab === item[0] && styles.activeTabText
              ]}
            >
              {item[1]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* NỘI DUNG */}
      <ScrollView
        style={styles.content}
        keyboardShouldPersistTaps="handled"
      >

        {/* TỔNG QUAN */}
        {tab === 'home' && (
          <View>
            <Text style={styles.title}>
              Tổng quan hệ thống
            </Text>

            <Text style={styles.subtitle}>
              Chào mừng đến với StudentApp
            </Text>

            <View style={styles.dashboard}>
              <View
                style={[
                  styles.statCard,
                  { backgroundColor: '#DBEAFE' }
                ]}
              >
                <Text style={styles.statIcon}>🏫</Text>

                <Text style={styles.statNumber}>
                  {classes.length}
                </Text>

                <Text style={styles.statLabel}>
                  Lớp học
                </Text>
              </View>

              <View
                style={[
                  styles.statCard,
                  { backgroundColor: '#DCFCE7' }
                ]}
              >
                <Text style={styles.statIcon}>👨‍🎓</Text>

                <Text style={styles.statNumber}>
                  {totalStudents}
                </Text>

                <Text style={styles.statLabel}>
                  Sinh viên
                </Text>
              </View>

              <View
                style={[
                  styles.statCard,
                  { backgroundColor: '#FEF3C7' }
                ]}
              >
                <Text style={styles.statIcon}>⭐</Text>

                <Text style={styles.statNumber}>
                  {averageScore}
                </Text>

                <Text style={styles.statLabel}>
                  Điểm trung bình
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Danh sách lớp học
            </Text>

            {classes.map(item => (
              <View
                key={item.id}
                style={styles.homeClass}
              >
                <Text style={styles.homeClassName}>
                  🏫 {item.name}
                </Text>

                <Text style={styles.muted}>
                  Mã lớp: {item.id}
                </Text>
              </View>
            ))}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => changeTab('students')}
            >
              <Text style={styles.buttonText}>
                Xem danh sách sinh viên
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* QUẢN LÝ SINH VIÊN */}
        {tab === 'students' && (
          <View>
            <Text style={styles.title}>
              Quản lý sinh viên
            </Text>

            <TextInput
              style={styles.search}
              placeholder="🔍 Tìm theo mã hoặc họ tên..."
              value={search}
              onChangeText={setSearch}
            />

            <Text style={styles.label}>
              Lọc theo lớp học
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              <TouchableOpacity
                style={[
                  styles.filter,
                  filterClass === 'all' &&
                    styles.selectedFilter
                ]}
                onPress={() => setFilterClass('all')}
              >
                <Text style={styles.filterText}>
                  Tất cả
                </Text>
              </TouchableOpacity>

              {classes.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.filter,
                    filterClass === String(item.id) &&
                      styles.selectedFilter
                  ]}
                  onPress={() =>
                    setFilterClass(String(item.id))
                  }
                >
                  <Text style={styles.filterText}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>
              Sắp xếp sinh viên
            </Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={[
                  styles.filter,
                  sort === 'name' &&
                    styles.selectedFilter
                ]}
                onPress={() => setSort('name')}
              >
                <Text style={styles.filterText}>
                  Theo họ tên
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filter,
                  sort === 'score' &&
                    styles.selectedFilter
                ]}
                onPress={() => setSort('score')}
              >
                <Text style={styles.filterText}>
                  Theo điểm
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => showStudentForm()}
            >
              <Text style={styles.buttonText}>
                ＋ Thêm sinh viên
              </Text>
            </TouchableOpacity>

            <StudentList
              students={students}
              onEdit={showStudentForm}
              onDelete={confirmDeleteStudent}
            />
          </View>
        )}

        {/* QUẢN LÝ LỚP */}
        {tab === 'classes' && (
          <ClassManager
            classes={classes}
            onAdd={() => showClassForm()}
            onEdit={showClassForm}
            onDelete={confirmDeleteClass}
          />
        )}

        {/* THỐNG KÊ */}
        {tab === 'stats' && (
          <Statistics
            statistics={statistics}
            totalStudents={totalStudents}
            totalClasses={classes.length}
            averageScore={averageScore}
          />
        )}

      </ScrollView>

      {/* FORM MODAL */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>

          {modalType === 'student' ? (
            <View style={styles.modalContent}>
              <StudentForm
                visible={modalVisible}
                form={studentForm}
                classes={classes}
                editing={!!editingId}
                onChange={handleStudentChange}
                onSave={saveStudent}
                onCancel={() => setModalVisible(false)}
              />
            </View>
          ) : (
            <View style={styles.classModal}>
              <Text style={styles.modalTitle}>
                {editingId ? 'Sửa lớp học' : 'Thêm lớp học'}
              </Text>

              <Text style={styles.label}>
                Tên lớp học
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Nhập tên lớp học"
                value={className}
                onChangeText={setClassName}
              />

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={saveClass}
              >
                <Text style={styles.buttonText}>
                  Lưu thông tin
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>
                  Hủy
                </Text>
              </TouchableOpacity>
            </View>
          )}

        </View>
      </Modal>
    </View>
  );
}

// GIAO DIỆN
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9'
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  loadingText: {
    marginTop: 12,
    color: '#475569'
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: 'white',
    justifyContent: 'space-around',
    paddingVertical: 9,
    flexWrap: 'wrap'
  },

  tab: {
    padding: 8,
    borderRadius: 8
  },

  activeTab: {
    backgroundColor: '#DBEAFE'
  },

  tabText: {
    fontSize: 11,
    color: '#64748B'
  },

  activeTabText: {
    color: '#1D4ED8',
    fontWeight: 'bold'
  },

  content: {
    flex: 1,
    padding: 16
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  subtitle: {
    color: '#64748B',
    marginTop: 5,
    marginBottom: 18
  },

  dashboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },

  statCard: {
    flex: 1,
    minWidth: '30%',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center'
  },

  statIcon: {
    fontSize: 23
  },

  statNumber: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  statLabel: {
    fontSize: 11,
    color: '#475569',
    textAlign: 'center'
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#1E293B'
  },

  homeClass: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },

  homeClassName: {
    fontWeight: 'bold',
    color: '#1E293B'
  },

  muted: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5
  },

  search: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 13,
    marginTop: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1'
  },

  label: {
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 12,
    marginBottom: 7
  },

  filter: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1'
  },

  selectedFilter: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB'
  },

  filterText: {
    color: '#1E293B',
    fontSize: 12
  },

  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10
  },

  primaryButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 15
  },

  modalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    maxHeight: '90%',
    overflow: 'hidden'
  },

  classModal: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10
  },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#F8FAFC'
  },

  cancelButton: {
    backgroundColor: '#E2E8F0',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  cancelText: {
    color: '#334155',
    fontWeight: 'bold'
  }
});