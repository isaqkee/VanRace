import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Image, ScrollView } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Ionicons from 'react-native-vector-icons/Ionicons';

const LocalizacaoAluno = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Header fixo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
          <Ionicons name="chevron-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Localização atual</Text>
      </View>

      {/* Conteúdo rolável */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ImageBackground source={require('./assets/amarelo.png')} style={styles.backgroundImage}>
          {/* Imagem do Usuário */}
          <View style={styles.iconContainer}>
            <Image source={require('./assets/user.png')} style={styles.userImage} />
          </View>

          {/* Status "Já Chegou" */}
          <View style={styles.statusContainer}>
            <View style={styles.statusCircle} />
            <Text style={styles.statusText}>Já chegou !</Text>
          </View>

          {/* Mapa */}
          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: -23.5408,
                longitude: -46.3716,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{
                  latitude: -23.5408,
                  longitude: -46.3716,
                }}
                title={"Localização Atual"}
              />
            </MapView>
          </View>

          {/* Tempo Aproximado */}
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>Tempo aproximado:</Text>
            <Text style={styles.time}>10 Minutos</Text>
          </View>
        </ImageBackground>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEDED',
  },
  header: {
    width: '100%',
    backgroundColor: '#efeded',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    position: 'absolute', 
    top: 0,
    zIndex: 10, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  scrollContent: {
    paddingTop: 120, 
    flexGrow: 1,
    justifyContent: 'center',
  },
  backIcon: {
    position: 'absolute',
    left: 20,
    bottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    color: 'black',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  iconContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  userImage: {
    width: 150,
    height: 150,
    borderRadius: 50,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 100,
    borderRadius: 15,
    marginVertical: 20,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 12,
  },
  statusCircle: {
    width: 20,
    height: 20,
    backgroundColor: 'green',
    borderRadius: 10,
    marginRight: 10,
  },
  statusText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
  },
  mapContainer: {
    width: '80%',
    height: 200,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 20,
    borderColor: 'white',
    alignSelf: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.6,
    shadowRadius: 3,
    elevation: 12,
  },
  map: {
    alignSelf: 'center',
    width: '100%',
    height: '100%',
  },
  timeContainer: {
    backgroundColor: 'white',
    width: 350,
    padding: 15,
    borderRadius: 13,
    alignItems: 'flex-start',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 12,
  },
  timeText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  time: {
    fontSize: 17,
    marginTop: 10,
    marginBottom: 5,
    fontFamily: 'Montserrat-Medium',
  },
});

export default LocalizacaoAluno;
