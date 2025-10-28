import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import backgroundImage from './assets/backgroundPerfil.png';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function App() {
  const navigation = useNavigation();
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
              navigation.navigate('PaginaEntrada'); 
            } catch (error) {
              console.log("Erro ao sair:", error);
            }
          },
        },
      ],
      { cancelable: false } 
    );
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Perfil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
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
          <TouchableOpacity style={styles.infoBlock} onPress={handleLogout}>
            <Text style={styles.titleSair}>Sair</Text>
          </TouchableOpacity>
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
    width: '100%',
    height: 110,
    backgroundColor: '#EFEDED',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    paddingTop: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 58,
  },
  headerText: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  belowHeaderContainer: {
    backgroundColor: '#FFD942',
    height: 270,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ativoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    justifyContent: 'center',
  },
  ativo: {
    color: '#000',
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
