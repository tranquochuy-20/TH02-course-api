
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadCourses = async () => {
    if (loading) return;

    setLoading(true);
    setError('');

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const filteredCourses = courses.filter((item) => {
    const keyword = search.trim().toLowerCase();

    return (
      item.title.toLowerCase().includes(keyword) ||
      item.body.toLowerCase().includes(keyword)
    );
  });

  const renderItem = ({ item }) => (
    <CourseCard item={item} />
  );

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#2166A5"
        barStyle="light-content"
      />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          TH02 - REST API
        </Text>

        <Text style={styles.headerSubtitle}>
          Ứng dụng danh sách học liệu
        </Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm tiêu đề hoặc nội dung..."
        value={search}
        onChangeText={setSearch}
        editable={!loading}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#2878C8"
          />

          <Text style={styles.message}>
            Đang tải dữ liệu...
          </Text>
        </View>
      ) : error ? (
         <View style={styles.center}>
    <Text style={styles.errorTitle}>
      Không thể tải dữ liệu!
    </Text>

    <Text style={styles.errorText}>
      {error}
    </Text>

    <TouchableOpacity
      style={styles.retryButton}
      onPress={loadCourses}
    >
      <Text style={styles.buttonText}>
        Thử lại
      </Text>
    </TouchableOpacity>
  </View>
      ) : (
        <>
          <Text style={styles.count}>
            Tìm thấy: {filteredCourses.length} bài viết
          </Text>

          <FlatList
            data={filteredCourses}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.empty}>
                Không có kết quả phù hợp!
              </Text>
            }
            ListFooterComponent={
              <TouchableOpacity
                style={styles.reloadButton}
                onPress={loadCourses}
              >
                <Text style={styles.buttonText}>
                  Tải lại dữ liệu
                </Text>
              </TouchableOpacity>
            }
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F7',
  },

  header: {
    backgroundColor: '#2166A5',
    padding: 20,
    paddingTop: 30,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 5,
  },

  search: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    fontSize: 14,
  },

  count: {
    marginHorizontal: 16,
    marginBottom: 5,
    color: '#444444',
    fontWeight: 'bold',
  },

  list: {
    paddingBottom: 20,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  message: {
    marginTop: 12,
    color: '#444444',
    fontSize: 15,
  },

  errorTitle: {
    color: '#D32F2F',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  errorText: {
    color: '#555555',
    textAlign: 'center',
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: '#2878C8',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },

  reloadButton: {
    backgroundColor: '#2878C8',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 20,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777777',
    fontSize: 15,
  },
});
