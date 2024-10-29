import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import { app } from "../../../App";
import EsqueceuSenha from "./esquecisenha"; // Corrija o caminho conforme necessário

export default function App(props) {
  const [aviso, setAviso] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [display, setDisplay] = useState("auto");
  const [displaySair, setDisplaySair] = useState("none");
  const { navigation } = props;
  
  const navegar = (param) => {
    navigation.navigate("Relatórios", param);
  };

  const auth = getAuth(app);
  const db = getFirestore(app);

  const signUp = async (email, senha, isAdmin = false) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        isAdmin: isAdmin
      });

      console.log('Usuário criado com sucesso:', user);
      alert("Cadastrado com sucesso");

      navegar({ usuario: user.email, statusLogin: true, isAdmin: isAdmin });
    } catch (error) {
      const errorMessage = error.message;
      console.error('Erro ao criar usuário:', errorMessage);
      alert(errorMessage);
    }
  };

  const login = async (email, senha) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists() && userDoc.data().isAdmin) {
        navegar({ usuario: user.email, statusLogin: true, isAdmin: true });
      } else {
        navegar({ usuario: user.email, statusLogin: true, isAdmin: false });
      }

      alert("Login realizado com sucesso!");
      setDisplaySair("auto");
      setDisplay("none");
    } catch (error) {
      const errorMessage = error.message;
      console.error('Erro ao logar:', errorMessage);
      alert(errorMessage);
    }
  };

  const logout = () => {
    setAviso("");
    setDisplay("auto");
    setDisplaySair("none");
    setEmail("");
    setSenha("");
    navegar({ usuario: "", statusLogin: false, isAdmin: false });
  };

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />
      <ScrollView>
        <Entypo name="user" size={50} color="#e5e7eb" style={styles.user} />
        <Text style={[styles.titulo, { fontSize: 24, textAlign: 'center', display }]}>
          {display === 'auto' ? 'ENTRAR' : email}
        </Text>
        <View>
          <TextInput
            style={[styles.input, { display }]}
            placeholder="E-mail"
            placeholderTextColor="white"
            onChangeText={setEmail}
            value={email}
          />
          <TextInput
            style={[styles.input, { marginBottom: '0%', display }]}
            placeholder="Senha"
            placeholderTextColor="white"
            onChangeText={setSenha}
            value={senha}
            secureTextEntry={true}
          />

          <TouchableOpacity
            style={[styles.botaoConfirmar, { backgroundColor: '#4705F9', display: displaySair }]}
            onPress={logout}
          >
            <Text style={styles.textBotaoEsqueciMinhaSenha}>Sair</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.BotaoEsqueciMinhaSenha, { display }]}       
            onPress={() => navigation.navigate("EsqueceuSenha")} // Navega para a tela de "EsqueceuSenha"
          >
            <Text style={styles.esqueciminhasenhaStyle}>
              Esqueci minha senha
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.botaoConfirmar, { backgroundColor: '#4705F9', display }]}
            onPress={() => login(email, senha)}
          >
            <Text style={styles.textBotaoConfirmar}>Confirmar</Text>
          </TouchableOpacity>

          <Text style={{ color: 'white', textAlign: 'center', marginBottom: 'auto' }}>
            {aviso}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  BotaoEsqueciMinhaSenha: {
    marginBottom: 20,
    marginLeft: "10%",
    height: 55,
    justifyContent: 'center',
    borderRadius: 18,
    alignSelf: "flex-start",
    marginTop: "2%"
  },
  container: {
    flex: 1,
    backgroundColor: "#1F1F1E",
    justifyContent: "top",
  },
  titulo: {
    fontFamily: 'sans-serif',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  logo: {
    width: "40%",
    height: "40%",
    resizeMode: "contain",
    margin: 8,
    alignSelf: "center",
  },
  user: {
    marginBottom: 20,
    width: "100%",
    textAlign: "center",
  },
  botaoConfirmar: {
    marginBottom: 20,
    width: "80%",
    height: 55,
    justifyContent: 'center',
    borderRadius: 18,
    alignSelf: "center",
  },
  esqueciminhasenhaStyle: {
    fontSize: 18,
    color: '#e5e7eb',
    textShadowColor: 'rgba(0, 0, 0, 1)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 50,
  },
  textBotaoConfirmar: {
    fontWeight: 'bold',
    color: "white",
    textAlign: 'center',
    fontSize: 18,
  },
  input: {
    color: "white",
    height: 30,
    width: "80%",
    alignSelf: "center",
    backgroundColor: "transparent",
    borderBottomColor: "white",
    borderBottomWidth: 2,
    marginBottom: 30,
  },
});
