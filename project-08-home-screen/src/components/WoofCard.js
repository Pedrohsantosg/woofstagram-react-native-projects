import React from 'react';
import { View } from 'react-native';
import Avatar from './Avatar';
import Title from './Title';
import { styles } from '../styles/styles';

export default function WoofCard({ name, avatar }) {
  return (
    <View style={styles.woofCard}>
      <Avatar source={avatar} size={74} />
      <Title>{name}</Title>
    </View>
  );
}