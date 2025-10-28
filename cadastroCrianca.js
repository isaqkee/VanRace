import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { firestore } from './firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CriacaoTurma() {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [escola, setEscola] = useState('');
  const [endereco, setEndereco] = useState('');
  const [codigo, setCodigo] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  const toggleSenhaVisivel = () => {
    setSenhaVisivel(!senhaVisivel);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleCodigoChange = (text) => {
    if (/^\d*$/.test(text) && text.length <= 5) {
      setCodigo(text);
    }
  };

  const handleNextPress = async () => {
    if (email && idade && escola && endereco && codigo) {
      try {
        // Adiciona os dados da turma no Firestore
        const docRef = await addDoc(collection(firestore, 'criancas'), {
          email,
          idade,
          escola,
          endereco,
          codigo,
          createdAt: serverTimestamp(),
        });
        console.log('Documento adicionado com ID: ', docRef.id);

        // Salva os dados no AsyncStorage
        await AsyncStorage.setItem('turmaData', JSON.stringify({
          email,
          idade,
          escola,
          endereco,
          codigo,
        }));

        Alert.alert('Sucesso', 'Dados do aluno salvos com sucesso!', [
          {
            text: 'OK',
            onPress: () => {
              // Limpar os campos após a criação
              setEmail('');
              setIdade('');
              setEscola('');
              setEndereco('');
              setCodigo('');
              
              // Navega para a página "homeResponsavel"
              navigation.navigate('HomePageR');
            },
          },
        ]);
      } catch (error) {
        console.error('Erro ao salvar os dados: ', error);
        alert('Erro ao salvar os dados. Tente novamente.');
      }
    } else {
      alert('Por favor, preencha todos os campos.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Cadastre</Text>
        <Text style={styles.titleVolta}>o aluno!</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <TextInput
            style={styles.input}
            placeholder="Nome/Sobrenome"
            placeholderTextColor="#000"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TextInput
            style={styles.input}
            placeholder="Idade"
            placeholderTextColor="#000"
            value={idade}
            onChangeText={setIdade}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="numeric"
          />

          <TextInput
            style={styles.input}
            placeholder="Escola"
            placeholderTextColor="#000"
            value={escola}
            onChangeText={setEscola}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TextInput
            style={styles.input}
            placeholder="Endereço"
            placeholderTextColor="#000"
            value={endereco}
            onChangeText={setEndereco}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View>
            <Text style={styles.codi}>Código</Text>
            <View style={styles.codigoContainer}>
              <TextInput
                style={styles.codigoInput}
                value={codigo}
                onChangeText={handleCodigoChange}
                placeholder="_ _ _ _ _"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
                maxLength={5}
              />
              <Text style={styles.codigoHint}>Insira o código fornecido pelo motorista</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNextPress}>
          <Text style={styles.buttonText}>Criar conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    position: 'absolute',
    top: 0,
    width: '115%',
    height: 270,
    backgroundColor: '#000',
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
    color: '#fff',
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
  },
  titleVolta: {
    marginLeft: 20,
    marginBottom: 30,
    color: '#fff',
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
  },
  scrollContent: {
    paddingTop: 320,
    paddingBottom: 20,
  },
  content: {
    paddingHorizontal: 30,
  },
  input: {
    color: '#000',
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#000',
    marginBottom: 50,
    fontFamily: 'Montserrat-Medium',
  },
  codigoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  codigoInput: {
    fontSize: 24,
    textAlign: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#E8E8E8',
    backgroundColor: '#E8E8E8',
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: 150,
  },
  codigoHint: {
    marginTop: 5,
    color: '#8F8F8F',
    fontSize: 12,
    fontFamily: 'Montserrat-Medium',
  },
  button: {
    backgroundColor: '#FFD942',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
  codi: {
    textAlign: 'center',
    color: '#000',
    fontSize: 16,
    marginBottom: 10,
  },
});
