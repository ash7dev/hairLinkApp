// src/screens/client/settings/SettingsScreen.tsx
import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { List, Switch, Button } from 'react-native-paper';
import { useAppTheme } from '@components/providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ClientTabParamList, RootStackParamList } from '@navigation/types';
import AsyncStorage from '@react-native-async-storage/async-storage';



type SettingsScreenTabNavigationProp = BottomTabNavigationProp<ClientTabParamList, 'Settings'>;
type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type SettingsScreenNavigationProp = SettingsScreenTabNavigationProp & {
  navigate: RootStackNavigationProp['navigate'];
};

export const SettingsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(false);

  const handleLogout = async () => {
    // Clear storage + auth logout
    await AsyncStorage.clear();
    navigation.navigate('Auth', { screen: 'Login' });
  };

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
    // Firebase messaging subscribe/unsubscribe
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <List.Section>
        <List.Subheader>Préférences</List.Subheader>
        <List.Item
          title='Notifications'
          description='Recevez des rappels de RDV'
          left={(props) => <List.Icon {...props} icon='bell' />}
          right={(props) => (
            <Switch
              {...props}
              value={notificationsEnabled}
              onValueChange={toggleNotifications}
            />
          )}
        />
        <List.Item
          title='Localisation'
          description='Utiliser position pour suggestions'
          left={(props) => <List.Icon {...props} icon='map-marker' />}
          onPress={() => console.log('Navigate to LocationSettings')} // Future screen
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Compte</List.Subheader>
        <List.Item
          title='Modifier profil'
          left={(props) => <List.Icon {...props} icon='account-edit' />}
          onPress={() => console.log('Navigate to Profile')}
        />
      </List.Section>

      <Button
        mode='outlined'
        onPress={handleLogout}
        style={styles.logoutButton}
      >
        Déconnexion
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoutButton: {
    margin: 16,
  },
});