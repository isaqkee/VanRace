
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Image, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Importando AsyncStorage

const ChatPais = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const scrollViewRef = useRef(null);

  // Função para carregar mensagens do AsyncStorage
  const loadMessages = async () => {
    try {
      const storedMessages = await AsyncStorage.getItem('messages');
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  // Função para salvar mensagens no AsyncStorage
  const saveMessages = async (messagesToSave) => {
    try {
      await AsyncStorage.setItem('messages', JSON.stringify(messagesToSave));
    } catch (error) {
      console.error('Error saving messages:', error);
    }
  };

  // Função para enviar uma nova mensagem
  const sendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        text: message,
        type: 'right',
        timestamp: moment().format('DD/MM/YYYY HH:mm'),
        viewed: false,
      };
      const updatedMessages = [...messages, newMessage];
      setMessages(updatedMessages);
      saveMessages(updatedMessages); // Salva as mensagens após o envio
      setMessage('');

      // Após enviar a mensagem, o motorista responde após 2 segundos
      setTimeout(() => {
        sendAutomatedResponse();
      }, 2000);
    }
  };

  // Função que envia a resposta automática do motorista
  const sendAutomatedResponse = () => {
    const randomResponses = [
      'Ok, entendido!',
      'Estou a caminho.',
      'Certo, obrigado pela informação.',
      'Sim, sem problemas.',
      'Entendido, vou resolver isso.',
    ];

    const randomIndex = Math.floor(Math.random() * randomResponses.length);
    const response = randomResponses[randomIndex];

    // Atualiza a mensagem anterior para indicar que foi visualizada
    setMessages(prevMessages => {
      const updatedMessages = [...prevMessages];
      for (let i = updatedMessages.length - 1; i >= 0; i--) {
        if (updatedMessages[i].type === 'right') {
          updatedMessages[i].viewed = true;
          break;
        }
      }
      const newMessages = [
        ...updatedMessages,
        { text: response, type: 'left', timestamp: moment().format('DD/MM/YYYY HH:mm'), viewed: false }
      ];
      saveMessages(newMessages); // Salva as mensagens após a resposta
      return newMessages;
    });
  };

  // Função para abrir a câmera e enviar a foto no chat
  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status === 'granted') {
      let result = await ImagePicker.launchCameraAsync();
      if (!result.cancelled) {
        const newMessage = { image: result.uri, type: 'right', timestamp: moment().format('DD/MM/YYYY HH:mm'), viewed: false };
        const updatedMessages = [...messages, newMessage];
        setMessages(updatedMessages);
        saveMessages(updatedMessages); // Salva as mensagens após o envio da imagem
      }
    } else {
      alert('Permissão para acessar a câmera negada!');
    }
  };

  useEffect(() => {
    // Carrega as mensagens ao montar o componente
    loadMessages();
  }, []);

  useEffect(() => {
    // Rola o chat para o final sempre que uma nova mensagem é adicionada
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
          <Ionicons name="chevron-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Ionicons name="person-circle" size={40} color="black" style={styles.profileIcon} />
        <View>
          <Text style={styles.headerTitle}>Marcos</Text>
          <Text style={styles.subHeader}>Bate-papo com motorista</Text>
        </View>
      </View>

      {/* Chat Content */}
      <ScrollView ref={scrollViewRef} style={styles.chatContainer} contentContainerStyle={{ flexGrow: 1 }}>
        {messages.map((msg, index) => {
          // Determine if we need to show the date
          const showDate =
            index === 0 ||
            messages[index - 1].timestamp.split(' ')[0] !== msg.timestamp.split(' ')[0];

          return (
            <View key={index} style={styles.messageContainer}>
              {showDate && (
                <View style={styles.dateContainer}>
                  <Text style={styles.dateText}>{msg.timestamp.split(' ')[0]}</Text>
                </View>
              )}
              <View
                style={[
                  styles.message,
                  msg.type === 'left' ? styles.messageLeft : styles.messageRight,
                ]}
              >
                {msg.type === 'left' && <Ionicons name="person-circle" size={40} color="black" />}
               
                {/* Renderiza imagem ou texto dependendo do tipo da mensagem */}
                {msg.image ? (
                  <Image source={{ uri: msg.image }} style={styles.image} />
                ) : (
                  <View style={styles.messageContent}>
                    <Text style={styles.messageText}>{msg.text}</Text>
                    <Text style={styles.messageTimestamp}>{msg.timestamp.split(' ')[1]}</Text>
                  </View>
                )}
               
                {msg.type === 'right' && <Ionicons name="person-circle" size={40} color="gray" />}
               
                {/* Indicador de visualização */}
                {msg.type === 'right' && (
                  <Ionicons
                    name={msg.viewed ? 'checkmark-done-outline' : 'checkmark-outline'}
                    size={16}
                    color={msg.viewed ? 'blue' : 'gray'}
                    style={styles.viewedIcon}
                  />
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Input Field */}
      <View style={styles.inputContainer}>
        <TouchableOpacity onPress={openCamera}>
          <Ionicons name="camera-outline" size={28} color="gray" />
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="Digite uma mensagem..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity onPress={sendMessage}>
          <Ionicons name="send" size={28} color="#000" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backIcon: {
    marginTop: 20,
  },
  profileIcon: {
    marginTop: 25,
    marginHorizontal: 10,
  },
  headerTitle: {
    marginTop: 25,
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
  },
  subHeader: {
    fontSize: 14,
    color: 'gray',
    fontFamily: 'Montserrat-Medium',
  },
  chatContainer: {
    flex: 1,
    padding: 10,
  },
  messageContainer: {
    marginBottom: 10,
  },
  dateContainer: {
    alignItems: 'center',
    marginVertical: 5,
  },
  dateText: {
    fontSize: 12,
    color: 'gray',
  },
  message: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  messageLeft: {
    justifyContent: 'flex-start',
  },
  messageRight: {
    justifyContent: 'flex-end',
  },
  messageContent: {
    maxWidth: '80%',
  },
  messageText: {
    fontSize: 16,
    backgroundColor: '#f1f1f1',
    padding: 10,
    borderRadius: 10,
    marginBottom: 5,
    fontFamily: 'Montserrat-Medium',
  },
  messageTimestamp: {
    fontSize: 12,
    color: 'gray',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  textInput: {
    flex: 1,
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    marginHorizontal: 10,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },
  viewedIcon: {
    marginLeft: 5,
  },
});

export default ChatPais;