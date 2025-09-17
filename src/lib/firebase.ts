import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'studio-3448116070-a4d88',
  appId: '1:721987559281:web:4c6aca95b16a82ba6ea0d0',
  storageBucket: 'studio-3448116070-a4d88.firebasestorage.app',
  apiKey: 'AIzaSyAfd2LiM7t40eiM7eAwScRW0yH6aL_l9O8',
  authDomain: 'studio-3448116070-a4d88.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '721987559281',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
