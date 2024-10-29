import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { app } from "../../../App"; // Ajuste o caminho conforme necessário

const Esqueciminhasenha = () => {
  const [email, setEmail] = useState("");
  const auth = getAuth(app);

  const handleResetPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, email); // Corrigido
      Alert.alert('Email de Redefinição Enviado!', 'Verifique sua caixa de entrada para redefinir sua senha.'); // Alert
    } catch (error) {
      console.log("error ===>", error);
      if (error.code === "auth/user-not-found") {
        Alert.alert("Erro", "Não há usuário correspondente a este endereço de e-mail.");
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert("Erro", "Endereço de e-mail inválido.");
      } else {
        Alert.alert("Erro", "Ocorreu um erro ao enviar o e-mail de redefinição.");
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Esqueceu Sua Senha?</Text>
      <Text style={styles.description}>Digite seu e-mail abaixo para redefinir sua senha.</Text>
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
        <Text style={styles.buttonText}>Enviar Email de Redefinição</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#1F1F1E',
  },
  title: {
    fontSize: 24,
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    color: 'white',
  },
  button: {
    backgroundColor: '#4705F9',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
});

export default Esqueciminhasenha;
