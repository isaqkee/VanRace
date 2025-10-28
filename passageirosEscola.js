import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions, Text, ScrollView, TextInput, Alert, Modal } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons'; 
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const Pagamento = () => {
  const navigation = useNavigation(); 

  const [escolas, setEscolas] = useState([]);
  const [escolaSelecionada, setEscolaSelecionada] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [modalEditarVisivel, setModalEditarVisivel] = useState(false);
  const [novaEscola, setNovaEscola] = useState('');
  const [escolaParaEditar, setEscolaParaEditar] = useState('');

  useEffect(() => {
    carregarEscolas();
  }, []);

  const carregarEscolas = async () => {
    try {
      const escolasSalvas = await AsyncStorage.getItem('escolas');
      if (escolasSalvas !== null) {
        const escolasList = JSON.parse(escolasSalvas);
        if (!escolasList.includes("Sesi CE 240")) {
          escolasList.unshift("Sesi CE 240"); 
        }
        setEscolas(escolasList);
      } else {
        setEscolas(["Sesi CE 240"]); 
      }
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar as escolas.");
    }
  };

  const salvarEscolas = async (escolasAtualizadas) => {
    try {
      await AsyncStorage.setItem('escolas', JSON.stringify(escolasAtualizadas));
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar as escolas.");
    }
  };

  const handleAdicionarEscola = () => {
    if (novaEscola.trim()) {
      const escolasAtualizadas = ["Sesi CE 240", ...escolas.filter(e => e !== "Sesi CE 240"), novaEscola.trim()];
      setEscolas(escolasAtualizadas);
      salvarEscolas(escolasAtualizadas);
      setNovaEscola('');
      setModalVisivel(false);
    } else {
      Alert.alert("Erro", "Por favor, digite o nome da escola.");
    }
  };

  const handleEditarEscola = () => {
    if (escolaParaEditar.trim()) {
      const escolasAtualizadas = escolas.map(escola =>
        escola === escolaSelecionada ? escolaParaEditar.trim() : escola
      );
      setEscolas(escolasAtualizadas);
      salvarEscolas(escolasAtualizadas);
      setEscolaSelecionada(escolaParaEditar.trim());
      setModalEditarVisivel(false);
    } else {
      Alert.alert("Erro", "O nome da escola não pode estar vazio.");
    }
  };

  const handleAbrirEditarEscola = () => {
    if (escolaSelecionada) {
      setEscolaParaEditar(escolaSelecionada);
      setModalEditarVisivel(true);
    } else {
      Alert.alert("Erro", "Nenhuma escola selecionada para editar.");
    }
  };

  const handleExcluirEscola = (escolaParaExcluir) => {
    if (escolaParaExcluir !== "Sesi CE 240") {
      Alert.alert(
        "Excluir Escola",
        `Tem certeza que deseja excluir a escola "${escolaParaExcluir}"?`,
        [
          {
            text: "Cancelar",
            style: "cancel"
          },
          {
            text: "Excluir",
            onPress: () => {
              const escolasAtualizadas = escolas.filter(escola => escola !== escolaParaExcluir);
              setEscolas(escolasAtualizadas);
              salvarEscolas(escolasAtualizadas);
              if (escolaSelecionada === escolaParaExcluir) {
                setEscolaSelecionada(null);
              }
            },
            style: "destructive"
          }
        ]
      );
    } else {
      Alert.alert("Erro", "Você não pode excluir a escola \"Sesi CE 240\".");
    }
  };

  const handlePressEscola = (escola) => {
    if (escola === "Sesi CE 240") {
      navigation.navigate('Alunos'); 
    } else {
      setEscolaSelecionada(escola);
    }
  };

  return (
    <View style={styles.container}>
    
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline"  size={24} color="black" marginTop={25} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Total de Passageiros</Text>
      </View>
      
      <Image
        source={require('./assets/passageiroBackground.png')} 
        style={styles.backgroundImage}
      />

      <ScrollView contentContainerStyle={styles.scrollContentContainer}>
        <Text style={styles.title}>Escolas</Text>
        {escolas.map((escola, index) => (
          <View key={index} style={styles.schoolItemContainer}>
            <TouchableOpacity 
              style={[
                styles.schoolItem, 
                escolaSelecionada === escola && styles.selectedSchoolItem
              ]} 
              onPress={() => handlePressEscola(escola)}
            >
              <Text style={styles.schoolText}>{escola}</Text>
            </TouchableOpacity>
            {escola !== "Sesi CE 240" && (
              <TouchableOpacity onPress={() => handleExcluirEscola(escola)}>
                <Ionicons name="remove-circle" size={24} color="red" style={styles.deleteIcon} />
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.footerButton} 
          onPress={() => setModalVisivel(true)}
        >
          <Image
            source={require('./assets/ButtonAdd.png')}
            style={styles.footerButtonImage}
          />
          
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.footerButton} 
          onPress={handleAbrirEditarEscola}
        >
          <Image
            source={require('./assets/ButtonEditar.png')}
            style={styles.footerButtonImage}
          />
          
        </TouchableOpacity>
      </View>

      {/* Modal para adicionar escola */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisivel}
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Adicionar Escola</Text>
            <TextInput
              style={styles.input}
              placeholder="Nome da escola"
              value={novaEscola}
              onChangeText={setNovaEscola}
            />
            <TouchableOpacity 
              style={styles.modalButton} 
              onPress={handleAdicionarEscola}
            >
              <Text style={styles.modalButtonText}>Adicionar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.modalButtonCancel} 
              onPress={() => setModalVisivel(false)}
            >
              <Text style={styles.modalButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal para editar escola */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalEditarVisivel}
        onRequestClose={() => setModalEditarVisivel(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar Escola</Text>
            <TextInput
              style={styles.input}
              placeholder="Novo nome da escola"
              value={escolaParaEditar}
              onChangeText={setEscolaParaEditar}
            />
            <TouchableOpacity 
              style={styles.modalButton} 
              onPress={handleEditarEscola}
            >
              <Text style={styles.modalButtonText}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.modalButtonCancel} 
              onPress={() => setModalEditarVisivel(false)}
            >
              <Text style={styles.modalButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
    marginTop: 80,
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
    marginRight: 100,
    marginTop: 25,
  },
  scrollContentContainer: {
    paddingTop: 120,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'left',
    fontFamily: 'Montserrat-Bold', 
  },
  schoolItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  schoolItem: {
    flex: 1,
    backgroundColor: '#EFEDED',
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
  selectedSchoolItem: {
    backgroundColor: '#D3D3D3',
  },
  schoolText: {
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
  },
  deleteIcon: {
    marginLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  footerButton: {
    alignItems: 'center',
  },
  footerButtonImage: {
    width: 150,
    height: 150,
  },
  footerButtonText: {
    marginTop: 5,
    fontSize: 14,
    fontFamily: 'Montserrat-Medium',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Montserrat-Bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    padding: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    fontFamily: 'Montserrat-Medium',
  },
  modalButton: {
    width: '100%',
    padding: 15,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  modalButtonCancel: {
    width: '100%',
    padding: 15,
    backgroundColor: '#f44336',
    borderRadius: 5,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Medium',
  },
});

export default Pagamento;
