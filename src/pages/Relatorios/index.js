import { useState, useEffect } from 'react';
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity,ScrollView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {Entypo } from '@expo/vector-icons';
import moment, { now } from 'moment';
import { BarChart, LineChart, PieChart, PopulationPyramid } from "react-native-gifted-charts";

export default function App(route){

  const [date, setDate] = useState(new Date()); // definir data
  const [open, setOpen] = useState(false); // definir abertura de modal
  const [mode, setMode] = useState('date');
  const [dataFormatada, setDataFormatada] = useState({"dia":date.getDay().toString(),"mes":date.getMonth().toString(),"ano":date.getFullYear().toString()});
  const [showChart,setShowChart] = useState("none");
  const [avisoBuscando, setAvisoBuscando] = useState("");
  const [statusLogado, setStatusLogado] = useState(false);
  const {navigation} = route;
  const [avisoDiario, setAvisoDiario] = useState("");
  const [avisoSemanal, setAvisoSemanal] = useState("");

  //Variavel para alterar a cor do botão de gerar os relatórios
  const [corBotaoGerar, setCorBotaoGerar] = useState("gray");
  // Variavel para habilitar ou desabilitar botão de gerar os relatórios
  const [botaoAtualizar, setBotaoAtualizar] = useState(true); 

  // DADOS RELATÓRIO DIÁRIO
  const [dataRelatorioDiario, setDataRelatorioDiario] = useState([]);
  const [maximoSemanal, setMaximoSemanal] = useState(0);

  // DADOS RELATÓRIO SEMANAL
  const [dataRelatorioSemanal, setDataRelatorioSemanal] = useState([]);
  const [maximoDiario, setMaximoDiario] = useState(0);

  const onChange = (e, selectedDate) => { // FUNÇÃO PARA SALVAR A DATA SELECIONADA DO CALENDÁRIO NA VARIAVEL DATE
    setOpen(false);
    setDate(selectedDate);
    formatarData(selectedDate);
    setShowChart("none");
  };

  // FUNCÃO PARA FORMATAR A DATA NOS PARAMETROS PRO MONGODB
  function formatarData (data,botao){ 
    setDataFormatada({"dia":moment(data).format('DD'),"mes":moment(data).format('MM'),"ano":moment(data).format('yyyy')});
    
    if(botao == "gerar"){
      gerarRelatorios();
    }else{}  
    
  };

  const showMode = (modeToShow) => {
    setMode(modeToShow);
    setOpen(true);
  };


  //FUNÇÃO PARA RECEBER OS DADOS DOS RELATÓRIOS
  async function gerarRelatorios (){

    //BLOQUEAR GERAÇÃO DO RELATÓRIO ENQUANTO BUSCA OS DADOS
    setBotaoAtualizar(true);
    setCorBotaoGerar("gray");
    setAvisoBuscando("Buscando...");
    setShowChart("none");
    setDataRelatorioDiario([]);
    setDataRelatorioSemanal([]);
    // -------------------------------------------------------

    // BUSCAR DADOS DOS RELATÓRIOS
    const resultadoDiario = await (await fetch("https://n8n.projetosdev.top/webhook/relatorio-diario?dia="+dataFormatada.dia+"&mes="+dataFormatada.mes+"&ano="+dataFormatada.ano)).json() // CHAMAR API + RECEBER O RESULTADO E SEPARAR O JSON
    const resultadoSemanal = await (await fetch("https://n8n.projetosdev.top/webhook/relatorio-semanal?dia="+dataFormatada.dia+"&mes="+dataFormatada.mes+"&ano="+dataFormatada.ano)).json() // CHAMAR API + RECEBER O RESULTADO E SEPARAR O JSON
    //console.log(resultadoDiario);
    //console.log(resultadoSemanal);
    // -------------------------------------------------------
    
    // ARMAZENAR DADOS NA VARIAVEL GRAFICO
    var diario = [];
    if(resultadoDiario.length > 0){
      var valorMaximoDiario = 0;
      for (let index = 0; index < 18; index++) {
        diario.push({value:resultadoDiario[0][(index + 5).toString() + "H"], label: (index + 5).toString() + "H", frontColor: '#4705F9',labelTextStyle: {color: 'white'},topLabelComponent: () => (<Text style={{color: 'white', fontSize: 14, marginBottom: 6}}>{resultadoDiario[0][(index + 5).toString() + "H"]}</Text>)});
      
        if(resultadoDiario[0][(index + 5).toString() + "H"] > valorMaximoDiario){
          valorMaximoDiario = resultadoDiario[0][(index + 5).toString() + "H"];
        }

      };
    }else{}

    var semanal = [];
    var valorMaximoSemanal = 0;
    for (let index = 0; index < 7; index++) {
      semanal.push({value:Number(resultadoSemanal[index]["FREQUÊNCIA"]), label: resultadoSemanal[index]["DIA"].substring(0,5), frontColor: '#4705F9',labelTextStyle: {color: 'white'}, spacing:50,topLabelComponent: () => (<Text style={{color: 'white', fontSize: 14, marginBottom: 6}}>{resultadoSemanal[index]["FREQUÊNCIA"]}</Text>)});
    
      if(Number(resultadoSemanal[index]["FREQUÊNCIA"]) > valorMaximoSemanal){
        valorMaximoSemanal = Number(resultadoSemanal[index]["FREQUÊNCIA"]);
      }
    
    }
    
    setDataRelatorioDiario(diario);
    setMaximoDiario(valorMaximoDiario);
    setDataRelatorioSemanal(semanal);
    setMaximoSemanal(valorMaximoSemanal);
    // -------------------------------------------------------

    //VERIFICAR SE O GRÁFICO ESTÁ VISIVEL E MUDAR PARA OCULTO, E O INVERSO TAMBÉM;

    setShowChart("auto");

    // HABILITAR GERAÇÃO DO RELATÓRIO NOVAMENTE
    setAvisoBuscando("");
    setBotaoAtualizar(false);
    setCorBotaoGerar("#4705F9");
    // -------------------------------------------------------

  };

    //VERIFICAR SE É VISITANTE OU USUÁRIO LOGADO

  useEffect(() => {
    if(typeof(route.route.params) != "undefined"){
      if(route.route.params.statusLogin == true && statusLogado == false){
        setBotaoAtualizar(false);
        setCorBotaoGerar("#4705F9");
        setAvisoBuscando("");
        setStatusLogado(true);
        console.log("Logado!");
      }else if (route.route.params.statusLogin == false){
        setAvisoBuscando("É necessário estar logado para usar essa funcionalidade.");
        setBotaoAtualizar(true);
        setCorBotaoGerar("gray");
        setShowChart("none");
        setStatusLogado(false);
        console.log("Deslogado...");
      }else if(route.route.params.statusLogin == true && statusLogado == true){}
  }else{setAvisoBuscando("É necessário estar logado para usar essa funcionalidade."); console.log("Deslogado...")}});

  return(
    
    <View style={styles.container}>
      <Image source={require('../../assets/logo.png')}
        style={styles.logo}
      />
      <Text style={[styles.titulo,{marginTop:38,fontSize:24, textAlign:"center"}]} >Relatórios</Text>
      <View style={{}}>
        <ScrollView style={{}}>
          <Entypo name='calendar' size = {50} color = {"#e5e7eb"} style={styles.calendario} />
          <TouchableOpacity style={styles.BotaoData} onPress={() => showMode('date')}>
              <Text style={styles.textBotaoData}>
                {moment(date).format('DD/MM/yyyy')}
              </Text>
              {open && (
                  <DateTimePicker
                  
                  value = {date}
                  mode = {mode}
                  display="calendar"
                  maximumDate={now()}
                  onChange={onChange}

                  />
              )}

          </TouchableOpacity>
          <TouchableOpacity style={[styles.botaoGerarRelatorio,{backgroundColor:corBotaoGerar,}]} onPress={() => formatarData(date,"gerar")} disabled={botaoAtualizar}>
              <Text style={styles.textBotaoGerar} >
                Gerar
              </Text>
          </TouchableOpacity>
          <Text style={{color:"white", textAlign:"center", width:"70%", alignSelf:"center"}}>{avisoBuscando}</Text>
          <View style={{paddingTop: 30,marginTop:10,marginBottom:30, display:showChart}}>
            <Text style={{color:"white",fontWeight:'bold',fontSize:20,textAlign:"center",marginBottom:30}}>Relatório Diário</Text>
            <Text style={{color:"white",fontWeight:'bold',fontSize:16,textAlign:"center",marginBottom:10}}>{moment(date).format('DD/MM/yyyy')}</Text>
            <ScrollView horizontal={true} style={{marginBottom:30, alignSelf:"center", borderBottomColor:"white", marginRight:15, marginLeft:15}}>
              <BarChart data = {dataRelatorioDiario} yAxisTextStyle={{color: 'gray'}}/>
            </ScrollView>
            <Text style={{color:"white",fontSize:16,textAlign:"center",marginBottom:30}}>{avisoDiario}</Text>
            <Text style={{color:"white",fontWeight:'bold',fontSize:20,textAlign:"center",marginBottom:30}}>Relatório Semanal</Text>
            <ScrollView horizontal={true} style={{alignSelf:"center", borderBottomColor:"white", marginRight:15, marginLeft:15}}>
              <BarChart data = {dataRelatorioSemanal} yAxisTextStyle={{color: 'gray'}}/>
            </ScrollView>
            <Text style={{color:"white",fontSize:16,textAlign:"center",marginBottom:"50%"}}>{avisoSemanal}</Text>
            

          </View>
        </ScrollView>
      </View>

    </View>
    
  );
}

