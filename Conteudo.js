import React, { useState } from 'react';
import { View, Text, TextInput, TouchableHighlight, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { estilos } from '../styleSheet/estilos';

function Conteudo() {
  const [nome, setNome] = useState('');
  const [lanche, setLanche] = useState('Hambúrguer');
  const [observacao, setObservacao] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [corDoInput, setCorDoInput] = useState('white');
  const [corDoObs, setCorDoObs] = useState('white');
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);

  const imagens = {
    'Hambúrguer': require('../../assets/hamburguer.jpg'),
    'Pizza': require('../../assets/pizza.jpg'),
    'Cachorro-Quente': require('../../assets/hotdog.png'),
  };

  function corDeFoco(tipo) {
    if (tipo === 'foco') {
      setCorDoInput('orange');
    } else {
      setCorDoInput('white');
    }
  }

  function confirmar() {
    if (nome === '') {
      setMensagem('Por favor, Digite seu nome!');
      setPedidoFinalizado(false);
    } else {
      setMensagem(`Pedido de: ${nome}\nLanche: ${lanche}${observacao ? `\nObservação: ${observacao}` : ''}`);
      setPedidoFinalizado(true);
    }
  }

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20}}>
      <View style={estilos.containerPrincipal}>
        <Text style={estilos.tituloApp}>Lanchonete App</Text>
        
        <TextInput placeholder="Digite seu nome" style={[estilos.inputNome, { backgroundColor: corDoInput }]} value={nome} onChangeText={setNome} onFocus={() => setCorDoInput('orange')} onBlur={() => setCorDoInput('white')} />

        <Text style={estilos.textoPicker}>Escolha seu lanche:</Text>
        <Picker selectedValue={lanche} style={estilos.picker} onValueChange={(itemValue) => setLanche(itemValue)}>
          <Picker.Item label="Hambúrguer" value="Hambúrguer" />
          <Picker.Item label="Pizza" value="Pizza" />
          <Picker.Item label="Cachorro-Quente" value="Cachorro-Quente" />
        </Picker>

        <TextInput placeholder="Observações (ex: sem cebola)" style={[estilos.observacoes, { backgroundColor: corDoObs }]} value={observacao} onChangeText={setObservacao} onFocus={() => setCorDoObs('orange')} onBlur={() => setCorDoObs('white')} />

        <TouchableHighlight style={estilos.botao} onPress={confirmar}>
          <Text style={estilos.textoBotao}>Fazer Pedido</Text>
        </TouchableHighlight>

        {mensagem !== '' && (
          <View style={estilos.resultado}>
            {pedidoFinalizado && <Image source={imagens[lanche]} style={{width:120,height:120,alignSelf:'center',marginBottom:10,resizeMode:'contain'}} />}
            <Text style={estilos.textoResultado}>{mensagem}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default Conteudo;
