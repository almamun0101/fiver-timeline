// context/AuthContext.js
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut as firebaseSignOut 
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { ref, set, get, serverTimestamp as rtServerTimestamp } from 'firebase/database';
import { auth, googleProvider, db, realtimeDb } from '../lib/firebase';

const AuthContext = createContext({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check if user exists in Firestore
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      };

      // If new user, create document in both databases
      if (!userSnap.exists()) {
        // Save to Firestore
        await setDoc(userRef, {
          ...userData,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
        });

        // Save to Realtime Database under 'alluser' collection
        const realtimeUserRef = ref(realtimeDb, `alluser/${user.uid}`);
        await set(realtimeUserRef, {
          ...userData,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        });
      } else {
        // Update last login for existing users in both databases
        
        // Update Firestore
        await setDoc(
          userRef,
          {
            lastLogin: serverTimestamp(),
          },
          { merge: true }
        );

        // Update Realtime Database
        const realtimeUserRef = ref(realtimeDb, `alluser/${user.uid}`);
        const realtimeUserSnap = await get(realtimeUserRef);
        
        if (realtimeUserSnap.exists()) {
          // Update existing user
          await set(realtimeUserRef, {
            ...realtimeUserSnap.val(),
            lastLogin: new Date().toISOString(),
          });
        } else {
          // Create if doesn't exist in Realtime Database
          await set(realtimeUserRef, {
            ...userData,
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
          }).then(() => {
            console.log('User created in Realtime Database');
          }).catch((error) => {
            console.error('Error creating user in Realtime Database:', error);
          });
        }
      }
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
