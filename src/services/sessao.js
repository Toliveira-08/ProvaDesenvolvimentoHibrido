import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

// O token NAO vai mais para o AsyncStorage (texto puro, visivel no Local Storage).
// No celular usa o SecureStore (criptografado); na web fica so na memoria.
let tokenEmMemoria = null;

export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  if (Platform.OS === 'web') {
    tokenEmMemoria = token;
  } else {
    await SecureStore.setItemAsync('token', token);
  }
  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') return tokenEmMemoria;
  return SecureStore.getItemAsync('token');
}
