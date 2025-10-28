import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Ícones do Ionicons
import * as Font from 'expo-font'; // Importando o pacote de fontes
import { useNavigation } from '@react-navigation/native'; // Importando o hook useNavigation

const QuadroDeAvisos = () => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Função para carregar as fontes
  useEffect(() => {
    const loadFonts = async () => {
      await Font.loadAsync({
        'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),
        'Montserrat-Medium': require('./assets/fonts/Montserrat-Medium.ttf'),
      });
      setFontsLoaded(true); // Definir que as fontes foram carregadas
    };
    loadFonts();
  }, []);

  // Hook para navegação
  const navigation = useNavigation();

  const handleEnviarNotificacao = async () => {
    if (!titulo.trim() || !descricao.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos antes de enviar.');
      return;
    }
  
    try {
      const response = await fetch('http://10.0.2.2:5000/send-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: titulo,
          message: descricao,
        }),
      });
  
      if (!response.ok) {
        throw new Error(`Erro no servidor: ${response.statusText}`);
      }
  
      Alert.alert('Sucesso', 'Notificação enviada com sucesso!');
      setTitulo('');
      setDescricao('');
    } catch (error) {
      console.error(error); // Adiciona logs de erro no console
      Alert.alert('Erro', `Erro ao enviar notificação: ${error.message}`);
    }
  };

  if (!fontsLoaded) {
    return null; // Espera até que as fontes estejam carregadas
  }

  return (
    <View style={styles.container}>
      {/* Header customizado */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Avisos</Text>
      </View>

      <Text style={styles.subheader}>
        Quadro de avisos foi criado para mensagens de emergência, que aparecerá para todos os responsáveis.
      </Text>
      <TextInput
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Título"
        placeholderTextColor="#aaa"
        style={styles.inputTitulo}
      />
      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Escreva sua mensagem"
        placeholderTextColor="#aaa"
        style={styles.inputDescricao}
        multiline
        numberOfLines={4}
      />
      <TouchableOpacity style={styles.button} onPress={handleEnviarNotificacao}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontFamily: 'Montserrat-Bold', // Usando a fonte Montserrat-Bold
    marginLeft: 10, // Espaço entre o ícone e o título
  },
  subheader: {
    color: '#DDD',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Montserrat-Medium', // Usando a fonte Montserrat-Medium
  },
  inputTitulo: {
    backgroundColor: '#DDDDDD',
    color: '#000',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    width: '100%',
    fontSize: 16,
    marginBottom: 15,
    fontFamily: 'Montserrat-Medium', // Usando a fonte Montserrat-Medium
  },
  inputDescricao: {
    backgroundColor: '#DDDDDD',
    color: '#000',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    width: '100%',
    fontSize: 16,
    marginBottom: 20,
    height: 100,
    textAlignVertical: 'top',
    fontFamily: 'Montserrat-Medium', // Usando a fonte Montserrat-Medium
  },
  button: {
    backgroundColor: '#444',
    borderRadius: 25,
    width: 300,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginLeft:45,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold', // Usando a fonte Montserrat-Bold
  },
});

export default QuadroDeAvisos;
