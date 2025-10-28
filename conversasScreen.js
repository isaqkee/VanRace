import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ConversasScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Conversas</Text>
      </View>

      {/* Chat Icon and Text */}
      <TouchableOpacity 
        style={styles.chatContainer} 
        onPress={() => navigation.navigate('ChatPais')}  // Navegando para ChatPais.js
      >
        <Ionicons name="person-circle" size={50} color="black" />
        <Text style={styles.chatText}>Bate-papo com motorista</Text>
      </TouchableOpacity>

      {/* Image in Bottom Corner */}
      <View style={styles.bottomDecor}>
        <Image
          source={require('./assets/conversaBackgroundR.png')} 
          style={styles.amareloImage}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({ 
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50, // Ajuste conforme necessário
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    flex: 1,
    textAlign: 'center',
  },
  chatContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
  },
  chatText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#000',
    fontFamily: 'Montserrat-Medium',
  },
  bottomDecor: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  amareloImage: {
    width: 250,  
    height: 245,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});

export default ConversasScreen;
