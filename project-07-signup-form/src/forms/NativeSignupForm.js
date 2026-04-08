import React, { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import InputWithLabel from '../components/InputWithLabel';
import { styles } from '../styles/styles';

export default function NativeSignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [petName, setPetName] = useState('');
  const [petBirthday, setPetBirthday] = useState('');
  const [breed, setBreed] = useState('');
  const [favoriteToy, setFavoriteToy] = useState('');

  const handleSubmit = () => {
    if (password !== confirmPassword) {
      Alert.alert('Senha invalida', 'A confirmacao de senha nao corresponde.');
      return;
    }

    console.log('Projeto 7 - formulario nativo', {
      email,
      password,
      petName,
      petBirthday,
      breed,
      favoriteToy,
    });

    Alert.alert('Cadastro enviado', 'Dados do pet enviados com sucesso.');
  };

  return (
    <View style={styles.form}>
      <InputWithLabel
        label="E-mail"
        placeholder="exemplo@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <InputWithLabel
        label="Senha"
        placeholder="Digite sua senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      <InputWithLabel
        label="Confirmar senha"
        placeholder="Repita a senha"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      <InputWithLabel
        label="Nome do pet"
        placeholder="Ex.: Thor"
        value={petName}
        onChangeText={setPetName}
      />

      <InputWithLabel
        label="Data de aniversario"
        placeholder="DD/MM/AAAA"
        value={petBirthday}
        onChangeText={setPetBirthday}
      />

      <InputWithLabel
        label="Raca"
        placeholder="Ex.: Golden Retriever"
        value={breed}
        onChangeText={setBreed}
      />

      <InputWithLabel
        label="Brinquedo favorito"
        placeholder="Ex.: Bolinha"
        value={favoriteToy}
        onChangeText={setFavoriteToy}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Cadastrar (Nativo)</Text>
      </TouchableOpacity>
    </View>
  );
}
