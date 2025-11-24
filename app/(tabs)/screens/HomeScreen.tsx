import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Todo: undefined;
  Weather: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const students = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Sinh viên ${i + 1}`,
  age: 18 + (i % 5),
  class: `Lớp ${Math.floor(i / 5) + 1}`,
}));

export default function HomeScreen({ navigation }: Props) {
  const handleStudentPress = (name: string) => {
    Alert.alert('Thông tin sinh viên', `Tên: ${name}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách 20 sinh viên</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => handleStudentPress(item.name)}>
            <Text>Tên: {item.name}</Text>
            <Text>Tuổi: {item.age}</Text>
            <Text>Lớp: {item.class}</Text>
          </TouchableOpacity>
        )}
      />
      <Button title="Đi tới Login" onPress={() => navigation.navigate('Login')} />
      <Button title="Đi tới Todo" onPress={() => navigation.navigate('Todo')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  item: { backgroundColor: '#fff', padding: 15, marginVertical: 5, borderRadius: 10 },
});
