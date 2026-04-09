import React from 'react';
import { SafeAreaView } from 'react-native';
import HomeScreen from './src/forms/HomeScreen';
import { styles } from './src/styles/styles';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <HomeScreen />
    </SafeAreaView>
  );
}
