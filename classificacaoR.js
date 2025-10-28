import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function PaginaEntrada() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back-outline" size={24} color="white" />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={styles.title}>Bem-vindo</Text>
        <Text style={styles.titleVanrace}>Responsável</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.buttonOne]}
          onPress={() => navigation.navigate('LoginResponsavel')}
        >
          <Text style={styles.buttonText1}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonTwo]}
          onPress={() => navigation.navigate('FazerParteR')}
        >
          <Text style={styles.buttonText2}>Cadastrar-me</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'space-between',
    alignItems: 'center',
    transform: [{ scale: 1.1 }],
  },
  backButton: {
    position: 'absolute',
    top: 80,
    left: 20,
    padding: 10,
  },
  titleContainer: {
    alignItems: 'flex-start',
    marginTop: 120,
    marginRight: 130,
  },
  title: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 30,
    color: '#FFF',
    textAlign: 'left',
  },
  titleVanrace: {
    fontFamily: 'Montserrat-Medium',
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
