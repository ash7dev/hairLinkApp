// src/contexts/UserContext.tsx
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { UserProfile, UserContextType } from '../types/user';
import { MockBarber } from '../data/mockBarbers';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_PROFILE_KEY = '@user_profile';

const UserContext = createContext<UserContextType | undefined>(undefined);

type UserProviderProps = {
  children: ReactNode;
};

// Fonction pour créer un profil utilisateur avec les champs vides
const createEmptyUserProfile = (): UserProfile => ({
  uid: '', // Sera défini après connexion
  role: 'coiffeur', // Par défaut, peut être modifié
  email: '',
  name: '',
  telephone: '',
  logo: '', // Image par défaut ou null
  description: '',
  services: [],
  tarifs: {},
  produits: [],
  bibliotheque: [],
  location: {
    enabled: false,
    coordinates: {
      type: 'Point',
      coordinates: [0, 0]
    },
    address: ''
  },
  avisMoyenne: 0,
  notificationsEnabled: true,
  createdAt: new Date(),
  updatedAt: new Date(),
  distance: 0
});

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Charger le profil utilisateur au démarrage
  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const stored = await AsyncStorage.getItem(USER_PROFILE_KEY);
        if (stored) {
          const parsedProfile = JSON.parse(stored);
          // Convertir les dates string en objets Date
          parsedProfile.createdAt = new Date(parsedProfile.createdAt);
          parsedProfile.updatedAt = new Date(parsedProfile.updatedAt);
          setUserProfile(parsedProfile);
        } else {
          // Créer un profil vide pour la première fois
          const emptyProfile = createEmptyUserProfile();
          setUserProfile(emptyProfile);
          await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(emptyProfile));
        }
      } catch (error) {
        console.error('Erreur lors du chargement du profil utilisateur:', error);
        // En cas d'erreur, créer un profil vide
        const emptyProfile = createEmptyUserProfile();
        setUserProfile(emptyProfile);
      } finally {
        setLoading(false);
      }
    };

    loadUserProfile();
  }, []);

  // Sauvegarder le profil utilisateur dans localStorage
  const saveUserProfile = async (profile: UserProfile) => {
    try {
      const profileToSave = {
        ...profile,
        updatedAt: new Date()
      };
      await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profileToSave));
      setUserProfile(profileToSave);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du profil utilisateur:', error);
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!userProfile) return;

    setLoading(true);
    try {
      const updatedProfile = { ...userProfile, ...updates };
      await saveUserProfile(updatedProfile);
      console.log('✅ Profil utilisateur mis à jour');
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour du profil:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    setLoading(true);
    try {
      // Recharger depuis localStorage
      const stored = await AsyncStorage.getItem(USER_PROFILE_KEY);
      if (stored) {
        const parsedProfile = JSON.parse(stored);
        parsedProfile.createdAt = new Date(parsedProfile.createdAt);
        parsedProfile.updatedAt = new Date(parsedProfile.updatedAt);
        setUserProfile(parsedProfile);
      }
      console.log('✅ Profil utilisateur rafraîchi');
    } catch (error) {
      console.error('❌ Erreur lors du rafraîchissement du profil:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value: UserContextType = {
    userProfile,
    loading,
    updateProfile,
    refreshProfile,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser doit être utilisé dans un UserProvider');
  }
  return context;
};
