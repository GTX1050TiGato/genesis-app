import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import Home from './pages/Home';
import Perfil from './pages/Perfil';
import Relatorios from './pages/Relatorios';
import CriarPerfil from './pages/CriarPerfil/CriarPerfil';
import Esqueciminhasenha from './pages/Perfil/esquecisenha';
import { Entypo } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator for Perfil
function PerfilStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Perfil" component={Perfil}/>
      <Stack.Screen name="EsqueceuSenha" component={Esqueciminhasenha}/>
    </Stack.Navigator>
  );
}
// Tab Navigator principal
export default function Routes() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#1F1F1E',
          borderTopColor: 'transparent',
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarActiveTintColor: '#FFF',
        headerTransparent: true,
        headerTitle: '',
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={Home}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Entypo name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Relatórios"
        component={Relatorios}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Entypo name="bar-graph" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={PerfilStack} // Usando o stack aqui
        options={{
          tabBarIcon: ({ size, color }) => (
            <Entypo name="user" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Criar Perfil"
        component={CriarPerfil}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Entypo name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
