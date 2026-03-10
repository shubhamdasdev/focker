// TODO: Replace with real Firebase config before production
// Add google-services.json (Android) and GoogleService-Info.plist (iOS) to root
import { initializeApp } from '@react-native-firebase/app';

const firebaseConfig = {
  apiKey: 'PLACEHOLDER',
  authDomain: 'focker-app.firebaseapp.com',
  projectId: 'focker-app',
  storageBucket: 'focker-app.appspot.com',
  messagingSenderId: 'PLACEHOLDER',
  appId: 'PLACEHOLDER',
};

export default firebaseConfig;
