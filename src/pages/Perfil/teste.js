import { useState } from 'react';
import { useRoute } from "@react-navigation/native";
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Entypo } from '@expo/vector-icons';

//----------FIREBASE---------//
import { db } from '../config/firebaseconfig';
import { collection, addDoc } from 'firebase/firestore';
//----------FIREBASE---------//

export default function App(props) {
  const [aviso, setAviso] = useState("");
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [display, setDisplay] = useState("auto");
  const [displaySair, setDisplaySair] = useState("none");

  const { navigation } = props;

  const navegar = (param) => {
    navigation.navigate("Relatórios", param);
  };

  const login = async () => {
    try {
      const docRef = await addDoc(collection(db, "yourCollectionName"), {
        email: usuario,
        password: senha,
        createdAt: new Date()
      });
      console.log("Document written with ID: ", docRef.id);

      // Here you might want to handle successful login (e.g., update state)
      setDisplaySair("auto");
      setDisplay("none");
      setAviso("Login successful!");
    } catch (e) {
      console.error("Error adding document: ", e);
      setAviso("Error logging in");
    }
  };

  function logout() {
    setAviso("");
    setDisplay("auto");
    setDisplaySair("none");
    setUsuario("");
    setSenha("");
    navegar({ usuario: "", statusLogin: false });
  }

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />
      <ScrollView>
        <Entypo name='user' size={50} color={"#e5e7eb"} style={styles.user} />
        <Text style={[styles.titulo, { fontSize: 24, textAlign: "center", display: display }]}>ENTRAR</Text>
        <Text style={[styles.titulo, { fontSize: 24, textAlign: "center", display: displaySair }]}>{usuario}</Text>
        <View>
          <TextInput
            style={[styles.input, { display: display }]}
            placeholder='Usuário'
            placeholderTextColor="white"
            onChangeText={setUsuario}
            value={usuario}
          />
          <TextInput
            style={[styles.input, { display: display }]}
            placeholder='Senha'
            placeholderTextColor="white"
            onChangeText={setSenha}
            value={senha}
            secureTextEntry={true}
          />
          <TouchableOpacity
            style={[styles.botaoConfirmar, { backgroundColor: "#4705F9", display: display }]}
            onPress={login}
            disabled={false}
          >
            <Text style={styles.textBotaoConfirmar}>Confirmar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botaoConfirmar, { backgroundColor: "#4705F9", display: displaySair }]}
            onPress={logout}
            disabled={false}
          >
            <Text style={styles.textBotaoConfirmar}>Sair</Text>
          </TouchableOpacity>
          <Text style={{ color: "white", textAlign: "center", marginBottom: "auto" }}>{aviso}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 0,
    flex: 1,
    backgroundColor: "#1F1F1E",
    justifyContent: "top",
    display: "flex"
  },
  titulo: {
    fontFamily: 'sans-serif',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5
  },
  logo: {
    width: "40%",
    height: "40%",
    resizeMode: "contain",
    position: 'relative',
    margin: 8,
    alignSelf: "center"
  },
  user: {
    marginBottom: 20,
    width: "100%",
    textAlign: "center"
  },
  botaoConfirmar: {
    marginBottom: 20,
    width: "50%",
    height: 55,
    justifyContent: 'center',
    borderRadius: 18,
    alignSelf: "center"
  },
  textBotaoConfirmar: {
    fontWeight: 'bold',
    color: "white",
    textAlign: 'center',
    fontSize: 18
  },
  input: {
    color: "white",
    height: 30,
    width: "80%",
    alignSelf: "center",
    backgroundColor: "transparent",
    borderBottomColor: "white",
    borderBottomWidth: 2,
    marginBottom: 30
  }
});
