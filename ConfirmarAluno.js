import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import backgroundImage from './assets/backConfirm.png';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 

export default function App() {
  const navigation = useNavigation(); 
  const [expanded1, setExpanded1] = useState(false);
  const [expanded2, setExpanded2] = useState(false);

  const [choices, setChoices] = useState({
    Giovanna: { ida: null, volta: null },
    Iasmin: { ida: null, volta: null },
  });

  
  useEffect(() => {
    const loadChoices = async () => {
      try {
        const savedChoices = await AsyncStorage.getItem('choices');
        if (savedChoices) {
          setChoices(JSON.parse(savedChoices));
        }
      } catch (error) {
        console.error('Erro ao carregar escolhas do AsyncStorage', error);
      }
    };
    loadChoices();
  }, []);

  
  const saveChoices = async (updatedChoices) => {
    try {
      await AsyncStorage.setItem('choices', JSON.stringify(updatedChoices));
      setChoices(updatedChoices);
    } catch (error) {
      console.error('Erro ao salvar escolhas no AsyncStorage', error);
    }
  };

  const toggleExpand1 = () => {
    setExpanded1(!expanded1);
  };

  const toggleExpand2 = () => {
    setExpanded2(!expanded2);
  };

  const handleChoice = (child, type, choice) => {
    const updatedChoices = {
      ...choices,
      [child]: {
        ...choices[child],
        [type]: choice,
      },
    };
    saveChoices(updatedChoices);
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Confirmar</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.belowHeaderContainer}>
          <Text style={styles.belowHeaderText}>Samuel</Text>

          <TouchableOpacity onPress={toggleExpand1} style={styles.textContainer}>
            <Text style={styles.upperText}>Giovanna</Text>
            <Text style={styles.lowerText}>13:00 - 18:50</Text>
            {expanded1 && (
              <View style={styles.expandedContent}>
                <Text style={styles.iconText}>Ida:</Text>
                <View style={styles.iconRow}>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Giovanna', 'ida', true)}
                  >
                    <Ionicons
                      name={choices.Giovanna.ida === true ? 'checkmark-circle' : 'checkmark-circle-outline'}
                      size={32}
                      color="green"
                    />
                    <Text>Vai</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Giovanna', 'ida', false)}
                  >
                    <Ionicons
                      name={choices.Giovanna.ida === false ? 'close-circle' : 'close-circle-outline'}
                      size={32}
                      color="red"
                    />
                    <Text>Não vai</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.iconText}>Volta:</Text>
                <View style={styles.iconRow}>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Giovanna', 'volta', true)}
                  >
                    <Ionicons
                      name={choices.Giovanna.volta === true ? 'checkmark-circle' : 'checkmark-circle-outline'}
                      size={32}
                      color="green"
                    />
                    <Text>Vai</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Giovanna', 'volta', false)}
                  >
                    <Ionicons
                      name={choices.Giovanna.volta === false ? 'close-circle' : 'close-circle-outline'}
                      size={32}
                      color="red"
                    />
                    <Text>Não vai</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={toggleExpand2} style={styles.textContainer}>
            <Text style={styles.upperText}>Iasmin</Text>
            <Text style={styles.lowerText}>13:00 - 18:50</Text>

            {expanded2 && (
              <View style={styles.expandedContent}>
                <Text style={styles.iconText}>Ida:</Text>
                <View style={styles.iconRow}>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Iasmin', 'ida', true)}
                  >
                    <Ionicons
                      name={choices.Iasmin.ida === true ? 'checkmark-circle' : 'checkmark-circle-outline'}
                      size={32}
                      color="green"
                    />
                    <Text>Vai</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Iasmin', 'ida', false)}
                  >
                    <Ionicons
                      name={choices.Iasmin.ida === false ? 'close-circle' : 'close-circle-outline'}
                      size={32}
                      color="red"
                    />
                    <Text>Não vai</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.iconText}>Volta:</Text>
                <View style={styles.iconRow}>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Iasmin', 'volta', true)}
                  >
                    <Ionicons
                      name={choices.Iasmin.volta === true ? 'checkmark-circle' : 'checkmark-circle-outline'}
                      size={32}
                      color="green"
                    />
                    <Text>Vai</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => handleChoice('Iasmin', 'volta', false)}
                  >
                    <Ionicons
                      name={choices.Iasmin.volta === false ? 'close-circle' : 'close-circle-outline'}
                      size={32}
                      color="red"
                    />
                    <Text>Não vai</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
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
  scrollViewContent: {
    paddingBottom: 20,
  },
  belowHeaderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    top: 40,
  },
  belowHeaderText: {
    color: '#000',
    fontSize: 25,
    marginBottom: 5,
    fontFamily: 'Montserrat-Bold',
  },
  textContainer: {
    backgroundColor: '#EFEDED',
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    width: '90%',
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'flex-start',
    fontFamily: 'Montserrat-Bold',

  },
  upperText: {
    fontSize: 18,
    color: '#000',
    fontFamily: 'Montserrat-Bold',
    marginTop: 3,
    marginLeft: 10,
  },
  lowerText: {
    fontSize: 14,
    fontFamily: 'Montserrat-Medium',
    color: '#000',
    marginTop: 3,
    marginLeft: 10,
  },
  expandedContent: {
    marginTop: 10,
    backgroundColor: '#EFEDED', 
    padding: 10,
    borderRadius: 10,
    width: '100%', 
    alignItems: 'flex-start',
  },
  iconText: {
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 10,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  iconContainer: {
    alignItems: 'center',
  },
});