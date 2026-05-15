import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import Conteudo from './src/Componentes/Conteudo';

export default function App() {
  return (
    <View style={{flex: 1, backgroundColor: '#f6eaa1'}}>
      <StatusBar translucent backgroundColor="transparent" style="dark" />
      <Conteudo />
    </View>
  );
}
