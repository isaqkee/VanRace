import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import backgroundImage from './assets/background.png';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native'; // Importação para navegação

export default function App() {
  const navigation = useNavigation(); // Usando o hook de navegação

  const [profileImage, setProfileImage] = useState(null);
  const [userData, setUserData] = useState({});

  useEffect(() => {
    loadProfileImage();
    loadUserData();
  }, []);

  const loadProfileImage = async () => {
    try {
      const storedImage = await AsyncStorage.getItem('profileImage');
      if (storedImage !== null) {
        setProfileImage(storedImage);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadUserData = async () => {
    try {
      const storedData = await AsyncStorage.getItem('userData');
      if (storedData !== null) {
        setUserData(JSON.parse(storedData));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const selectedImage = result.assets[0].uri;
      setProfileImage(selectedImage);
      await AsyncStorage.setItem('profileImage', selectedImage);
    }
  };

  const handleLogout = () => {
    // Exibir o alerta de confirmação
    Alert.alert(
      'Deseja mesmo sair?',
      'Você será desconectado da sua conta.',
      [
        {
          text: 'Cancelar',
          onPress: () => console.log('Logout cancelado'),
          style: 'cancel',
        },
        {
          text: 'Confirmar',
          onPress: async () => {
            try {
              // Limpar os dados armazenados
              await AsyncStorage.removeItem('userData');
              await AsyncStorage.removeItem('profileImage');
              
              // Navegar para a página de entrada
              navigation.navigate('PaginaEntrada'); // Redirecionar para a tela de entradaaa ne vey
            } catch (error) {
              console.log("Erro ao sair:", error);
            }
          },
        },
      ],
      { cancelable: false } // Impede que o alerta seja fechado ao tocar fora dele
    );
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.header}>
        {/* Botão de voltar com a função goBack */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Perfil</Text>
      </View>

      <ScrollView style={styles.scrollViewContent}>
        <View style={styles.belowHeaderContainer}>
          <TouchableOpacity onPress={pickImage} style={styles.profileImageContainer}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.profileImage} />
            ) : (
              <Ionicons name="person-circle-outline" size={100} color="white" />
            )}
          </TouchableOpacity>
          <View style={styles.ativoContainer}>
            <Ionicons name="ellipse" size={16} color="green" style={styles.ativoIcon} />
            <Text style={styles.ativo}>Ativo</Text>
          </View>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.infoBlock}>
            <Text style={styles.title}>Nome:</Text>
            <Text style={styles.subtitle}>{userData.nome || 'N/A'}</Text>
          </View>
          <View style={styles.infoBlock}>
            <Text style={styles.title}>Email:</Text>
            <Text style={styles.subtitle}>{userData.email || 'N/A'}</Text>
          </View>
          <View style={styles.infoBlock}>
            <Text style={styles.title}>Telefone:</Text>
            <Text style={styles.subtitle}>{userData.telefone || 'N/A'}</Text>
          </View>
          <View style={styles.infoBlock}>
            <Text style={styles.title}>Regiões:</Text>
            <Text style={styles.subtitle}>Ferraz de Vasconcelos</Text>
            <Text style={styles.subtitle}>Guainases</Text>
          </View>
          <View style={styles.infoBlock}>
            {/* Botão de Sair */}
            <TouchableOpacity onPress={handleLogout}>
              <Text style={styles.titleSair}>Sair</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
  },
  header: {
    position: 'absolute', // Fixando o header no topo
    top: 0,
    width: '100%',
    height: 95,
    backgroundColor: '#EFEDED',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    elevation: 5,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    zIndex: 10, // Garantindo que o header fique sobre outros elementos
  },
  backButton: {
    position: 'absolute',
    left: 30,
    top: 49,
  },
  headerText: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    width: '100%',
    bottom: 5,
  },
  belowHeaderContainer: {
    backgroundColor: 'black',
    height: 270,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginTop: 95, // Ajuste para a altura do header
    alignItems: 'center',
    justifyContent: 'center',
  },
  ativoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    width: '100%',
    justifyContent: 'center',
  },
  ativo: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
  },
  ativoIcon: {
    marginRight: 8,
  },
  profileImageContainer: {
    marginTop: 20,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#fff',
    padding: 3,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  infoContainer: {
    marginTop: 10,
    paddingHorizontal: 20,
    marginLeft: 20,
  },
  infoBlock: {
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
    color: '#555',
    marginTop: 5,
  },
  titleSair: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: '#FF0000',
  },
});
