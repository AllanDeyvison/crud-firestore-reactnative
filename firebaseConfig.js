import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyB2hWsJQkxFF5ltZQRaezLUgqDBfeHfdUc',
  authDomain: 'loja-2ae5b.firebaseapp.com',
  projectId: 'loja-2ae5b',
  storageBucket: 'loja-2ae5b.firebasestorage.app',
  messagingSenderId: '563024336213',
  appId: '1:563024336213:web:8ffd456ef068f7e1788bdc',
  measurementId: 'G-8DP90FT9RL'
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);