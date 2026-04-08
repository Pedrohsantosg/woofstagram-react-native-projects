import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Switch, Text, View } from 'react-native';
import NativeSignupForm from './src/forms/NativeSignupForm';
import FormikSignupForm from './src/forms/FormikSignupForm';
import { styles } from './src/styles/styles';

export default function App() {
  const [useFormik, setUseFormik] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Woofstagram</Text>
        <Text style={styles.subtitle}>Projeto 7 - Formulario de inscricao</Text>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Usar Formik</Text>
          <Switch value={useFormik} onValueChange={setUseFormik} />
        </View>

        {useFormik ? <FormikSignupForm /> : <NativeSignupForm />}
      </ScrollView>
    </SafeAreaView>
  );
}
