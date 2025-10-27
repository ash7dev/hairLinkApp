import React, { createContext, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface StorageContextType {
  resetStorage: () => Promise<void>;
}

const StorageContext = createContext<StorageContextType | null>(null);

export const useStorage = (): StorageContextType => {
  const context = useContext(StorageContext);
  if (!context) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
};

export const StorageProvider = ({ children }: { children: ReactNode }) => {
  const resetStorage = async (): Promise<void> => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      await AsyncStorage.multiRemove(keys);
      console.log('🔒 Stockage local réinitialisé avec succès');
    } catch (error) {
      console.error(
        '❌ Erreur lors de la réinitialisation du stockage:',
        error
      );
      throw error;
    }
  };

  return (
    <StorageContext.Provider value={{ resetStorage }}>
      {children}
    </StorageContext.Provider>
  );
};
