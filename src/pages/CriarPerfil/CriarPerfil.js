import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import { app } from "../../../App";

export default function App(props) {
  const [aviso, setAviso] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarsenha, setConfirmarSenha] = useState("");
  const [display, setDisplay] = useState("auto");
  const [displaySair, setDisplaySair] = useState("none");
  const { navigation } = props;

  const navegar = (param) => {
    navigation.navigate("Relatórios", param);
  };

  const auth = getAuth(app);
  const db = getFirestore(app);

  const signUp = async (email, senha, confirmarsenha, isAdmin = false) => {
    if (senha === confirmarsenha) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
        const user = userCredential.user;

        // Criar um documento para o usuário no Firestore
        await setDoc(doc(db, "users", user.uid), {
          email: user.email,
          isAdmin: isAdmin // Defina se o usuário é um administrador
        });

        console.log('Usuário criado com sucesso:', user);
        alert("Cadastrado com sucesso");

        // Navegue para a tela de usuário normal (ou admin, dependendo do isAdmin)
        navegar({ usuario: user.email, statusLogin: true, isAdmin: isAdmin });
      } catch (error) {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error('Erro ao criar usuário:', errorCode, errorMessage);
        alert(errorMessage);
      }
      return;
  }
  else {
    alert("Senhas não batem");
  } 
};



  const login = async (email, senha) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      // Verifica se o usuário é admin
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists() && userDoc.data().isAdmin) {
        console.log('Usuário logado como administrador:');
        navegar({ usuario: user.email, statusLogin: true, isAdmin: true });
      } else {
        console.log('Usuário logado como usuário comum:');
        navegar({ usuario: user.email, statusLogin: true, isAdmin: false });
      }

      alert("Login realizado com sucesso!");
      setDisplaySair("auto");
      setDisplay("none");
    } catch (error) {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error('Erro ao logar:', errorCode, errorMessage);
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
        <Text style={[styles.titulo, { fontSize: 24, textAlign: "center", display }]}>{display === "auto" ? "CRIAR PERFIL" : email}</Text>
        <View>
          <TextInput
            style={[styles.input, { display }]}
            placeholder="E-mail"
            placeholderTextColor="white"
            onChangeText={setEmail}
            value={email}
          />
          <TextInput
            style={[styles.input, { display }]}
            placeholder="Senha"
            placeholderTextColor="white"
            onChangeText={setSenha}
            value={senha}
            secureTextEntry={true}
          />
          <TextInput
            style={[styles.input, { display }]}
            placeholder="Confirmar Senha"
            placeholderTextColor="white"
            onChangeText={setConfirmarSenha}
            value={confirmarsenha}
            secureTextEntry={true}
          />
          <TouchableOpacity
            style={[styles.botaoConfirmar, { backgroundColor: "#4705F9", display }]}
            onPress={() => signUp(email, senha, confirmarsenha, false)} // Adicione true aqui se você quiser criar como admin
          >
            <Text style={styles.textBotaoConfirmar}>Criar conta</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botaoConfirmar, { backgroundColor: "#4705F9", display: displaySair }]}
            onPress={logout}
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
    display: "flex",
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
    position: 'relative',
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
    width: "50%",
    height: 55,
    justifyContent: 'center',
    borderRadius: 18,
    alignSelf: "center",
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