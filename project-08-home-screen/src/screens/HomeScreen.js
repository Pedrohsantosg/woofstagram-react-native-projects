import React from 'react';
import { FlatList, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import Heading from '../components/Heading';
import WoofCard from '../components/WoofCard';
import WoofPost from '../components/WoofPost';
import { woofPosts, woofs } from '../data/fakeData';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Heading>Trending Woofs</Heading>

        <FlatList
          horizontal
          data={woofs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <WoofCard name={item.name} avatar={item.avatar} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingList}
        />

        <Heading>New Woof Posts</Heading>

        {woofPosts.map((post) => (
          <WoofPost
            key={post.id}
            image={post.image}
            title={post.title}
            description={post.description}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  trendingList: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
});
