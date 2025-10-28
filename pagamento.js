import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions, Text, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const Pagamento = () => {
  const navigation = useNavigation(); 

  const [paidItems, setPaidItems] = useState([]);
  const [unpaidItems, setUnpaidItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const storedPaidItems = await AsyncStorage.getItem('paidItems');
      const storedUnpaidItems = await AsyncStorage.getItem('unpaidItems');

      if (storedPaidItems !== null) {
        setPaidItems(JSON.parse(storedPaidItems));
      } else {
        setPaidItems([
          { name: 'Ana Lucia Mendes', value: 'R$ 250' },
          { name: 'Fellipe Almeida', value: 'R$ 150' },
          { name: 'Henrique Pereira', value: 'R$ 180' },
          { name: 'Cauã Machado', value: 'R$ 200' },
        ]);
      }

      if (storedUnpaidItems !== null) {
        setUnpaidItems(JSON.parse(storedUnpaidItems));
      } else {
        setUnpaidItems([
          { name: 'Jean Victor', value: 'R$ 170' },
          { name: 'Victor Z. Xisto', value: 'R$ 870' },
          { name: 'Diogo Inucencio', value: 'R$ 190' },
          { name: 'João Victor Ferreira', value: 'R$ 210' },
        ]);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os itens de pagamento.');
    }
  };

  const saveItems = async (paidItems, unpaidItems) => {
    try {
      await AsyncStorage.setItem('paidItems', JSON.stringify(paidItems));
      await AsyncStorage.setItem('unpaidItems', JSON.stringify(unpaidItems));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar os itens de pagamento.');
    }
  };

  const moveToPaid = (item) => {
    const updatedPaidItems = [...paidItems, item];
    const updatedUnpaidItems = unpaidItems.filter(i => i.name !== item.name);
    setPaidItems(updatedPaidItems);
    setUnpaidItems(updatedUnpaidItems);
    saveItems(updatedPaidItems, updatedUnpaidItems);
  };

  const moveToUnpaid = (item) => {
    const updatedUnpaidItems = [...unpaidItems, item];
    const updatedPaidItems = paidItems.filter(i => i.name !== item.name);
    setPaidItems(updatedPaidItems);
    setUnpaidItems(updatedUnpaidItems);
    saveItems(updatedPaidItems, updatedUnpaidItems);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="black" marginTop={25} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Pagamento</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContentContainer}>
      <Image
        source={require('./assets/pagamentoBackground.png')} 
        style={styles.backgroundImage}
      />
      
      
        <Text style={styles.title}>Panilha de Pagamento</Text>
        
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitleGreen}>Pagos:</Text>
          {paidItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.item} onPress={() => moveToUnpaid(item)}>
              <Text style={styles.itemText}>{item.name}</Text>
              <View style={styles.itemValueContainer}>
                <Text style={styles.itemValue}>{item.value}</Text>
                <Ionicons name="add" size={16} color="green" style={styles.icon} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitleRed}>Não Pagos:</Text>
          {unpaidItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.item} onPress={() => moveToPaid(item)}>
              <Text style={styles.itemText}>{item.name}</Text>
              <View style={styles.itemValueContainer}>
                <Text style={styles.itemValue}>{item.value}</Text>
                <Ionicons name="remove" size={16} color="red" style={styles.icon} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width,
    height,
    marginTop: 130,
  },
  
  header: {
    width: '100%',
    height: 110,
    backgroundColor: '#EFEDED',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
    position: 'absolute',
    top: 0,
    zIndex: 1,
    borderBottomLeftRadius:25,
    borderBottomRightRadius:25,
   
  },
  headerText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    marginRight: 140,
    marginTop: 25,
  },
  scrollContentContainer: {
    paddingTop: 125,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'left',
    fontFamily: 'Montserrat-Bold', 
  },
  sectionContainer: {
    marginBottom: 20,
    backgroundColor: '#EFEDED',
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
  sectionTitleGreen: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 10,
    fontFamily: 'Montserrat-Medium',
  },
  sectionTitleRed: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 10,
    fontFamily: 'Montserrat-Medium',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  itemText: {
    fontSize: 16,
    fontFamily: 'Montserrat-Medium', 
  },
  itemValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemValue: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Montserrat-Medium', 
    marginRight: 5,
  },
  icon: {
    marginLeft: 5,
  },
});

export default Pagamento;
