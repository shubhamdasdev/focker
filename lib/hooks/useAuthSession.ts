import { useState, useEffect } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export function useAuthSession() {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const lastSignIn = firebaseUser.metadata.lastSignInTime;
        if (lastSignIn) {
          const elapsed = Date.now() - new Date(lastSignIn).getTime();
          if (elapsed > THIRTY_DAYS_MS) {
            await auth().signOut();
            setUser(null);
            setInitializing(false);
            return;
          }
        }
        setUser(firebaseUser);
      } else {
        setUser(null);
      }
      setInitializing(false);
    });

    return unsubscribe;
  }, []);

  return { user, initializing };
}
