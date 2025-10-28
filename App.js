import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack'; 
import PaginaEntrada from './paginaEntrada';
import ClassificacaoM from './classificacaoM'; 
import ClassificacaoR from './classificacaoR';
import HomePage from './homeMotorista';
import Pagamento from './pagamento';
import PassageirosEscola from './passageirosEscola';
import * as Font from 'expo-font'; 
import Gasolina from './gasolina';
import Alunos from './passageirosAlunos';
import LoginMotorista from './loginMotorista';
import FazerParte from './fazerCadastroM';
import CriacaoTurma from './criacaoTurma';
import HomePageR from './homeResponsavel';
import LoginResponsavel from './loginResponsavel';
import FazerParteR from './fazerCadastroR';
import CadastroCrianca from './cadastroCrianca';
import ConversasScreen from './conversasScreen';
import ChatPais from './chatPais';
import LocalizacaoAluno from './localizacaoAluno';
import PerfilMotorista from './perfilMotorista';
import PerfilResponsavel from './perfilResponsavel';
import SelecionarContrato from './SelecionarContrato';
import EscolherPagamento from './EscolherPagamento';
import InserirDadosPagamento from './InserirDadosPagamento';
import PagamentoPix from './PagamentoPix';
import Concluido from './Concluido';
import Confirmar from './ConfirmarAluno'
import Rotas from './rotas'
import NotificationsPage from './sininhoResponsavel';
import NotificationsPageMO from './sininhoMotorista';
import ConversaMoto from './conversaMoto';
import QuadroDeAvisos from './quadroAvisos';

const Stack = createStackNavigator(); //

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Função para carregar as fontes
  const loadFonts = async () => {
    await Font.loadAsync({
      'Montserrat-Medium': require('./assets/fonts/Montserrat-Medium.ttf'),
      'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),
    });
    setFontsLoaded(true);
  };

  useEffect(() => {
    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return null; 
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="PaginaEntrada"
        screenOptions={{
          ...TransitionPresets.SlideFromRightIOS, 
          headerShown: false, 
        }}
      >
        <Stack.Screen 
          name="PaginaEntrada" 
          component={PaginaEntrada} 
        />
        <Stack.Screen 
          name="ClassificacaoM" 
          component={ClassificacaoM}  
        />
        <Stack.Screen 
          name="ClassificacaoR" 
          component={ClassificacaoR}
        />
        <Stack.Screen
          name="HomePage"
          component={HomePage}
        />
        <Stack.Screen
          name="Pagamento"
          component={Pagamento}
        />
         <Stack.Screen
          name="PassageirosEscola"
          component={PassageirosEscola}
        />
          <Stack.Screen
          name="Gasolina"
          component={Gasolina}
        />
        <Stack.Screen
          name="Alunos"
          component={Alunos}
        />
        <Stack.Screen
          name="LoginMotorista"
          component={LoginMotorista}
        />
        <Stack.Screen
          name="FazerParte"
          component={FazerParte}
        />
        <Stack.Screen
          name="CriacaoTurma"
          component={CriacaoTurma}
        />
        <Stack.Screen
          name="HomePageR"
          component={HomePageR}
        />
         <Stack.Screen
          name="LoginResponsavel"
          component={LoginResponsavel}
        />
        <Stack.Screen
          name="FazerParteR"
          component={FazerParteR}
        />
         <Stack.Screen
          name="CadastroCrianca"
          component={CadastroCrianca}
        />
        <Stack.Screen
          name="ConversasScreen"
          component={ConversasScreen}
        />
        <Stack.Screen
          name="ChatPais"
          component={ChatPais}
        />
        <Stack.Screen
          name="LocalizacaoAluno"
          component={LocalizacaoAluno}
        />
        <Stack.Screen
          name="PerfilMotorista"
          component={PerfilMotorista}
        />
         <Stack.Screen
          name="PerfilResponsavel"
          component={PerfilResponsavel}
        />
        <Stack.Screen
          name="SelecionarContrato"
          component={SelecionarContrato}
        />
        <Stack.Screen
          name="EscolherPagamento"
          component={EscolherPagamento}
        />
        <Stack.Screen
          name="InserirDadosPagamento"
          component={InserirDadosPagamento}
        />
        <Stack.Screen
          name="PagamentoPix"
          component={PagamentoPix}
        />
        <Stack.Screen
          name="Concluido"
          component={Concluido}
        />
        <Stack.Screen
          name="Confirmar"
          component={Confirmar}
        />
        <Stack.Screen
          name="Rotas"
          component={Rotas}
        />
           <Stack.Screen
          name="NotificationsPage"
          component={NotificationsPage }
        />
         <Stack.Screen
          name="NotificationsPageMO"
          component={NotificationsPageMO}
        />
          <Stack.Screen
          name="ConversaMoto"
          component={ConversaMoto}
        />
        <Stack.Screen
          name="QuadroDeAvisos"
          component={QuadroDeAvisos}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}