import React from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import backgroundImage from './assets/backgroundSino.png'; 
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function App() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
    >
      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Notificações</Text>
      </View>
      <View style={styles.container}>
        <TouchableOpacity 
          style={styles.textContainer} 
          onPress={() => navigation.navigate('ConversaMoto')}
        >
          <Icon name="user-circle" size={50} color="#ffffff" style={styles.icon} />
          <Text style={styles.infoText}>Conversas</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.textContainer} 
          onPress={() => navigation.navigate('QuadroDeAvisos')} 
        >
          <Icon name="exclamation-circle" size={50} color="#ffffff" style={styles.icon} />
          <Text style={styles.infoText}>Quadro de Avisos</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000'
  },
  header: {
    position: 'absolute',
    top: 50, 
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 40, 
  },
  headerText: {
    fontSize: 20,
    color: '#ffffff',
    fontFamily: 'Montserrat-Bold',
  },
  container: {
    position: 'absolute',
    top: 120, 
    left: 20,
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    fontFamily: 'Montserrat-Medium',
    marginBottom: 40, 
  },
  icon: {
    marginRight: 30,
    marginLeft: 30,
  },
  infoText: {
    color: '#ffffff', 
    fontSize: 18,
    fontFamily: 'Montserrat-Medium',
  },
});
