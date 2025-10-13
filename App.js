import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button,StyleSheet, Text,TextInput,View } from 'react-native';
export default function App() {

    const [pesoAsText, setPesoAsText]=useState('');
    const [estaturaAsText,setEstaturaAsText]=useState('');
    const [imcAsText, setImcAsText] = useState ('');
    const [estadoNutricional, setEstadoNuticional]=useState('');

    function onCalcularButtonTapped(){
      const peso = Number(pesoAsText);
      const estatura=Number(estaturaAsText);
      const imc = IndiceDeMasaCorporal(peso, estatura);
      setImcAsText(imc.toFixed(4));
      setEstadoNuticional(determinarEtadoNutricional(imc));
    }

    function onLimpiarButtonTapped(){
      setPesoAsText('');
      setEstaturaAsText('');
      setImcAsText('');
      setEstadoNuticional('');
    } 


    function IndiceDeMasaCorporal(peso, estatura) {
    return peso / (estatura * estatura);
    }

    function determinarEtadoNutricional(imc){
    if (imc < 18.5) {
      return "peso bajo";
    }
    if (imc < 25.0) {
      return "peso normal";
    }
    if (imc < 29.99){
      return "Sobrepeso";
    }
    if (imc <40.0){
      return "Obesidad"
    }
    return "Obesidad extrema"
  }

  return (
    <View style={styles.mainContainer}>
     <View style={styles.inputContainer}>
      <Text style={styles.textStyle}>
        Peso en kilogramos de la persona:
        </Text>
      <TextInput style={styles.inputStyle}
      keyboardType='numeric'
      onChangeText={setPesoAsText}
      value={pesoAsText}/>
      <Text style={styles.textStyle}>
        Estatura en metro de la persona:
        </Text>
      <TextInput style={styles.inputStyle}
      keyboardType='numeric'
      onChangeText={setEstaturaAsText}
      value={estaturaAsText}/>
     </View>
     <View style= {styles.commandContainer}>
      <Button title="Calcular" 
      onPress={onCalcularButtonTapped}></Button>
       <Button title = "Limpiar"
       onPress={onLimpiarButtonTapped}/>
     </View>

     <View style={styles.resultsContainer}>
      <Text>
        El indice de masa corporal de la persona es:
      </Text>
      <Text style={styles.textResultStyle}>
       {imcAsText}
      </Text>
      <Text>
        El estado nutricional de la persona es:
      </Text>
      <Text style={styles.textResultStyle}>
        {estadoNutricional}
      </Text>
     </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginVertical: 36,
    marginHorizontal:24,
    backgroundColor: '#fff',
    
  },
  inputContainer: {
    borderWidth: 2,
    borderColor: 'lightgray',
    padding: 16,
  },
  textStyle:{
    fontSize: 16,
  },
  inputStyle:{
    fontSize:16,
    borderWidth: 1,
    borderColor: 'lightgray',
    marginVertical: 8,
  },
  commandContainer:{
    flexDirection: 'row',
  justifyContent: 'space-evenly',
  marginVertical: 32,
  },
  resultsContainer : {
    borderColor: 'lightgray',
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,

  },
  textResultStyle:{
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 8,
  },
});