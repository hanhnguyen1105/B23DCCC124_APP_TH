import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function CountdownScreen() {
  const [seconds, setSeconds] = useState('');
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timer | null>(null);

  useEffect(() => {
    if (timeLeft === 0) {
      // Khi hết giờ
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      Alert.alert("Time's up");
      clearInterval(intervalRef.current!);
      intervalRef.current = null;
    }
  }, [timeLeft]);

  const startCountdown = () => {
    const sec = parseInt(seconds);
    if (isNaN(sec) || sec <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập số giây hợp lệ.');
      return;
    }

    setTimeLeft(sec);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => (prev !== null ? prev - 1 : 0));
    }, 1000);
  };

  const resetCountdown = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeLeft(null);
    setSeconds('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đồng hồ đếm ngược</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập số giây"
        keyboardType="numeric"
        value={seconds}
        onChangeText={setSeconds}
      />

      <View style={styles.buttons}>
        <Button title="Start" onPress={startCountdown} />
        <Button title="Reset" onPress={resetCountdown} color="red" />
      </View>

      {timeLeft !== null && (
        <Text style={styles.timer}>
          {timeLeft > 0 ? `${timeLeft} giây` : "Time's up!"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f0f0f0' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 18,
    marginBottom: 20,
  },
  buttons: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  timer: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: '#2196f3' },
});
