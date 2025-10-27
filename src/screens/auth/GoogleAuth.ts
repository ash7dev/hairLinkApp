import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import {
  getAuth,
  signInWithCredential,
  GoogleAuthProvider,
  UserCredential,
} from 'firebase/auth';
import Constants from 'expo-constants';
import { auth } from '../../../firebase.config.js'; // Ajustez le chemin selon votre structure

WebBrowser.maybeCompleteAuthSession();

export const useGoogleAuth = () => {
  // Laissez expo-auth-session générer le redirectUri automatiquement (pas de valeur fixe)
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: Constants.expoConfig?.extra?.googleWebClientId, // Utilisez le webClientId pour le proxy
    iosClientId: Constants.expoConfig?.extra?.googleIosClientId,
    androidClientId: Constants.expoConfig?.extra?.googleAndroidClientId,
    // Supprimez redirectUri fixe ; expo le gère via makeRedirectUri() en arrière-plan
  });

  // Fonction pour gérer les erreurs Firebase
  const getFirebaseErrorMessage = (error: any) => {
    if (error?.code === 'auth/email-already-in-use') {
      return 'Cette adresse email est déjà utilisée par un autre compte.';
    } else if (error?.code === 'auth/weak-password') {
      return 'Le mot de passe est trop faible.';
    } else if (error?.code === 'auth/invalid-email') {
      return 'L\'adresse email n\'est pas valide.';
    } else if (error?.code === 'auth/user-not-found') {
      return 'Aucun utilisateur trouvé avec cette adresse email.';
    } else if (error?.code === 'auth/wrong-password') {
      return 'Mot de passe incorrect.';
    } else if (error?.code === 'auth/too-many-requests') {
      return 'Trop de tentatives. Veuillez réessayer plus tard.';
    } else if (error?.code === 'auth/network-request-failed') {
      return 'Erreur de connexion réseau.';
    } else {
      return 'Une erreur inattendue s\'est produite lors de l\'authentification.';
    }
  };

  const signInWithGoogle = async () => {
    try {
      if (!request) {
        throw new Error("La requête Google Auth n'est pas prête.");
      }

      console.log('Redirect URI généré :', request?.redirectUri); // Cela affichera maintenant un URI proxy comme https://auth.expo.io/...

      // Activez le proxy OAuth pour Expo Go (useProxy: true)
      const result = await promptAsync({ useProxy: true });
      console.log('Résultat de promptAsync :', JSON.stringify(result, null, 2));

      if (result.type === 'success') {
        const { idToken } = result.params;
        if (!idToken) {
          throw new Error('Aucun idToken reçu.');
        }

        const credential = GoogleAuthProvider.credential(idToken);
        const authInstance = getAuth();
        const userCredential: UserCredential = await signInWithCredential(
          authInstance,
          credential
        );

        console.log('Utilisateur connecté :', userCredential.user);
        return {
          user: userCredential.user,
          token: idToken,
          isNewUser: userCredential.additionalUserInfo?.isNewUser || false,
        };
      } else {
        console.error(
          "Échec de l'authentification Google :",
          JSON.stringify(result, null, 2)
        );
        throw new Error("Échec de l'authentification Google");
      }
    } catch (error: any) {
      console.error(
        'Erreur lors de la connexion Google :',
        JSON.stringify(error, null, 2)
      );

      // Gestion spécifique des erreurs Firebase
      const errorMessage = getFirebaseErrorMessage(error);
      throw new Error(errorMessage);
    }
  };

  return { signInWithGoogle };
};
