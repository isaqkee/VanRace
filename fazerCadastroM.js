import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { firestore } from './firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Font from 'expo-font';

export default function FazerParte() {
  const navigation = useNavigation();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const [email, setEmail] = useState('');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [placa, setPlaca] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmarSenhaVisivel, setConfirmarSenhaVisivel] = useState(false);

  const toggleSenhaVisivel = () => setSenhaVisivel(!senhaVisivel);
  const toggleConfirmarSenhaVisivel = () => setConfirmarSenhaVisivel(!confirmarSenhaVisivel);

  const loadFonts = async () => {
    await Font.loadAsync({
      'Montserrat-Medium': require('./assets/fonts/Montserrat-Medium.ttf'),
      'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),
    });
    setFontsLoaded(true);
  };

  useEffect(() => {
    loadFonts();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setEmail('');
      setNome('');
      setTelefone('');
      setPlaca('');
      setSenha('');
      setConfirmarSenha('');
    });

    return unsubscribe;
  }, [navigation]);

  const handleNextPress = async () => {
    if (nome && email && telefone && placa && senha && confirmarSenha) {
      if (senha !== confirmarSenha) {
        alert('As senhas não coincidem.');
        return;
      }

      try {
        const docRef = await addDoc(collection(firestore, 'usuarios'), {
          nome,
          email,
          telefone,
          placa,
          senha,
          createdAt: serverTimestamp(),
        });

        await AsyncStorage.setItem(
          'userData',
          JSON.stringify({ nome, email, telefone, placa, senha })
        );

        Alert.alert('Sucesso', 'Dados salvos com sucesso!', [
          { text: 'OK', onPress: () => navigation.navigate('CriacaoTurma') },
        ]);
      } catch (error) {
        alert('Erro ao salvar os dados. Tente novamente.');
      }
    } else {
      alert('Por favor, preencha todos os campos.');
    }
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="chevron-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Venha fazer</Text>
          <Text style={[styles.title, styles.boldTitle]}>parte!</Text>
        </View>
        <View style={styles.content}>
          <TextInput
            style={styles.input}
            placeholder="Nome/Sobrenome"
            placeholderTextColor="#aaa"
            value={nome}
            onChangeText={setNome}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Telefone"
            placeholderTextColor="#aaa"
            value={telefone}
            onChangeText={setTelefone}
          />
          <TextInput
            style={styles.input}
            placeholder="Placa da Van"
            placeholderTextColor="#aaa"
            value={placa}
            onChangeText={setPlaca}
          />
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha"
              placeholderTextColor="#aaa"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!senhaVisivel}
            />
            <TouchableOpacity onPress={toggleSenhaVisivel} style={styles.eyeIcon}>
              <Icon name={senhaVisivel ? 'eye' : 'eye-off'} size={24} color="#aaa" />
            </TouchableOpacity>
          </View>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Confirmar senha"
              placeholderTextColor="#aaa"
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              secureTextEntry={!confirmarSenhaVisivel}
            />
            <TouchableOpacity onPress={toggleConfirmarSenhaVisivel} style={styles.eyeIcon}>
              <Icon name={confirmarSenhaVisivel ? 'eye' : 'eye-off'} size={24} color="#aaa" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.button} onPress={handleNextPress}>
            <Text style={styles.buttonText}>Próximo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    backgroundColor: '#f5f5f5',
    borderBottomLeftRadius: 60,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 30,
  },
  backButton: {
    marginTop: 40,
  },
  title: {
    color: '#000',
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
  },
  boldTitle: {
    fontFamily: 'Montserrat-Bold',
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  content: {
    marginTop: 30,
    paddingHorizontal: 20,

  },
  input: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
    borderBottomWidth: 1,
    borderColor: '#fff',
    marginBottom: 25,
    margin:10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
   
  },
  passwordInput: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
    borderBottomWidth: 1,
    borderColor: '#fff',
    paddingRight: 40,
    flex: 1,
    margin:10,
  },
  eyeIcon: {
    position: 'absolute',
    right: 0,
    paddingHorizontal: 10,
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
});
