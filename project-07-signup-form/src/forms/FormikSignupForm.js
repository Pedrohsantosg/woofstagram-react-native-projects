import React from 'react';
import { Formik } from 'formik';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import InputWithLabel from '../components/InputWithLabel';
import { initialValues } from '../shared/initialValues';
import { styles } from '../styles/styles';

export default function FormikSignupForm() {
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => {
        if (values.password !== values.confirmPassword) {
          Alert.alert('Senha invalida', 'A confirmacao de senha nao corresponde.');
          return;
        }

        console.log('Projeto 7 - formulario com Formik', values);
        Alert.alert('Cadastro enviado', 'Dados do pet enviados com sucesso.');
      }}
    >
      {({ values, handleChange, handleSubmit }) => (
        <View style={styles.form}>
          <InputWithLabel
            label="E-mail"
            placeholder="exemplo@email.com"
            value={values.email}
            onChangeText={handleChange('email')}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <InputWithLabel
            label="Senha"
            placeholder="Digite sua senha"
            value={values.password}
            onChangeText={handleChange('password')}
            secureTextEntry
            autoCapitalize="none"
          />

          <InputWithLabel
            label="Confirmar senha"
            placeholder="Repita a senha"
            value={values.confirmPassword}
            onChangeText={handleChange('confirmPassword')}
            secureTextEntry
            autoCapitalize="none"
          />

          <InputWithLabel
            label="Nome do pet"
            placeholder="Ex.: Thor"
            value={values.petName}
            onChangeText={handleChange('petName')}
          />

          <InputWithLabel
            label="Data de aniversario"
            placeholder="DD/MM/AAAA"
            value={values.petBirthday}
            onChangeText={handleChange('petBirthday')}
          />

          <InputWithLabel
            label="Raca"
            placeholder="Ex.: Golden Retriever"
            value={values.breed}
            onChangeText={handleChange('breed')}
          />

          <InputWithLabel
            label="Brinquedo favorito"
            placeholder="Ex.: Bolinha"
            value={values.favoriteToy}
            onChangeText={handleChange('favoriteToy')}
          />

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Cadastrar (Formik)</Text>
          </TouchableOpacity>
        </View>
      )}
    </Formik>
  );
}
