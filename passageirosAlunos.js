import React, { useState, useEffect } from 'react';
import { 
  View, 
  Image, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions, 
  Text, 
  ScrollView, 
  Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons'; 
import { useNavigation } from '@react-navigation/native';
import * as Font from 'expo-font';

const { width, height } = Dimensions.get('window');

const Pagamento = () => {
  const navigation = useNavigation();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [confirmacoes, setConfirmacoes] = useState({});
  const [nomesPassageiros, setNomesPassageiros] = useState([
    "Alice Souza", "Bruno Lima", "Camila Ferreira", "Diego Oliveira", 
    "Eduarda Santos", "Felipe Costa", "Gabriela Rocha", "Henrique Almeida",
    "Isabela Moreira", "João Silva", "Lucas Pereira", "Mariana Ribeiro"
  ]);

  useEffect(() => {
    const loadFonts = async () => {
      await Font.loadAsync({
        'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),
        'Montserrat-Medium': require('./assets/fonts/Montserrat-Medium.ttf'),
      });
      setFontsLoaded(true);
    };
    loadFonts();

    const loadConfirmacoes = async () => {
      const storedConfirmacoes = await AsyncStorage.getItem('confirmacoes');
      if (storedConfirmacoes) {
        setConfirmacoes(JSON.parse(storedConfirmacoes));
      }
    };

    loadConfirmacoes();
  }, []);

  const handlePress = (nome, action) => {
    const message = action === 'confirmar' 
      ? `Tem certeza que deseja confirmar ${nome}?` 
      : `Tem certeza que deseja remover ${nome}?`;

    Alert.alert(
      "Confirmação",
      message,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Sim", onPress: () => handleAction(nome, action) }
      ]
    );
  };

  const handleAction = async (nome, action) => {
    const updatedConfirmacoes = {
      ...confirmacoes,
      [nome]: action
    };
    
    setConfirmacoes(updatedConfirmacoes);

    // Salva no AsyncStorage apenas as confirmações de 'confirmar' e 'remover'
    await AsyncStorage.setItem('confirmacoes', JSON.stringify(updatedConfirmacoes));
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="black" marginTop={25} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Total de Passageiros</Text>
      </View>
 <ScrollView contentContainerStyle={styles.scrollContentContainer}>
      <Image
        source={require('./assets/passageiroAlunoBackground.png')} 
        style={styles.backgroundImage}
      />

     
        <Text style={styles.title}>Sesi Ferraz de Vasconcelos</Text>
        <Text style={styles.subTitle}>Turma da manhã 05:00 - 12:00</Text>
        <Text style={styles.confirmadosText}>{nomesPassageiros.length} alunos confirmados</Text>

        {nomesPassageiros.map((nome, index) => (
          <View 
            key={index} 
            style={[
              styles.passengerItem, 
              confirmacoes[nome] === 'confirmar' && styles.confirmadoItem,
              confirmacoes[nome] === 'remover' && styles.removidoItem
            ]}
          >
            <View style={styles.passengerInfo}>
              <Ionicons name="person-circle-outline" size={40} color="black" />
              <View style={styles.passengerTextContainer}>
                <Text style={styles.passengerName}>{nome}</Text>
                <Text style={styles.horarioText}>05:15</Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.confirmarButton}
                onPress={() => handlePress(nome, 'confirmar')}
              >
                <Ionicons 
                  name="add-circle-outline" 
                  size={30} 
                  color="#4CAF50" 
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.removerButton}
                onPress={() => handlePress(nome, 'remover')}
              >
                <Ionicons 
                  name="remove-circle-outline" 
                  size={30} 
                  color="#F44336" 
                />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width,
    height,
 
    opacity: 0.8,
  },
  header: {
    width: '100%',
    height: 110,
    backgroundColor: '#EFEDED',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    zIndex: 10,
  },
  headerText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    color: 'black',
    marginLeft: 60,
    marginTop:25,
  },
  scrollContentContainer: {
    paddingTop: 100,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 5,
  },
  subTitle: {
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
    color: '#555',
    marginBottom: 5,
  },
  confirmadosText: {
    fontSize: 14,
    fontFamily: 'Montserrat-Medium',
    color: '#888',
    marginBottom: 20,
  },
  passengerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EFEDED',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
  confirmadoItem: {
    backgroundColor: '#D0F0C0', // Verde
  },
  removidoItem: {
    backgroundColor: '#FFCDD2', // Vermelho
  },
  passengerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passengerTextContainer: {
    marginLeft: 10,
  },
  passengerName: {
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
  horarioText: {
    fontSize: 14,
    fontFamily: 'Montserrat-Medium',
    color: '#555',
  },
  actionButtons: {
    flexDirection: 'row',
  },
  confirmarButton: {
    marginRight: 10,
  },
  removerButton: {},
});

export default Pagamento;
