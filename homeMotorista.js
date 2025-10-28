import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const HomePage = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/homeBackground.png')}
        style={styles.backgroundImage}
      />

      <View style={[styles.header, { backgroundColor: '#EFEDED' }]}>
        <TouchableOpacity style={styles.iconContainer} onPress={() => navigation.navigate('PerfilMotorista')}>
          <Ionicons name="person-circle-outline" size={30} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Home</Text>
        <TouchableOpacity onPress={() => navigation.navigate('NotificationsPageMO')}>
          <Ionicons name="notifications-outline" size={32} color="black" />
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.row}>
        <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Rotas')}
          >
            <Image
              source={require('./assets/button1.png')}
              style={styles.buttonImage}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Pagamento')}
          >
            <Image
              source={require('./assets/button2.png')}
              style={styles.buttonImage}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('PassageirosEscola')}
          >
            <Image
              source={require('./assets/button3.png')}
              style={styles.buttonImage}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Gasolina')}
          >
            <Image
              source={require('./assets/button4.png')}
              style={styles.buttonImage}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width,
    height,
    marginTop: 80,
    zIndex: -1, 
  },
  header: {
    zIndex: 1, 
    position: 'absolute', 
    top: 0,
    width: '100%',
    height: 110,
    alignItems: 'center',
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 10,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    paddingTop: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  headerText: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  iconContainer: {
    padding: 10, 
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: height * 0.4,
    width: width * 0.8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: -30,
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonImage: {
    width: 200,
    height: 200,
  },
});

export default HomePage;
