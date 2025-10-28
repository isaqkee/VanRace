
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { firestore } from './firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, addDoc } from 'firebase/firestore';
import * as Clipboard from 'expo-clipboard';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [nomeTurma, setNomeTurma] = useState('');
  const [codigoTurma, setCodigoTurma] = useState('');

  const handleBackPress = () => {
    navigation.goBack();
  };

  // Função para gerar um código aleatório de 5 dígitos
  const gerarCodigoAleatorio = () => {
    const codigo = Math.floor(10000 + Math.random() * 90000).toString(); // Gera um número de 5 dígitos
    setCodigoTurma(codigo);
  };

  // Função para copiar o código para o clipboard
  const copiarCodigo = async () => {
    if (codigoTurma) {
      await Clipboard.setStringAsync(codigoTurma); // Copia o código para o clipboard
      Alert.alert('Sucesso', 'Código copiado para a área de transferência!');
    } else {
      Alert.alert('Erro', 'Nenhum código disponível para copiar.');
    }
  };

  const handleCriarTurma = async () => {
    if (nomeTurma === '' || codigoTurma === '') {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      // Adicionando turma ao Firestore
      await addDoc(collection(firestore, 'turmas'), {
        nome: nomeTurma,
        codigo: codigoTurma,
      });

      // Salvando dados localmente com AsyncStorage
      await AsyncStorage.setItem('turma', JSON.stringify({ nome: nomeTurma, codigo: codigoTurma }));

      Alert.alert('Sucesso', 'Turma criada com sucesso!');
      navigation.navigate('HomePage');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar a turma.');
      console.error('Erro ao criar turma:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Criação de</Text>
        <Text style={styles.titleVolta}>Turma</Text>
      </View>

      <View>
        <Text style={styles.textoExplicativo}>
          É necessário para começar suas rotas uma Turma, nela você pode atender diferentes escolas e muitos responsáveis.
        </Text>
      </View>

      <View style={styles.contentt}>
        <View style={styles.content}>
          
          <TextInput
            style={styles.input}
            placeholder="Nome da Turma"
            placeholderTextColor="#aaa"
            value={nomeTurma}
            onChangeText={setNomeTurma}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="Código da Turma"
              placeholderTextColor="#aaa"
              value={codigoTurma}
              onChangeText={setCodigoTurma}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity onPress={copiarCodigo} style={styles.copy}>
              <Icon name="copy" size={24} color="#aaa" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={gerarCodigoAleatorio}>
            <Text style={styles.codi}>Gerar código automaticamente</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCriarTurma}>
          <Text style={styles.buttonText}>Criar Turma</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 0,
    width: '115%',
    height: 270,
    backgroundColor: '#f5f5f5',
    borderBottomLeftRadius: 60,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 30,
    zIndex: 1,
  },
  title: {
    marginLeft: 20,
    color: '#000',
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
  },
  contentt: {
    position: 'absolute',
    top: 420,
    left: 30,
    width: 350,
  },
  titleVolta: {
    marginLeft: 20,
    marginBottom: 30,
    color: '#000',
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
  },
  input: {
    color: '#fff',
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#fff',
    marginBottom: 20,
    flex: 1,
    fontFamily: 'Montserrat-Medium',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
    borderColor: '#fff',
  },
  copy: {
    marginBottom: 55,
    marginLeft: -25,
  },
  button: {
    backgroundColor: '#FFD942',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
  codi: {
    color: '#fff',
    fontFamily: 'Montserrat-Medium',
  },
  textoExplicativo: {

    color: '#fff',
    left: 10,
    fontFamily: 'Montserrat-Medium',
  },
});