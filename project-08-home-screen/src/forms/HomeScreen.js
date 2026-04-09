import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import Heading from '../components/Heading';
import WoofCard from '../components/WoofCard';
import WoofPost from '../components/WoofPost';
import { trendingWoofs, woofPosts } from '../shared/data';
import { styles } from '../styles/styles';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Woofstagram</Text>
        <Text style={styles.heroTitle}>Home Screen</Text>
        <Text style={styles.heroSubtitle}>Trending dogs and fresh posts in one feed.</Text>
      </View>

      <Heading>Trending Woofs</Heading>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.trendingList}
      >
        {trendingWoofs.map((woof) => (
          <WoofCard key={woof.id} name={woof.name} avatar={woof.avatar} />
        ))}
      </ScrollView>

      <Heading>New Woof Posts</Heading>
      <View style={styles.postsList}>
        {woofPosts.map((post) => (
          <WoofPost
            key={post.id}
            image={post.image}
            title={post.title}
            description={post.description}
          />
        ))}
      </View>
    </ScrollView>
  );
}