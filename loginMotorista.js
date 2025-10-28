import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [lembrar, setLembrar] = useState(false);
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  useEffect(() => {
    const loadCredentials = async () => {
      const savedEmail = await AsyncStorage.getItem('savedEmail');
      const savedSenha = await AsyncStorage.getItem('savedSenha');
      const savedLembrar = await AsyncStorage.getItem('lembrar');
      
      if (savedLembrar === 'true') {
        setLembrar(true);
        if (savedEmail) setEmail(savedEmail);
        if (savedSenha) setSenha(savedSenha);
      }
    };

    loadCredentials();

    // Limpa as credenciais ao sair da tela
    return () => {
      if (!lembrar) {
        AsyncStorage.removeItem('savedEmail');
        AsyncStorage.removeItem('savedSenha');
        AsyncStorage.setItem('lembrar', 'false');
      }
    };
  }, [lembrar]);

  const toggleLembrar = () => {
    setLembrar(!lembrar);
  };

  const toggleSenhaVisivel = () => {
    setSenhaVisivel(!senhaVisivel);
  };

  const handleLoginPress = async () => {
    try {
      const savedUserData = await AsyncStorage.getItem('userData');
      if (savedUserData) {
        const userData = JSON.parse(savedUserData);
        if (userData.email === email && userData.senha === senha) {
          Alert.alert('Sucesso', 'Login realizado com sucesso!');

          // Salva as credenciais se "lembrar" estiver ativado
          if (lembrar) {
            await AsyncStorage.setItem('savedEmail', email);
            await AsyncStorage.setItem('savedSenha', senha);
            await AsyncStorage.setItem('lembrar', 'true');
          }

          navigation.navigate('HomePage');
        } else {
          Alert.alert('Erro', 'Email ou senha incorretos.');
        }
      } else {
        Alert.alert('Erro', 'Usuário não encontrado.');
      }
    } catch (error) {
      console.error('Erro ao fazer login: ', error);
      Alert.alert('Erro', 'Não foi possível realizar o login. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Bem-Vindo</Text>
        <Text style={styles.titleVolta}>de volta</Text>
      </View>

      <View style={styles.contentt}>
        <View style={styles.content}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor="#aaa"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!senhaVisivel}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity onPress={toggleSenhaVisivel} style={styles.eyeIcon}>
              <Icon
                name={senhaVisivel ? "eye" : "eye-off"}
                size={24}
                color="#aaa"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.checkboxContainer}>
          <TouchableOpacity onPress={toggleLembrar} style={styles.checkbox}>
            <View style={[styles.checkbox, lembrar && styles.checkedCheckbox]} />
          </TouchableOpacity>
          <Text style={styles.label}>Lembre-me!</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleLoginPress}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.registerText} onPress={() => navigation.navigate('FazerParte')}>
            Não tem uma conta? Cadastre-se!
          </Text>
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
    fontFamily:'Montserrat-Bold',
  },
  contentt: {
    position: 'absolute',
    top: 350,
    left: 30,
    width: 330,
  },
  titleVolta: {
    marginLeft: 20,
    marginBottom: 30,
    color: '#000',
    fontSize: 30,
    fontFamily:'Montserrat-Bold',
  },
  input: {
    color: '#fff',
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#fff',
    marginBottom: 40,
    flex: 1,
    fontFamily:'Montserrat-Medium',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
    borderColor: '#fff',
    fontFamily:'Montserrat-Medium',
  },
  eyeIcon: {
    marginBottom: 55,
    marginLeft: -25,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderColor: '#fff',
    borderWidth: 1,
    marginRight: 10,
  },
  checkedCheckbox: {
    backgroundColor: '#fff',
  },
  label: {
    color: '#fff',
    fontFamily:'Montserrat-Medium',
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
    fontFamily:'Montserrat-Bold',
  },
  registerText: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 20,
    fontFamily:'Montserrat-Medium',
  },
});
