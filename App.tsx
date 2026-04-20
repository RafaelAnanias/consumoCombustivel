import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function App() {
  const [distancia, setDistancia] = useState('');
  const [combustivel, setCombustivel] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);

  const calcularConsumo = () => {
    const d = parseFloat(distancia);  
    const c = parseFloat(combustivel);

    if (!d || d === 0 || !c || c === 0) {
      Alert.alert('Atenção!', 'O consumo em litros e a distância devem ser maiores que zero!');
      return;
    }

    const consumo = d / c;
    setResultado(consumo);
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.label}>Distância percorrida (km)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="0"
        value={distancia}
        onChangeText={setDistancia}
      />

      <Text style={styles.label}>Combustível gasto (l)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="0"
        value={combustivel}
        onChangeText={setCombustivel}
      />

      <View style={styles.buttonContainer}>
        <Button 
          title="CALCULAR" 
          onPress={calcularConsumo} 
          color="#2196F3" 
        />
      </View>

      {resultado !== null && (
        <Text style={styles.resultado}>
          Consumo médio: {resultado.toFixed(2)} km/l
        </Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3E5F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    width: '80%',
    height: 50,
    borderWidth: 1,
    borderColor: '#757575',
    backgroundColor: '#EEE',
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 20,
  },
  buttonContainer: {
    width: '50%',
    marginTop: 10,
  },
  resultado: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: 'bold',
  },
});