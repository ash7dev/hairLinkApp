// ============================================================================
// 🚨 GUIDE : RÉSOUDRE L'ERREUR "INVALID CREDENTIAL"
// ============================================================================

## ❌ Problème actuel :
```
ERROR [FirebaseError: Firebase: Error (auth/invalid-credential).]
```

## ✅ Solution : Séquence correcte d'authentification

### **Étape 1 : CRÉER UN COMPTE** (Signup)
```typescript
const { signup } = useAuth();

const handleSignup = async () => {
  try {
    await signup('votre@email.com', 'motdepasse123');
    // ✅ Compte Firebase créé automatiquement
    // ✅ Document Firestore créé avec données vides
    // ✅ Rediriger vers onboarding
  } catch (error) {
    console.error('Erreur inscription:', error.message);
  }
};
```

### **Étape 2 : COMPLÉTER L'ONBOARDING**
```typescript
// Après signup, l'utilisateur va à l'onboarding
// Les données d'onboarding sont sauvegardées localement
```

### **Étape 3 : SE CONNECTER** (Login)
```typescript
const { login, saveUserJSON } = useAuth();

const handleLogin = async () => {
  try {
    // ✅ Connexion avec le compte existant
    await login('votre@email.com', 'motdepasse123');

    // ✅ Merge automatique des données d'onboarding
    const onboardingData = await onboardingStorage.getData();
    await saveUserJSON(onboardingData);

    // ✅ Profil maintenant complet !
  } catch (error) {
    console.error('Erreur connexion:', error.message);
    // Affiche : "Email ou mot de passe incorrect..."
  }
};
```

## 🎯 Ordre obligatoire :
```
📱 Signup → Onboarding → Login → Profil complet
```

## 🚨 Erreurs courantes :
- **Se connecter sans compte** → `auth/invalid-credential`
- **Mauvais email/password** → `auth/wrong-password`
- **Email déjà utilisé** → `auth/email-already-in-use`

## ✅ Test rapide :
1. **Créez un compte** avec signup()
2. **Complétez l'onboarding**
3. **Connectez-vous** avec login()
4. **Vérifiez le profil** → données visibles !

Votre application nécessite cette séquence pour fonctionner correctement ! 🎉
