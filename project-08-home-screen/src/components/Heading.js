import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles/styles';

export default function Heading({ children }) {
  return (
    <View style={styles.headingRow}>
      <View style={styles.headingAccent} />
      <Text style={styles.heading}>{children}</Text>
    </View>
  );
}