import React from 'react';
import { Image, Text, View } from 'react-native';
import Title from './Title';
import { styles } from '../styles/styles';

export default function WoofPost({ image, title, description }) {
  return (
    <View style={styles.postCard}>
      <Image source={{ uri: image }} style={styles.postImage} />
      <View style={styles.postContent}>
        <Title>{title}</Title>
        <Text style={styles.postDescription}>{description}</Text>
      </View>
    </View>
  );
}