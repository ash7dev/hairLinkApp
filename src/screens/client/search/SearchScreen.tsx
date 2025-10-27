// src/screens/client/search/SearchScreen.tsx
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { Searchbar, Text } from 'react-native-paper';
import { MockBarber, mockBarbers } from '@data/mockBarbers';
import { BarberCard } from '@components/client/BarberCard';
import { useAppTheme } from '@components/providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@navigation/types';

type SearchScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Search'
>;

export const SearchScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [barbers, setBarbers] = useState<MockBarber[]>([]);

  // Données temporaires en attendant l'intégration avec le contexte
  const userData = {
    hairPreferences: ['Coupe Homme', 'Barbe'],
  };

  useEffect(() => {
    let filtered = [...mockBarbers];

    // Filtre par préférences utilisateur
    if (userData.hairPreferences) {
      filtered = filtered.filter((barber) =>
        barber.services.some((service) =>
          userData.hairPreferences.includes(service)
        )
      );
    }

    // Filtre par recherche
    if (searchQuery) {
      filtered = filtered.filter((barber) =>
        barber.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setBarbers(filtered);
  }, [searchQuery]);

  const renderItem = ({ item }: { item: MockBarber }) => (
    <BarberCard barber={item} />
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder='Rechercher coiffeurs...'
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />
      <FlatList
        data={barbers}
        renderItem={renderItem}
        keyExtractor={(item) => item.uid}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchbar: {
    margin: 16,
  },
  list: {
    flex: 1,
  },
});
