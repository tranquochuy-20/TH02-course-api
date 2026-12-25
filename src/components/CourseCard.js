
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function CourseCard({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.id}>BÀI VIẾT #{item.id}</Text>

      <Text style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.body}>
        {item.body}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  id: {
    color: '#2878C8',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  body: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 21,
  },
});
