import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

function Cabecalho() {
  return (
    <View>
      <View style={estilos.barraTopo}>
        <Text style={estilos.textoCabecalho}>Lanchonete App</Text>
      </View>
    </View>
  );
}

export default Cabecalho;
