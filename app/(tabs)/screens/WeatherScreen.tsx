import React, { useState } from 'react';
import { View, Text, TextInput, Button, ActivityIndicator, StyleSheet } from 'react-native';

const API_KEY = '8a833944246f715da7f73395e2521096'; // Thay bằng API key của bạn

type WeatherData = {
  main: { temp: number; humidity: number };
  weather: { description: string }[];
  name: string;
};

export default function WeatherScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric&lang=vi`
      );
      if (!response.ok) throw new Error('Không tìm thấy thành phố');
      const data: WeatherData = await response.json();
      setWeather(data);
    } catch (err: any) {
      setError(err.message || 'Lỗi khi lấy dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ứng dụng Thời tiết</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Xem thời tiết" onPress={fetchWeather} />

      {loading && <ActivityIndicator size="large" color="#2196f3" style={{ marginTop: 20 }} />}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {weather && (
        <View style={styles.weatherContainer}>
          <Text style={styles.city}>{weather.name}</Text>
          <Text>Nhiệt độ: {weather.main.temp} °C</Text>
          <Text>Độ ẩm: {weather.main.humidity} %</Text>
          <Text>Mô tả: {weather.weather[0].description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f0f0' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
  },
  weatherContainer: {
    marginTop: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  city: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  error: { marginTop: 20, color: 'red', fontWeight: 'bold', textAlign: 'center' },
});
