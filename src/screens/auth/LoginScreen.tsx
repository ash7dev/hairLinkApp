import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, TextInput, Text, Divider, useTheme } from 'react-native-paper';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../firebase.config.js';
import { useNavigation } from '@react-navigation/native';
import { GoogleButton } from '../../components/common/GoogleButton';
import { useGoogleAuth } from './GoogleAuth';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Auth'>;

const LoginScreen = () => {
  const { signInWithGoogle } = useGoogleAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme();

  const handleRegister = () => {
    navigation.navigate('Auth', { 
      screen: 'Register',
      params: undefined 
    });
  };

  // Fonction pour gérer les erreurs Firebase
  const getFirebaseErrorMessage = (error: any) => {
    if (error?.code === 'auth/user-not-found') {
      return 'Aucun utilisateur trouvé avec cette adresse email.';
    } else if (error?.code === 'auth/wrong-password') {
      return 'Mot de passe incorrect.';
    } else if (error?.code === 'auth/invalid-email') {
      return "L'adresse email n'est pas valide.";
    } else if (error?.code === 'auth/user-disabled') {
      return 'Ce compte utilisateur a été désactivé.';
    } else if (error?.code === 'auth/too-many-requests') {
      return 'Trop de tentatives de connexion. Veuillez réessayer plus tard.';
    } else if (error?.code === 'auth/network-request-failed') {
      return 'Erreur de connexion réseau. Vérifiez votre connexion internet.';
    } else if (error?.code === 'auth/invalid-credential') {
      return 'Identifiants invalides. Vérifiez votre email et mot de passe.';
    } else {
      return "Une erreur inattendue s'est produite lors de la connexion.";
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log('Connexion réussie :', userCredential.user?.email);

      // ✅ FIX: Forcer la navigation vers l'écran principal après connexion réussie
      // Fallback au cas où le contexte d'authentification ne fonctionne pas
      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });
      }, 1000);

      // Forcer la navigation vers l'écran principal après connexion réussie
      // La navigation sera également gérée par l'effet dans AppNavigator
    } catch (error: any) {
      console.error('Erreur connexion:', error);
      const errorMessage = getFirebaseErrorMessage(error);
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      const result = await signInWithGoogle();
      if (result) {
        console.log('Connexion Google réussie :', result.user.email);

        // ✅ FIX: Forcer la navigation vers l'écran principal après connexion Google réussie
        // Fallback au cas où le contexte d'authentification ne fonctionne pas
        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
          });
        }, 1000);

        // Forcer la navigation vers l'écran principal après connexion Google réussie
        // La navigation sera également gérée par l'effet dans AppNavigator
      }
    } catch (error) {
      console.error('Erreur lors de la connexion Google :', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Erreur inconnue';
      alert(`Erreur lors de la connexion avec Google : ${errorMessage}`);
    } finally {
      setGoogleLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      justifyContent: 'center',
      backgroundColor: colors.background,
    },
    title: {
      marginBottom: 30,
      textAlign: 'center',
      color: colors.onBackground,
    },
    input: {
      marginBottom: 15,
      backgroundColor: colors.surface,
    },
    button: {
      marginTop: 10,
      marginBottom: 15,
    },
    dividerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 20,
    },
    divider: {
      flex: 1,
      backgroundColor: colors.outline,
    },
    dividerText: {
      marginHorizontal: 10,
      color: colors.onSurfaceVariant,
    },
    registerButton: {
      marginTop: 10,
    },
  });

  return (
    <View style={styles.container}>
      <Text variant='headlineMedium' style={styles.title}>
        Connexion
      </Text>

      <TextInput
        label='Email'
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType='email-address'
        autoCapitalize='none'
        mode='outlined'
        theme={{ colors: { primary: colors.primary } }}
      />

      <TextInput
        label='Mot de passe'
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        mode='outlined'
        theme={{ colors: { primary: colors.primary } }}
      />

      <Button
        mode='contained'
        onPress={handleLogin}
        loading={loading}
        disabled={loading || googleLoading}
        style={styles.button}
        theme={{ colors: { primary: colors.primary } }}
      >
        Se connecter
      </Button>

      <View style={styles.dividerContainer}>
        <Divider style={styles.divider} />
        <Text style={styles.dividerText}>ou</Text>
        <Divider style={styles.divider} />
      </View>

      <GoogleButton
        onPress={handleGoogleLogin}
        loading={googleLoading}
        label='Se connecter avec Google'
        loadingLabel='Connexion...'
      />

      <Button
        onPress={handleRegister}
        style={styles.registerButton}
        textColor={colors.primary}
      >
        Créer un compte
      </Button>
    </View>
  );
};

export default LoginScreen;
