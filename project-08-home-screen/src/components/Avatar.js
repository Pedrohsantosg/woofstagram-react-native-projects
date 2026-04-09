import React from 'react';
import { Image, View } from 'react-native';
import { styles } from '../styles/styles';

export default function Avatar({ source, size = 64 }) {
  return (
    <View
      style={[
        styles.avatarRing,
        { width: size + 8, height: size + 8, borderRadius: (size + 8) / 2 },
      ]}
    >
      <Image
        source={{ uri: source }}
        style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}
      />
    </View>
  );
}