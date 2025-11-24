import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import TodoScreen from './screens/TodoScreen';
import Image from './screens/ImageScreen'; 
import Weather from './screens/WeatherScreen';
import PostsScreen from './screens/PostsScreen';
import Countdown from './screens/CountdownScreen';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Todo: undefined;
  Image: undefined;
  Weather: undefined;
  Posts: undefined;
  Countdown: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Index() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Danh sách sinh viên' }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Đăng nhập' }} />
      <Stack.Screen name= "Todo" component={TodoScreen} options={{ title: 'To-Do App' }} />
      <Stack.Screen name="Image" component={TodoScreen} options={{ title: 'Image App' }} />
      <Stack.Screen name="Weather" component={TodoScreen} options={{ title: 'Weather App' }} />
      <Stack.Screen name="Posts" component={TodoScreen} options={{ title: 'Posts App' }} />
      <Stack.Screen name="Countdown" component={TodoScreen} options={{ title: 'Countdown App' }} />
    </Stack.Navigator>
  );
}
