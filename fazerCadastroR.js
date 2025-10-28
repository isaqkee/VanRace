import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { firestore } from './firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FazerParte() {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmarSenhaVisivel, setConfirmarSenhaVisivel] = useState(false);

  const toggleSenhaVisivel = () => {
    setSenhaVisivel(!senhaVisivel);
  };

  const toggleConfirmarSenhaVisivel = () => {
    setConfirmarSenhaVisivel(!confirmarSenhaVisivel);
  };

  const handleNextPress = async () => {
    if (email && senha && confirmarSenha && nome && telefone) {
      if (senha !== confirmarSenha) {
        Alert.alert('Erro', 'As senhas não coincidem.');
        return;
      }
  
      try {
        // Adiciona o usuário no Firestore
        const docRef = await addDoc(collection(firestore, 'usuarios'), {
          email: email,
          senha: senha,
          nome: nome,
          telefone: telefone,
          createdAt: serverTimestamp(),
        });
        console.log('Documento adicionado com ID: ', docRef.id);
  
        // Salva os dados no AsyncStorage
        await AsyncStorage.setItem('userData', JSON.stringify({
          email: email,
          senha: senha,
          nome: nome,
          telefone: telefone,
        }));
  
        Alert.alert('Sucesso', 'Dados salvos com sucesso!', [
          {
            text: 'OK',
            onPress: () => {
              // Limpa os campos
              setEmail('');
              setSenha('');
              setNome('');
              setTelefone('');
              setConfirmarSenha('');
              // Navega para a tela CadastroCrianca
              navigation.navigate('CadastroCrianca');
            },
          },
        ]);
      } catch (error) {
        console.error('Erro ao salvar os dados: ', error);
        Alert.alert('Erro', 'Erro ao salvar os dados. Tente novamente.');
      }
    } else {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
    }
  };
  
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Limpa os campos quando a tela é focada
      setEmail('');
      setSenha('');
      setNome('');
      setTelefone('');
      setConfirmarSenha('');
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>

      <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Venha fazer</Text>
        <Text style={styles.titleVolta}>parte!</Text>
      </View>

      
        <View style={styles.content}>
          <TextInput
            style={styles.input}
            placeholder="Nome/Sobrenome"
            placeholderTextColor="#000"
            value={nome}
            onChangeText={setNome}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TextInput
            style={styles.input}
            placeholder="Telefone"
            placeholderTextColor="#000"
            value={telefone}
            onChangeText={setTelefone}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#000"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha"
              placeholderTextColor="#000"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!senhaVisivel}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity onPress={toggleSenhaVisivel} style={styles.eyeIcon}>
              <Icon
                name={senhaVisivel ? 'eye' : 'eye-off'}
                size={24}
                color="#000"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Confirmar senha"
              placeholderTextColor="#000"
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              secureTextEntry={!confirmarSenhaVisivel}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity onPress={toggleConfirmarSenhaVisivel} style={styles.eyeIcon}>
              <Icon
                name={confirmarSenhaVisivel ? 'eye' : 'eye-off'}
                size={24}
                color="#000"
              />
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
    backgroundColor: '#fff',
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
    marginBottom: 35,
    fontFamily: 'Montserrat-Medium',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    color: '#000',
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#000',
    marginBottom: 35,
    paddingRight: 40,
    width: '100%',
    fontFamily: 'Montserrat-Medium',
  },
  eyeIcon: {
    position: 'absolute',
    top: 0,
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
