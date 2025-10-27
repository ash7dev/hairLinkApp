// src/contexts/AuthContext.tsx
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase.config.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  onboardingStorage,
  OnboardingStorageData,
} from '../services/storage/onboardingStorage';

export interface UserJSON {
  uid: string;
  role?: 'client' | 'coiffeur';
  email?: string | null;
  gender?: string;
  hairPreferences?: string[];
  servicePreference?: 'salon' | 'domicile' | 'les-deux';
  frequency?: 'hebdomadaire' | 'mensuel' | 'occasionnel';
  location?: {
    enabled: boolean;
    coordinates?: { latitude: number; longitude: number };
    address?: string;
  };
  favorites?: string[];
  notificationsEnabled?: boolean;
  name?: string;
  logo?: any;
  description?: string;
  services?: string[];
  tarifs?: Record<string, { photo: string; prix: number }>;
  portfolio?: string[];
  avisMoyenne?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type AuthContextType = {
  user: User | null;
  userJSON: UserJSON | null;
  loading: boolean;
  initialRoute: string;
  login: (email: string, password: string) => Promise<UserCredential>;
  signup: (email: string, password: string) => Promise<UserCredential>;
  logout: () => Promise<void>;
  saveUserJSON: (onboardingData: OnboardingStorageData) => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  userJSON: null,
  loading: true,
  initialRoute: 'Splash',
  login: async () => ({ user: null } as any),
  signup: async () => ({ user: null } as any),
  logout: async () => {},
  saveUserJSON: async () => {},
});

type AuthProviderProps = {
  children: ReactNode;
  initialRoute?: string;
};

