import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function Avatar({ uri, size = 56 }) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image
        source={{ uri }}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#f97316',
  },
  image: {
    resizeMode: 'cover',
  },
});
