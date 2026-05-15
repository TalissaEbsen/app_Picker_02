import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  containerPrincipal: { backgroundColor: '#f6eaa1', paddingHorizontal: 20, paddingVertical: 25, borderRadius: 15, width: '100%', maxWidth: 380, alignItems: 'center' },
  tituloApp: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 20, textAlign: 'center' },
  tituloConteudo: { fontSize: 16, fontWeight: '600', color: 'black', marginBottom: 12, textAlign: 'center', alignSelf: 'flex-start' },
  inputNome: { borderWidth: 0, paddingHorizontal: 15, paddingVertical: 12, marginBottom: 15, borderRadius: 5, fontSize: 15, backgroundColor: 'white', width: '100%' },
  textoPicker: { fontSize: 14, fontWeight: '500', color: 'black', marginBottom: 8, textAlign: 'center', alignSelf: 'flex-start' },
  picker: { height: 50, width: '100%', marginBottom: 15, backgroundColor: 'white', borderRadius: 5 },
  observacoes: { borderWidth: 0, paddingHorizontal: 15, paddingVertical: 12, marginBottom: 15, borderRadius: 5, fontSize: 14, backgroundColor: 'white', width: '100%' },
  botao: { backgroundColor: '#4caf50', paddingVertical: 12, paddingHorizontal: 50, borderRadius: 5, alignItems: 'center', marginTop: 10, marginBottom: 15 },
  textoBotao: { fontSize: 16, fontWeight: 'bold', color: 'white' },
  resultado: { marginTop: 15, padding: 15, backgroundColor: '#fff9c4', borderRadius: 8, alignItems: 'center', width: '100%' },
  textoResultado: { fontSize: 14, color: 'black', fontWeight: '500', textAlign: 'center' },
});

export { estilos };
