import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function PaginaEntrada() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('./cadastroBackground.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Bem-vindo ao</Text>
        <Text style={styles.titleVanrace}>Vanrace</Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.buttonOne]} 
          onPress={() => navigation.navigate('ClassificacaoM')}
        >
          <Text style={styles.buttonText1}>Motorista</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.buttonTwo]} 
          onPress={() => navigation.navigate('ClassificacaoR')}
        >
          <Text style={styles.buttonText2}>Responsável</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    transform: [{ scale: 1.1 }],
  },
  titleContainer: {
    alignItems: 'flex-start',
    marginTop: 120,
    marginRight: 130,
    
  },
  title: {
    fontFamily: 'Montserrat-Medium',
    fontSize: 30,
    color: '#FFf',
    textAlign: 'left',
  },
  titleVanrace: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 30,
    color: '#FFD942',
    textAlign: 'left',
  },
  buttonContainer: {
    width: '80%',
    marginBottom: 90,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 5,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonOne: {
    backgroundColor: '#FFD942',
    borderRadius: 20,
  },
  buttonTwo: {
    borderColor: '#FFD942',
    borderWidth: 2,
    borderRadius: 20,
  },
  buttonText1: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  buttonText2: {
    color: '#FFD942',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
});
