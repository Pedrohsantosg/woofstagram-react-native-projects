import React from 'react';
import { Text } from 'react-native';
import { styles } from '../styles/styles';

export default function Title({ children }) {
  return <Text style={styles.title}>{children}</Text>;
}