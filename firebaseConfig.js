// Importar o Firestore e o AsyncStorage
import { initializeApp } from 'firebase/app';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCzdocBs0y0-sZoRDFmIO4o7SCNRbnU_oU",
  authDomain: "loginvanrace.firebaseapp.com",
  projectId: "loginvanrace",
  storageBucket: "loginvanrace.appspot.com",
  messagingSenderId: "677735445322",
  appId: "1:677735445322:web:efcd43827f766c579007b3"
};

// Inicializar o Firebase
const app = initializeApp(firebaseConfig);

// Inicializar o Firestore
const firestore = getFirestore(app);

export { firestore };
