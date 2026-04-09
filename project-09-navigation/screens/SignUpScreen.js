import React from 'react';
import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function SignUpScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screen}>
        <Text style={styles.title}>SignUpScreen</Text>
        <Text style={styles.subtitle}>Crie sua conta Woofstagram</Text>
        <Button title="Ir para Main" onPress={() => navigation.navigate('Main')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
});
