import { useState, useEffect } from 'react'
import React, {useRef} from 'react';
import { View, Animated, Text, Image, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native'

import {Entypo } from '@expo/vector-icons';

export default function App(){


  



  // Variavel para habilitar ou desabilitar botão de atualizar contador
  const [botaoAtualizar, setBotaoAtualizar] = useState(false); 

  // Variavel para habilitar ou desabilitar botão de atualizar contador
  const [opacidadeBotao, setOpacidadeBotao] = useState(0.8); 
  
  // Animação de FadeIn; começando com valor 0.
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
     // Animação de FadeOut; começando com valor 1 e indo para 0 em 0.5s.
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const [pessoas, setPessoas] = useState("...");

  async function numero(){
    setBotaoAtualizar(true);
    setOpacidadeBotao(0.2);
    fadeOut();
    setPessoas("...");
    const resultado = await (await fetch("https://n8n.projetosdev.top/webhook/academia")).json() // CHAMAR API + RECEBER O RESULTADO E SEPARAR O JSON
    const data = resultado[0].sum_giro.toString(); // SEPARAR APENAS O VALOR NECESSÁRIO (QUANTIDADE DE PESSOAS)
    //console.log(data); // EXIBIR CONTEÚDO NO CONSOLE
    setPessoas(data);
    fadeIn();
    setTimeout(function(){setBotaoAtualizar(false),setOpacidadeBotao(0.8)}, 5000);
    
  }

  useEffect(() => {
    numero();
    fadeIn();
    }, [])

  return (
    <View style={styles.container}>

      <ImageBackground style={styles.background} source={require('../../assets/background.jpeg')}></ImageBackground>

      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.titulo}>
        Número de Pessoas na Academia
      </Text>

      <View style={styles.divider}></View>
      <Animated.View style={[styles.animacao,{opacity:fadeAnim}]}>
        <Text style={styles.contador} >
          {pessoas}
        </Text>
      </Animated.View>

    

      <TouchableOpacity style={styles.button} onPress={numero} disabled={botaoAtualizar}>
        <Text style={[styles.buttonText,{opacity:opacidadeBotao}]}><Entypo name='ccw' size = {50} color = {"#e5e7eb"} /></Text>
      </TouchableOpacity>

    </View>
  )
}

//{pessoas==="..."?(SvgSpinners3DotsBounce()):(pessoas)} << usar icone ao inves de texto

const styles = StyleSheet.create({

  container:{
    marginTop:0,
    flex:1,
    backgroundColor:"black",
    justifyContent:"top",
    alignItems:"center",
  },
  logo:{
    width:"40%",
    height:"40%",
    resizeMode:"contain"
  },
  titulo:{
    fontSize:30,
    fontFamily:'sans-serif',
    width:'80%',
    textAlign:'center',
    color:'#e5e7eb',
    textShadowColor: 'rgba(0, 0, 0, 1)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 50,
  },
  divider:{
    marginBottom:10,
    marginTop:10,
    backgroundColor:"#e5e7eb",
    width:"80%",
    height:10,
    borderRadius:30
  },
  background:{
    width:"100%",
    height:"100%",
    position:"absolute",
    opacity:0.2
  },
  contador:{
    fontSize:100,
    color:'#e5e7eb',
    textShadowColor: 'rgba(0, 0, 0, 1)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 50,

  },
  button:{
    width:"100%",
    height:"100%",
  },
  buttonText:{
    marginTop:20,
    fontSize:50,
    fontFamily:'sans-serif',
    color:'#e5e7eb',
    textAlign:"center"
  },

});
