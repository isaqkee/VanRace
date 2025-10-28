import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Importando AsyncStorage

export default function LoginScreen() {
  const navigation = useNavigation(); // Hook para a navegação

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  
  const [lembrar, setLembrar] = useState(false);
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUserData = await AsyncStorage.getItem('userData');
        if (storedUserData) {
          const userData = JSON.parse(storedUserData);
          // Verifica se o checkbox "lembrar" está ativo e preenche os campos
          if (userData.lembrar) {
            setEmail(userData.email);
            setSenha(userData.senha);
            setLembrar(true);
          }
        }
      } catch (error) {
        console.error('Erro ao recuperar os dados do usuário:', error);
      }
    };

    loadUserData();
  }, []);

  const toggleLembrar = () => {
    setLembrar(!lembrar);
  };

  const toggleSenhaVisivel = () => {
    setSenhaVisivel(!senhaVisivel);
  };

  const login = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem('userData');
      if (storedUserData) {
        const userData = JSON.parse(storedUserData);
        // Verifica se o e-mail e senha coincidem com os dados salvos
        if (userData.email === email && userData.senha === senha) {
          Alert.alert('Login bem-sucedido', 'Bem-vindo de volta!', [
            { text: 'OK', onPress: () => navigation.navigate('HomePageR') }
          ]);
        } else {
          Alert.alert('Erro', 'E-mail ou senha incorretos.');
        }
      } else {
        Alert.alert('Erro', 'Nenhum usuário encontrado. Cadastre-se primeiro.');
      }
      
      // Salva os dados se "lembrar" estiver ativado
      if (lembrar) {
        const userDataToStore = {
          email,
          senha,
          lembrar: true,
        };
        await AsyncStorage.setItem('userData', JSON.stringify(userDataToStore));
      } else {
        // Se "lembrar" não estiver ativado, limpa os dados salvos
        await AsyncStorage.removeItem('userData');
      }
    } catch (error) {
      console.error('Erro ao recuperar os dados do usuário:', error);
      Alert.alert('Erro', 'Erro ao recuperar os dados. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Bem-Vindo</Text>
        <Text style={styles.titleVolta}>de volta</Text>
      </View>

      <View style={styles.contentt}>
        <View style={styles.content}>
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
              style={styles.input}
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
                name={senhaVisivel ? "eye" : "eye-off"}
                size={24}
                color="#000"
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

        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.registerText} onPress={() => navigation.navigate('FazerParteR')}>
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
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 0,
    width: '115%',
    height: 270,
    backgroundColor: '#000000',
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
  contentt: {
    position: 'absolute',
    top: 350,
    left: 30,
    width: 330,
  },
  titleVolta: {
    marginLeft: 20,
    marginBottom: 30,
    color: '#fff',
    fontSize: 30,
    fontFamily: 'Montserrat-Bold',
  },
  input: {
    color: '#000',
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#000',
    marginBottom: 40,
    flex: 1,
    fontFamily: 'Montserrat-Medium',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
    borderColor: '#000',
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
    borderColor: '#000',
    borderWidth: 1,
    marginRight: 10,
  },
  checkedCheckbox: {
    backgroundColor: '#000',
  },
  label: {
    color: '#000',
    fontFamily: 'Montserrat-Medium',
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
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  registerText: {
    color: '#8F8F8F',
    textAlign: 'center',
    marginTop: 20,
    fontFamily: 'Montserrat-Medium',
  },
});
