import React from 'react';
import { StyleSheet, View } from 'react-native';
import Avatar from './Avatar';
import Title from './Title';

export default function WoofCard({ name, avatar }) {
  return (
    <View style={styles.card}>
      <Avatar uri={avatar} size={64} />
      <Title>{name}</Title>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 90,
  },
});
