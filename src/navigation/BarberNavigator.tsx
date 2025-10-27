// src/navigation/BarberNavigator.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BarberProfileScreen } from '../screens/client/profile/BarberProfileScreen';
import { BarberModalStackParamList } from './types';
import { useAppTheme } from '../components/providers/ThemeProvider';

const Stack = createNativeStackNavigator<BarberModalStackParamList>();

export const BarberNavigator = ({ route }: any) => {
  const { colors } = useAppTheme();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name='BarberProfile'
        component={BarberProfileScreen}
        initialParams={route?.params}
        options={{
          title: 'Profil',
          headerBackTitle: 'Retour',
          headerTintColor: colors.onPrimary,
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTitleStyle: {
            color: colors.onPrimary,
          },
        }}
      />
    </Stack.Navigator>
  );
};
