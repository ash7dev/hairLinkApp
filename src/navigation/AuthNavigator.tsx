// src/navigation/AuthNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import { useAppTheme } from '../components/providers/ThemeProvider';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => {
  const { theme } = useAppTheme();
  return (
    <Stack.Navigator
      initialRouteName='Login'
      screenOptions={{
        headerShown: true,
        animation: 'fade',
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.onBackground,
      }}
    >
      <Stack.Screen
        name='Login'
        component={LoginScreen}
        options={{ title: '' }}
      />
      <Stack.Screen
        name='Register'
        component={RegisterScreen}
        options={{ title: '', headerBackTitle: 'Retour' }}
      />
    </Stack.Navigator>
  );
};

// Assurez-vous d'exporter le type si nécessaire ailleurs
export default AuthNavigator;
