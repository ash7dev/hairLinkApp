// src/navigation/ClientNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon } from 'react-native-paper'; // Pour icônes tabs
import { HomeScreen } from '../screens/client/home/HomeScreen';
import { BibliothequeScreen } from '../screens/client/Bibliotheque /BibliothequeScreen';
import { FavoritesScreen } from '../screens/client/favorites/FavoritesScreen';
import { ProfilScreen } from '../screens/client/profile/ProfilScreen';
import { SettingsScreen } from '../screens/client/settings/SettingsScreen';
import { useAppTheme } from '../components/providers/ThemeProvider';

export type ClientTabParamList = {
  Home: undefined;
  Bibliotheque: undefined;
  Favorites: undefined;
  Profile: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<ClientTabParamList>();

export const ClientNavigator = () => {
  const { colors } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarStyle: { backgroundColor: colors.surface },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={{
          tabBarLabel: 'Accueil',
          tabBarIcon: ({ color, size }) => (
            <Icon source='home' color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name='Bibliotheque'
        component={BibliothequeScreen}
        options={{
          tabBarLabel: 'Bibliotheque',
          tabBarIcon: ({ color, size }) => (
            <Icon source='book' color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name='Favorites'
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Favoris',
          tabBarIcon: ({ color, size }) => (
            <Icon source='heart' color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name='Profile'
        component={ProfilScreen}
        options={{
          tabBarLabel: 'Profil',
          tabBarIcon: ({ color, size }) => (
            <Icon source='account' color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name='Settings'
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Paramètres',
          tabBarIcon: ({ color, size }) => (
            <Icon source='cog' color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
