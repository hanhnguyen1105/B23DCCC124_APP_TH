import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Todo = { id: string; title: string; completed: boolean; };

export default function TodoScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const STORAGE_KEY = '@todos';

  useEffect(() => { loadTodos(); }, []);

  const loadTodos = async () => {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (json) setTodos(JSON.parse(json));
  };

  const saveTodos = async (newTodos: Todo[]) => {
    setTodos(newTodos);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
  };

  const addOrEditTodo = () => {
    if (!text.trim()) return;
    if (editingId) {
      const updated = todos.map(t => t.id === editingId ? { ...t, title: text } : t);
      saveTodos(updated);
      setEditingId(null);
    } else {
      const newTodo: Todo = { id: Date.now().toString(), title: text, completed: false };
      saveTodos([newTodo, ...todos]);
    }
    setText('');
  };

  const toggleComplete = (id: string) => {
    const updated = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTodos(updated);
  };

  const editTodo = (t: Todo) => {
    setText(t.title);
    setEditingId(t.id);
  };

 const deleteTodo = (id: string) => {
  const confirmDelete = window.confirm('Bạn có chắc muốn xóa công việc này?');
  if (confirmDelete) {
    const updated = todos.filter(t => t.id !== id);
    saveTodos(updated);
  }
};


  const renderItem = ({ item }: { item: Todo }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity style={styles.itemTextContainer} onPress={() => toggleComplete(item.id)}>
        <Text style={[styles.itemText, item.completed && styles.completed]}>
          {item.title}
        </Text>
      </TouchableOpacity>
      <View style={styles.itemButtons}>
        <TouchableOpacity style={styles.editButton} onPress={() => editTodo(item)}>
          <Text style={styles.buttonText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={() => deleteTodo(item.id)}>
          <Text style={styles.buttonText}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ứng dụng To-Do</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc..."
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addOrEditTodo}>
          <Text style={styles.buttonText}>{editingId ? 'Sửa' : 'Thêm'}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f0f0' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  inputContainer: { flexDirection: 'row', marginBottom: 15 },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  addButton: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemTextContainer: { flex: 1 },
  itemText: { fontSize: 16, color: '#333' },
  completed: { textDecorationLine: 'line-through', color: 'gray' },
  itemButtons: { flexDirection: 'row' },
  editButton: { backgroundColor: '#2196f3', padding: 8, borderRadius: 8, marginRight: 5 },
  deleteButton: { backgroundColor: '#f44336', padding: 8, borderRadius: 8 },
});