const cleanForFirestore = (obj: any): any => {
  if (obj === null || obj === undefined) {
    return null;
  }

  if (typeof obj === 'object') {
    if (Array.isArray(obj)) {
      return obj
        .map(cleanForFirestore)
        .filter((item) => item !== null && item !== undefined);
    }

    const cleaned: any = {};
    for (const [key, value] of Object.entries(obj)) {
      const cleanedValue = cleanForFirestore(value);
      if (cleanedValue !== null && cleanedValue !== undefined) {
        cleaned[key] = cleanedValue;
      }
    }
    return cleaned;
  }

  return obj;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({
  children,
  initialRoute = 'Splash',
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [userJSON, setUserJSON] = useState<UserJSON | null>(null);
  const [loading, setLoading] = useState(true);
  const [initialRouteState, setInitialRoute] = useState(initialRoute);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('🔍 [AuthContext] ========== AUTH STATE CHANGE ==========');
      console.log(
        '🔍 [AuthContext] User:',
        firebaseUser?.uid || 'DISCONNECTED'
      );
      console.log('🔍 [AuthContext] isMounted:', isMounted);

      if (!isMounted) {
        console.log('⚠️ [AuthContext] Component unmounted, skipping');
        return;
      }

      if (firebaseUser) {
        console.log('🔍 [AuthContext] Setting user...');
        setUser(firebaseUser);

        console.log('🔍 [AuthContext] Calling loadOrCreateUserJSON...');
        // ✅ FIX: Attendre que loadOrCreateUserJSON termine AVANT de setLoading(false)
        try {
          const loadedJSON = await loadOrCreateUserJSON(
            firebaseUser.uid,
            firebaseUser.email
          );

          if (isMounted) {
            console.log(
              '✅ [AuthContext] userJSON loaded successfully:',
              loadedJSON?.uid
            );
            console.log(
              '🔍 [AuthContext] userJSON complet:',
              JSON.stringify(loadedJSON, null, 2)
            );
          }
        } catch (error) {
          console.error('❌ [AuthContext] Erreur chargement userJSON:', error);

          if (isMounted) {
            // Même en cas d'erreur, on initialise un userJSON minimal
            const minimalJSON: UserJSON = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              role: 'client',
              hairPreferences: [],
              favorites: [],
              notificationsEnabled: true,
              location: { enabled: false },
            };

            console.log(
              '⚠️ [AuthContext] Setting minimal userJSON:',
              minimalJSON.uid
            );
            setUserJSON(minimalJSON);
          }
        }
      } else {
        console.log('🔍 [AuthContext] User logged out');
        setUser(null);
        setUserJSON(null);
        await AsyncStorage.removeItem('@user_json');
      }

      if (isMounted) {
        console.log('🔍 [AuthContext] Setting loading to false...');
        setLoading(false);
        console.log('🔍 [AuthContext] ======================================');
      }
    });

    return () => {
      console.log('🔍 [AuthContext] Cleanup - unmounting');
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const loadOrCreateUserJSON = async (
    uid: string,
    email?: string | null
  ): Promise<UserJSON> => {
    try {
      console.log('🔍 [AuthContext] ========== LOAD USER JSON ==========');
      console.log('🔍 [AuthContext] UID:', uid);
      console.log('🔍 [AuthContext] Email:', email);

      // 1. Essayer de charger depuis Firestore EN PREMIER (avec timeout)
      console.log(
        '🔍 [AuthContext] Étape 1: Tentative chargement Firestore...'
      );
      const userDocRef = doc(db, 'users', uid);

      let docSnap;
      try {
        // ✅ FIX: Timeout de 5 secondes sur Firestore
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Firestore timeout')), 5000);
        });

        docSnap = (await Promise.race([
          getDoc(userDocRef),
          timeoutPromise,
        ])) as any;

        console.log('🔍 [AuthContext] Firestore doc exists:', docSnap.exists());
      } catch (firestoreError: any) {
        console.error(
          '❌ [AuthContext] Erreur Firestore getDoc:',
          firestoreError.message
        );
        docSnap = null;
      }

      if (docSnap?.exists()) {
        console.log('✅ [AuthContext] Document Firestore trouvé');
        const firestoreData = docSnap.data() as UserJSON;
        console.log(
          '🔍 [AuthContext] Firestore data:',
          JSON.stringify(firestoreData, null, 2)
        );

        // Convertir les Timestamps Firestore en Date
        const json: UserJSON = {
          ...firestoreData,
          uid,
          email: email || firestoreData.email,
          createdAt: firestoreData.createdAt
            ? new Date(firestoreData.createdAt as any)
            : new Date(),
          updatedAt: firestoreData.updatedAt
            ? new Date(firestoreData.updatedAt as any)
            : new Date(),
        };

        console.log(
          '🔍 [AuthContext] JSON après conversion:',
          JSON.stringify(json, null, 2)
        );

        // Sauvegarder localement
        try {
          await AsyncStorage.setItem('@user_json', JSON.stringify(json));
          console.log('✅ [AuthContext] Sauvegarde AsyncStorage OK');
        } catch (storageError) {
          console.error(
            '⚠️ [AuthContext] Erreur AsyncStorage (non bloquant):',
            storageError
          );
        }

        // ✅ FIX CRITIQUE: setUserJSON AVANT de retourner
        console.log('🔍 [AuthContext] Appel setUserJSON avec:', json.uid);
        setUserJSON(json);
        console.log('✅ [AuthContext] setUserJSON appelé');
        console.log('🔍 [AuthContext] ==================================');
        return json;
      }

      // 2. Si pas de doc Firestore, charger depuis AsyncStorage
      console.log(
        '🔍 [AuthContext] Pas de doc Firestore, essai AsyncStorage...'
      );
      let localJSON;
      try {
        localJSON = await AsyncStorage.getItem('@user_json');
        console.log(
          '🔍 [AuthContext] AsyncStorage result:',
          localJSON ? 'FOUND' : 'NULL'
        );
      } catch (storageError) {
        console.error(
          '❌ [AuthContext] Erreur AsyncStorage getItem:',
          storageError
        );
        localJSON = null;
      }

      let json: UserJSON;

      if (localJSON) {
        console.log('✅ [AuthContext] JSON trouvé en local');
        const parsed = JSON.parse(localJSON);
        console.log('🔍 [AuthContext] Parsed local JSON:', parsed);

        // Merge avec onboarding si disponible
        let onboardingData;
        try {
          onboardingData = await onboardingStorage.getData();
          console.log('🔍 [AuthContext] Onboarding data:', onboardingData);
        } catch (onboardingError) {
          console.error(
            '⚠️ [AuthContext] Erreur chargement onboarding:',
            onboardingError
          );
          onboardingData = null;
        }

        json = {
          ...parsed,
          uid,
          email: email || parsed.email,
          role: onboardingData?.role || parsed.role || 'client',
          gender: onboardingData?.gender || parsed.gender,
          hairPreferences:
            onboardingData?.hairPreferences || parsed.hairPreferences || [],
          servicePreference:
            onboardingData?.servicePreference || parsed.servicePreference,
        };

        console.log('🔍 [AuthContext] JSON après merge:', json);
      } else {
        // 3. Créer un nouveau JSON minimal
        console.log('🔍 [AuthContext] Création nouveau JSON...');

        // Essayer de charger les données d'onboarding
        let onboardingData;
        try {
          onboardingData = await onboardingStorage.getData();
          console.log('🔍 [AuthContext] Onboarding data:', onboardingData);
        } catch (onboardingError) {
          console.error(
            '⚠️ [AuthContext] Erreur chargement onboarding:',
            onboardingError
          );
          onboardingData = null;
        }

        json = {
          uid,
          email: email || undefined,
          role: onboardingData?.role || 'client',
          gender: onboardingData?.gender,
          hairPreferences: onboardingData?.hairPreferences || [],
          servicePreference: onboardingData?.servicePreference,
          frequency: undefined,
          location: { enabled: false },
          favorites: [],
          notificationsEnabled: true,
          services: [],
          tarifs: {},
          portfolio: [],
          avisMoyenne: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        console.log('🔍 [AuthContext] Nouveau JSON créé:', json);
      }

      // 4. Sauvegarder dans Firestore (avec timeout)
      console.log('🔍 [AuthContext] Sauvegarde dans Firestore...');
      const firestoreData = cleanForFirestore(json);
      console.log('🔍 [AuthContext] Data nettoyée:', firestoreData);

      try {
        // ✅ FIX: Timeout de 5 secondes sur Firestore
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Firestore timeout')), 5000);
        });

        await Promise.race([
          setDoc(
            userDocRef,
            {
              ...firestoreData,
              createdAt: json.createdAt || new Date(),
              updatedAt: new Date(),
            },
            { merge: true }
          ),
          timeoutPromise,
        ]);

        console.log('✅ [AuthContext] Document Firestore créé/mis à jour');
      } catch (firestoreError: any) {
        console.error(
          '❌ [AuthContext] Erreur setDoc Firestore:',
          firestoreError.message
        );
        console.log('⚠️ [AuthContext] Continuer sans Firestore...');
      }

      // 5. Sauvegarder localement
      try {
        await AsyncStorage.setItem('@user_json', JSON.stringify(json));
        console.log('✅ [AuthContext] Sauvegarde AsyncStorage OK');
      } catch (storageError) {
        console.error(
          '⚠️ [AuthContext] Erreur AsyncStorage (non bloquant):',
          storageError
        );
      }

      // ✅ FIX CRITIQUE: setUserJSON AVANT de retourner
      console.log('🔍 [AuthContext] Appel setUserJSON avec:', json.uid);
      setUserJSON(json);
      console.log('✅ [AuthContext] setUserJSON appelé');
      console.log('🔍 [AuthContext] ==================================');
      return json;
    } catch (error) {
      console.error(
        '❌ [AuthContext] Erreur critique dans loadOrCreateUserJSON:',
        error
      );
      console.error('❌ [AuthContext] Stack trace:', error);

      // En cas d'erreur, créer quand même un userJSON minimal
      const fallbackJSON: UserJSON = {
        uid,
        email: email || undefined,
        role: 'client',
        hairPreferences: [],
        favorites: [],
        notificationsEnabled: true,
        location: { enabled: false },
      };

      console.log('⚠️ [AuthContext] Création userJSON fallback:', fallbackJSON);
      setUserJSON(fallbackJSON);
      console.log('⚠️ [AuthContext] userJSON fallback créé');
      return fallbackJSON;
    }
  };

  const login = async (
    email: string,
    password: string
  ): Promise<UserCredential> => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      console.log('✅ Login success:', result.user.uid);

      // ✅ Pas besoin d'appeler loadOrCreateUserJSON ici,
      // onAuthStateChanged le fera automatiquement

      return result;
    } catch (error: any) {
      console.error('❌ Login error:', error);

      if (error.code === 'auth/invalid-credential') {
        throw new Error(
          "Email ou mot de passe incorrect. Créez d'abord un compte si vous n'en avez pas."
        );
      } else if (error.code === 'auth/user-not-found') {
        throw new Error(
          "Aucun compte trouvé avec cet email. Inscrivez-vous d'abord."
        );
      } else if (error.code === 'auth/wrong-password') {
        throw new Error('Mot de passe incorrect.');
      } else if (error.code === 'auth/too-many-requests') {
        throw new Error(
          'Trop de tentatives de connexion. Réessayez plus tard.'
        );
      } else {
        throw new Error(error.message || 'Erreur de connexion inconnue');
      }
    }
  };

  const signup = async (
    email: string,
    password: string
  ): Promise<UserCredential> => {
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log('✅ Signup success:', result.user.uid);

      // ✅ Pas besoin de créer userJSON ici,
      // onAuthStateChanged le fera automatiquement

      return result;
    } catch (error: any) {
      console.error('❌ Signup error:', error);

      if (error.code === 'auth/email-already-in-use') {
        throw new Error('Cet email est déjà utilisé. Connectez-vous plutôt.');
      } else if (error.code === 'auth/weak-password') {
        throw new Error(
          'Le mot de passe est trop faible. Utilisez au moins 6 caractères.'
        );
      } else if (error.code === 'auth/invalid-email') {
        throw new Error("Format d'email invalide.");
      } else {
        throw new Error(error.message || "Erreur d'inscription inconnue");
      }
    }
  };

  const logout = async () => {
    try {
      await auth.signOut();
      console.log('✅ Logout');
    } catch (error) {
      console.error('❌ Logout error:', error);
      throw error;
    }
  };

  const saveUserJSON = async (onboardingData: OnboardingStorageData) => {
    if (!user) {
      console.error("❌ [saveUserJSON] Pas d'utilisateur connecté");
      return;
    }

    try {
      console.log('🔍 [saveUserJSON] Début sauvegarde...');

      let json: UserJSON = userJSON || {
        uid: user.uid,
        email: user.email,
        role: 'client',
        hairPreferences: [],
        favorites: [],
        notificationsEnabled: true,
        location: { enabled: false },
      };

      // Merge avec les données d'onboarding
      json = {
        ...json,
        role: onboardingData.role,
        gender: onboardingData.gender,
        hairPreferences: onboardingData.hairPreferences || [],
        servicePreference: onboardingData.servicePreference,
        updatedAt: new Date(),
      };

      console.log('🔍 [saveUserJSON] JSON à sauvegarder:', json);

      // Sauvegarder dans Firestore (avec timeout)
      const firestoreData = cleanForFirestore(json);
      const userDocRef = doc(db, 'users', user.uid);

      try {
        // ✅ FIX: Timeout de 5 secondes sur Firestore
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Firestore timeout')), 5000);
        });

        await Promise.race([
          setDoc(
            userDocRef,
            {
              ...firestoreData,
              updatedAt: new Date(),
            },
            { merge: true }
          ),
          timeoutPromise,
        ]);

        console.log('✅ [saveUserJSON] Document Firestore mis à jour');
      } catch (firestoreError: any) {
        console.error(
          '❌ [saveUserJSON] Erreur Firestore:',
          firestoreError.message
        );
        console.log('⚠️ [saveUserJSON] Continuer sans Firestore...');
      }

      // Sauvegarder localement
      await AsyncStorage.setItem('@user_json', JSON.stringify(json));

      // Mettre à jour le state
      setUserJSON(json);
      console.log('✅ [saveUserJSON] userJSON mis à jour avec succès');
    } catch (error) {
      console.error('❌ [saveUserJSON] Erreur:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    userJSON,
    loading,
    initialRoute: initialRouteState,
    login,
    signup,
    logout,
    saveUserJSON,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};
