// src/screens/client/favorites/FavoritesScreen.tsx
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList, Alert } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { MockBarber } from '../../../data/mockBarbers';
import { BarberCard } from '../../../components/client/BarberCard';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Pour save favoris local

export const FavoritesScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const [favorites, setFavorites] = useState<MockBarber[]>([]);
  const FAVORITES_KEY = '@user_favorites';

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem(FAVORITES_KEY);
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const saveFavorites = async (updated: MockBarber[]) => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      setFavorites(updated);
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const toggleFavorite = (barberId: string) => {
    const updated = favorites.filter((b) => b.uid !== barberId);
    saveFavorites(updated);
    Alert.alert('Favori supprimé');
  };

  const renderItem = ({ item }: { item: MockBarber }) => (
    <View style={styles.cardWrapper}>
      <BarberCard barber={item} />
      <IconButton
        icon='heart'
        size={24}
        onPress={() => toggleFavorite(item.uid)}
        style={styles.heartIcon}
      />
    </View>
  );

  if (favorites.length === 0) {
    return (
      <View
        style={[styles.emptyContainer, { backgroundColor: colors.background }]}
      >
        <Text style={styles.emptyText}>Aucun favori pour le moment</Text>
        <Text style={styles.emptySubtext}>
          Ajoutez des coiffeurs depuis la recherche
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favorites}
      renderItem={renderItem}
      keyExtractor={(item) => item.uid}
      contentContainerStyle={styles.listContent}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 8,
  },
  cardWrapper: {
    position: 'relative',
  },
  heartIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: 'gray',
  },
});
