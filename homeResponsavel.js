import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Pusher from 'pusher-js';

const { width, height } = Dimensions.get('window');

const HomePage = () => {
  const navigation = useNavigation();

  const [notificacoes, setNotificacoes] = useState([]);

  // Buscar notificações do servidor
  const fetchNotificacoes = async () => {
    try {
      const response = await fetch('http://10.0.2.2:5000/notifications');
      if (!response.ok) {
        throw new Error(`Erro ao buscar notificações: ${response.statusText}`);
      }
      const data = await response.json();
      setNotificacoes(data.slice(0, 3)); // Limitar a 3 notificações
    } catch (err) {
      console.error('Erro ao buscar notificações:', err.message);
    }
  };

  useEffect(() => {
    fetchNotificacoes();

    // Configuração do Pusher
    const pusher = new Pusher('dd78661dc83711748d87', {
      cluster: 'us2',
    });

    const channel = pusher.subscribe('my-channel');

    // Receber novas notificações
    channel.bind('my-event', (data) => {
      setNotificacoes((prev) => {
        const novasNotificacoes = [{ id: data.id, title: data.title, message: data.message }, ...prev];
        return novasNotificacoes.slice(0, 3); // Limitar a 3 notificações
      });
    });

    // Receber exclusões
    channel.bind('delete-event', (data) => {
      setNotificacoes((prev) => prev.filter((notificacao) => notificacao.id !== data.id));
    });

    return () => {
      pusher.unsubscribe('my-channel');
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Header Fixo */}
      <View style={styles.header}>
        <Ionicons 
          name="person-circle-outline" 
          size={32} 
          color="black" 
          onPress={() => navigation.navigate('PerfilResponsavel')} 
        />
        <Text style={styles.headerText}>Home</Text>
        <TouchableOpacity onPress={() => navigation.navigate('NotificationsPage')}>
          <Ionicons name="notifications-outline" size={32} color="black" />
        </TouchableOpacity>
      </View>

      {/* ScrollView para todo o conteúdo abaixo do header */}
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <Image
          source={require('./assets/homeBackgroundR.png')}
          style={styles.backgroundImage}
        />

        <View style={styles.buttonContainer}>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('Confirmar')}
            >
              <Image
                source={require('./assets/ButtonConfirmar.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('SelecionarContrato')}
            >
              <Image
                source={require('./assets/ButtonPagamentos.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('LocalizacaoAluno')}
            >
              <Image
                source={require('./assets/ButtonLocaliza.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('ConversasScreen')}
            >
              <Image
                source={require('./assets/ButtonConversa.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quadro de Avisos */}
        <View style={styles.widgetContainer}>
          <Text style={styles.widgetHeader}>Notificações</Text>
          {notificacoes.length === 0 ? (
            <Text style={styles.widgetMessage}>Nenhuma notificação encontrada.</Text>
          ) : (
            notificacoes.map((notificacao) => (
              <View key={notificacao.id} style={styles.widgetNotificacao}>
                <Text style={styles.widgetTitle}>{notificacao.title}</Text>
                <Text style={styles.widgetMessage}>{notificacao.message}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: '100%',
    height: 90,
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
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerText: {
    fontSize: 18,
    fontFamily: 'Montserrat-Bold',
    marginTop: 10,
  },
  scrollViewContainer: {
    paddingTop: 190, // Ajuste para não sobrepor o header
    paddingBottom: 20,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width,
    height,
    marginTop: 80,
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: height * 0.4,
    width: width * 0.8,
    marginLeft:45,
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
  widgetContainer: {
    padding: 20,
    backgroundColor: '#f0f0f0',
    width: 350,
    marginTop: 50, 
    marginLeft:30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
    borderRadius:20,
  },
  widgetHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
    fontFamily:'Montserrat-Bold',
  },
  widgetNotificacao: {
    width: '100%',
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  widgetTitle: {
    fontSize: 14,
    fontFamily:'Montserrat-Bold',
    marginBottom: 5,
  },
  widgetMessage: {
    fontSize: 14,
    color: '#555',
    fontFamily:'Montserrat-Medium',
  },
});

export default HomePage;