const styles = StyleSheet.create({

  container:{
    marginTop:0,
    flex:1,
    backgroundColor:"#1F1F1E",
    justifyContent:"top",
    //alignItems:"center",
    display:"flex"
  },
  titulo:{
    marginTop:10,
    fontFamily:'sans-serif',
    fontWeight:'bold',
    color:'white',
    marginBottom:70
  },
  logo:{
    width:"12%",
    height:"12%",
    resizeMode:"contain",
    position:'absolute',
    margin:8,
    left:'82%'
  },
  textBotaoData:{
    fontWeight:'bold',
    color:"white",
    textAlign:'center',
    fontSize:18
  },
  BotaoData:{
    width:"70%",
    height:55,
    backgroundColor:"transparent",
    justifyContent:'center',
    alignSelf:"center",
    borderBottomWidth:2,
    borderBottomColor:'white',
    marginBottom:30,
  },
  calendario:{
    marginBottom:20,
    width:"100%",
    textAlign:"center"
  },
  botaoGerarRelatorio:{
    marginBottom:20,
    width:"50%",
    height:55,
    justifyContent:'center',
    borderRadius:18,
    alignSelf:"center"
  },
  textBotaoGerar:{
    fontWeight:'bold',
    color:"white",
    textAlign:'center',
    fontSize:18
  }

});