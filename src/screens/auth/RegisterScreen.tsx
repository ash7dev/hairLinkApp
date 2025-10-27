import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Button, TextInput, Text, Divider, useTheme } from 'react-native-paper';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../firebase.config.js';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useGoogleAuth } from './GoogleAuth';
import { GoogleButton } from '../../components/common/GoogleButton';

type RegisterScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Login'
>;

const RegisterScreen = () => {
  const { signInWithGoogle } = useGoogleAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigation = useNavigation<RegisterScreenNavigationProp>();
  const { colors } = useTheme();

  // Fonction pour gérer les erreurs Firebase
  const getFirebaseErrorMessage = (error: any) => {
    if (error?.code === 'auth/email-already-in-use') {
      return 'Cette adresse email est déjà utilisée par un autre compte.';
    } else if (error?.code === 'auth/weak-password') {
      return 'Le mot de passe est trop faible. Il doit contenir au moins 6 caractères.';
    } else if (error?.code === 'auth/invalid-email') {
      return 'L\'adresse email n\'est pas valide.';
    } else if (error?.code === 'auth/operation-not-allowed') {
      return 'L\'inscription par email/mot de passe n\'est pas activée.';
    } else if (error?.code === 'auth/network-request-failed') {
      return 'Erreur de connexion réseau. Vérifiez votre connexion internet.';
    } else {
      return 'Une erreur inattendue s\'est produite lors de l\'inscription.';
    }
  };

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }

    if (password.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      // La navigation après inscription réussie est gérée automatiquement par AppNavigator
    } catch (error: any) {
      console.error('Erreur inscription:', error);
      const errorMessage = getFirebaseErrorMessage(error);
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      setGoogleLoading(true);
      await signInWithGoogle();
      // La redirection se fait automatiquement via AppNavigator
    } catch (error) {
      console.error("Erreur lors de l'inscription Google :", error);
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
    loginButton: {
      marginTop: 10,
    },
  });

  return (
    <View style={styles.container}>
      <Text variant='headlineMedium' style={styles.title}>
        Créer un compte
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

      <TextInput
        label='Confirmer le mot de passe'
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={styles.input}
        mode='outlined'
        theme={{ colors: { primary: colors.primary } }}
      />

      <Button
        mode='contained'
        onPress={handleRegister}
        loading={loading}
        disabled={loading || googleLoading}
        style={styles.button}
        theme={{ colors: { primary: colors.primary } }}
      >
        S'inscrire
      </Button>

      <View style={styles.dividerContainer}>
        <Divider style={styles.divider} />
        <Text style={styles.dividerText}>ou</Text>
        <Divider style={styles.divider} />
      </View>

      <GoogleButton
        onPress={handleGoogleRegister}
        loading={googleLoading}
        label="S'inscrire avec Google"
        loadingLabel='Inscription...'
      />

      <Button
        onPress={() => navigation.navigate('Login')}
        style={styles.loginButton}
        textColor={colors.primary}
      >
        Déjà un compte ? Se connecter
      </Button>
    </View>
  );
};

export default RegisterScreen;
