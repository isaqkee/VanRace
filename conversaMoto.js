import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const ConversasMoto = () => {
  const navigation = useNavigation();

  const conversas = [
    { id: '1', nome: 'Liliane Gomez', relacao: 'mãe de Lais', online: true },
    { id: '2', nome: 'Fernando Rodrigues', relacao: 'Pai de Nicoly', online: false },
    { id: '3', nome: 'Juliana Costa', relacao: 'mãe de Samuel', online: true },
  ];

  const handlePress = (item) => {
    console.log(`Abrindo conversa com ${item.nome}`);
    // Exemplo de navegação para uma tela de chat específica:
    // navigation.navigate('ChatScreen', { nome: item.nome });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => handlePress(item)} style={styles.item}>
      <View style={styles.avatar} />
      <View style={styles.textContainer}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.relacao}>{item.relacao}</Text>
      </View>
      {item.online && <View style={styles.onlineIndicator} />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Experimente substituir goBack por navigate para testar */}
        <TouchableOpacity onPress={() => navigation.navigate('NomeDaTelaAnterior')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Conversas</Text>
      </View>
      <FlatList
        data={conversas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
    marginLeft: -24,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  nome: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  relacao: {
    color: '#AAA',
    fontSize: 14,
  },
  onlineIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFD700',
  },
});

export default ConversasMoto;
