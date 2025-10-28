import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  TouchableWithoutFeedback,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import backgroundImage from './assets/background1.png';
import adicionarImagem from './assets/Adicionar2.png';
import { useNavigation } from '@react-navigation/native';

export default function App() {
  const [items, setItems] = useState([]);
  const [valueText, setValueText] = useState('');
  const [dateText, setDateText] = useState('');
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    loadItems();
  }, []);

  const saveItems = async (newItems) => {
    try {
      await AsyncStorage.setItem('items', JSON.stringify(newItems));
      setItems(newItems);
    } catch (error) {
      console.error('Error saving data to AsyncStorage', error);
    }
  };

  const loadItems = async () => {
    try {
      const storedItems = await AsyncStorage.getItem('items');
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error('Error loading data from AsyncStorage', error);
    }
  };

  const addNewItem = () => {
    if (valueText.trim() && dateText.trim()) {
      const formattedValue = `R$ ${valueText.replace(',', '.')}`;
      const formattedDate = dateText.replace(/(\d{2})\/(\d{2})\/(\d{2})/, '$1/$2/$3');
      const newItem = { value: formattedValue, date: formattedDate };
      const updatedItems = [newItem, ...items];
      saveItems(updatedItems);
      setValueText('');
      setDateText('');
      setIsInputVisible(false);
    }
  };

  const confirmDelete = (index) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza de que deseja excluir este item?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          onPress: () => deleteItem(index),
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  const deleteItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    saveItems(updatedItems);
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const currentDate = selectedDate || new Date();
      const formattedDate = `${('0' + currentDate.getDate()).slice(-2)}/${('0' + (currentDate.getMonth() + 1)).slice(-2)}/${currentDate
        .getFullYear()
        .toString()
        .slice(-2)}`;
      setDateText(formattedDate);
    }
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Gasolina</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.belowHeaderContainer}>
          <Text style={styles.belowHeaderText}>Gastos e consumo!</Text>
          <Text style={styles.belowHeaderText2}>Últimos abastecimentos:</Text>
        </View>

        <View style={styles.container}>
          <View style={styles.centeredContainer}>
            {items.map((item, index) => (
              <View key={index} style={styles.itemRow}>
                <Text style={styles.itemText}>{`${item.value}    ${item.date}`}</Text>
                <TouchableOpacity onPress={() => confirmDelete(index)}>
                  <Ionicons name="trash-outline" size={24} color="red" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.addButtonContainer}>
          <TouchableOpacity onPress={() => setIsInputVisible(true)} style={styles.addEditButtonWrapper}>
            <View style={styles.addEditButtonContainer}>
              <Image source={adicionarImagem} style={styles.addEditButtonImage1} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        transparent={true}
        visible={isInputVisible}
        animationType="slide"
        onRequestClose={() => setIsInputVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsInputVisible(false)}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContent}>
              <Text style={styles.textoInput1}>Valor:</Text>
              <TextInput
                style={[styles.input, { fontFamily: 'Montserrat-Medium' }]}
                value={valueText}
                onChangeText={setValueText}
                placeholder="R$"
                keyboardType="numeric"
                autoFocus
              />
              <Text style={styles.textoInput1}>Data:</Text>
              <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                <TextInput
                  style={[styles.input, { fontFamily: 'Montserrat-Medium' }]}
                  value={dateText}
                  placeholder="DD/MM/AA"
                  editable={false}
                />
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={new Date()}
                  mode="date"
                  display="default"
                  onChange={handleDateChange}
                />
              )}
              <TouchableOpacity onPress={addNewItem} style={styles.confirmButton}>
                <Text style={styles.confirmButtonText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '101%',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  itemText: {
    fontFamily: 'Montserrat-Medium',
    fontSize: 16,
  },
  header: {
    width: '100%',
    height: 110,
    backgroundColor: '#EFEDED',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    elevation: 5,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerText: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
    marginLeft: 135,
  },
  belowHeaderContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  belowHeaderText: {
    color: '#000',
    fontSize: 25,
    marginBottom: 5,
    fontFamily: 'Montserrat-Bold',
  },
  belowHeaderText2: {
    color: '#000',
    fontSize: 16,
    marginBottom: 5,
    fontFamily: 'Montserrat-Bold',
  },
  container: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  centeredContainer: {
    width: '85%',
    padding: 20,
    backgroundColor: '#EFEDED',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    justifyContent: 'flex-start',
    flexDirection: 'column',
    marginLeft: 30,
  },
  centeredContainerText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  centeredText: {
    fontFamily: 'Montserrat-Bold',
    flex: 1,
    textAlign: 'center',
  },
  addButtonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  addEditButtonWrapper: {
    marginHorizontal: 10,
    marginBottom: 30,
  },
  addEditButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addEditButtonImage1: {
    height: 150,
    width: 150,
    marginBottom: 30,
    margin: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  input: {
    width: '100%',
    padding: 10,
    marginBottom: 10,
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 5,
    fontFamily: 'Montserrat-Medium',
  },
  confirmButton: {
    marginTop: 10,
    backgroundColor: '#000000',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    elevation: 5,
  },
  textoInput1: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 5,
  },
});
