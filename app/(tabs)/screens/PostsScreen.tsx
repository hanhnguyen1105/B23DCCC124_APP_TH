import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Button,
} from 'react-native';

type Post = {
  id: number;
  title: string;
  body: string;
};

const PAGE_SIZE = 10;

export default function PostsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);

  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) throw new Error('Lỗi khi lấy dữ liệu');
      const data: Post[] = await response.json();
      setPosts(data);
      setFilteredPosts(data.slice(0, PAGE_SIZE));
      setPage(1);
    } catch (err: any) {
      setError(err.message || 'Lỗi không xác định');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Load more
  const loadMore = () => {
    const nextPage = page + 1;
    const start = page * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    setFilteredPosts([...filteredPosts, ...posts.slice(start, end)]);
    setPage(nextPage);
  };

  // Search
  const handleSearch = (text: string) => {
    setSearchText(text);
    const filtered = posts.filter((p) => p.title.toLowerCase().includes(text.toLowerCase()));
    setFilteredPosts(filtered.slice(0, PAGE_SIZE));
    setPage(1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách bài viết</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm bài viết..."
        value={searchText}
        onChangeText={handleSearch}
      />

      <Button title="Reload" onPress={fetchPosts} />

      {loading && <ActivityIndicator size="large" color="#2196f3" style={{ marginTop: 10 }} />}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text>{item.body}</Text>
          </View>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          filteredPosts.length < posts.length ? <ActivityIndicator color="#2196f3" /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f0f0f0' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  item: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10 },
  itemTitle: { fontWeight: 'bold', marginBottom: 5 },
  error: { color: 'red', fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
});
