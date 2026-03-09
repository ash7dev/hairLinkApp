# HairLink App

[![GitHub repo](https://img.shields.io/badge/GitHub-ash7dev/hairLinkApp-blue.svg)](https://github.com/ash7dev/hairLinkApp)
[![React Native](https://img.shields.io/badge/React%20Native-0.81.4-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-~54.0.10-black.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue.svg)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12.4.0-orange.svg)](https://firebase.google.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/ash7dev/hairLinkApp/pulls)

> Application mobile de mise en relation entre clients et coiffeurs à domicile avec géolocalisation et système de réservation en temps réel.

## 📋 Table des Matières

- [Fonctionnalités](#-fonctionnalités)
- [Technologies Utilisées](#-technologies-utilisées)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Structure du Projet](#-structure-du-projet)
- [Scripts Disponibles](#-scripts-disponibles)
- [Variables d'Environnement](#-variables-denvironnement)
- [Déploiement](#-déploiement)
- [Contribuer](#-contribuer)
- [Licence](#-licence)

## ✨ Fonctionnalités

### 🏠 Pour les Clients

- **Recherche de coiffeurs** à proximité avec géolocalisation
- **Réservation en ligne** avec système de calendrier
- **Gestion des favoris** pour retrouver facilement ses coiffeurs préférés
- **Historique des rendez-vous** et bibliothèque personnelle
- **Profils personnalisés** avec photos et avis

### 💼 Pour les Coiffeurs

- **Gestion du profil professionnel** avec portfolio photos
- **Planning interactif** pour gérer les disponibilités
- **Notifications push** pour nouveaux rendez-vous
- **Tableau de bord** avec statistiques et revenus
- **Chat intégré** avec les clients

### 🔧 Fonctionnalités Techniques

- **Authentification** Google Sign-In et email/motif de passe
- **Mode sombre/clair** avec thème adaptatif
- **Onboarding** personnalisé au premier lancement
- **Cartes interactives** avec React Native Maps
- **Notifications push** en temps réel
- **Stockage offline** avec AsyncStorage

## 🛠 Technologies Utilisées

### Frontend

- **React Native 0.81.4** - Framework mobile
- **Expo ~54.0.10** - Plateforme de développement
- **TypeScript 5.9.3** - Typage statique
- **React Navigation 7** - Navigation entre écrans

### UI/UX

- **React Native Paper 5.14.5** - Composants Material Design
- **Expo Linear Gradient** - Dégradés
- **React Native Reanimated 4.1.3** - Animations fluides
- **Expo Vector Icons** - Iconographie

### Backend & Services

- **Firebase 12.4.0** - Base de données et authentification
- **Axios** - Requêtes HTTP
- **Date-fns & Day.js** - Manipulation des dates

### Géolocalisation

- **Expo Location** - Services de localisation
- **React Native Maps 1.20.1** - Cartes interactives
- **React Native Geolocation Service** - Géolocalisation native

### Permissions & Notifications

- **Expo Notifications** - Notifications push
- **React Native Permissions** - Gestion des permissions
- **Expo Image Picker** - Sélection d'images

## 🚀 Installation

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- Expo CLI
- Compte Expo Developer
- Application Expo Go (sur mobile)

### Étapes d'installation

1. **Cloner le projet**

   ```bash
   git clone <url-du-repo>
   cd hairlinkapp
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Configuration des variables d'environnement**

   ```bash
   cp .env.example .env
   # Modifier le fichier .env avec vos clés API
   ```

4. **Démarrer le serveur de développement**

   ```bash
   npm start
   ```

5. **Lancer sur un appareil**
   - Scanner le QR code avec l'application Expo Go
   - Ou utiliser `npm run ios` / `npm run android`

## ⚙️ Configuration

### Firebase Setup

1. Créer un projet Firebase sur [Firebase Console](https://console.firebase.google.com/)
2. Activer Authentication avec Google Sign-In
3. Configurer Firestore Database
4. Activer Storage pour les images
5. Télécharger le fichier `google-services.json` (Android) et `GoogleService-Info.plist` (iOS)

### Google OAuth

1. Configurer OAuth 2.0 dans [Google Cloud Console](https://console.cloud.google.com/)
2. Ajouter les URLs de redirection appropriées
3. Obtenir les Client IDs pour Web, iOS et Android

### Variables d'environnement (.env)

```env
# Firebase Configuration
EXPO_PUBLIC_FIREBASE_API_KEY=votre_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=votre_projet_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=votre_app_id
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=votre_measurement_id

# Google OAuth
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=votre_web_client_id
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=votre_ios_client_id
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=votre_android_client_id
```

## 📁 Structure du Projet

```
hairlinkapp/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── client/         # Composants spécifiques clients
│   │   ├── common/         # Composants communs
│   │   └── providers/      # Context providers (Theme, Auth, etc.)
│   ├── contexts/           # Contextes React (Auth, Storage, etc.)
│   ├── navigation/         # Configuration de la navigation
│   ├── screens/            # Écrans de l'application
│   │   ├── auth/          # Authentification
│   │   ├── client/        # Interface client
│   │   ├── barber/        # Interface coiffeur
│   │   ├── admin/         # Interface administrateur
│   │   └── onboarding/    # Onboarding utilisateur
│   ├── services/          # Services API et utilitaires
│   ├── styles/            # Thèmes et styles
│   ├── types/             # Définitions TypeScript
│   └── utils/             # Fonctions utilitaires
├── assets/                # Images et ressources statiques
├── ios/                   # Configuration iOS native
├── android/               # Configuration Android native
├── App.tsx               # Point d'entrée de l'application
├── app.json              # Configuration Expo
├── package.json          # Dépendances et scripts
└── README.md             # Documentation
```

## 📜 Scripts Disponibles

```bash
# Démarrer le serveur de développement
npm start

# Build et lancement sur iOS
npm run ios

# Build et lancement sur Android
npm run android

# Lancer sur le web
npm run web

# Build de production
npx expo build:android
npx expo build:ios
```

## 🌍 Variables d'Environnement

Le projet utilise un fichier `.env` pour la configuration :

| Variable                         | Description            | Obligatoire |
| -------------------------------- | ---------------------- | ----------- |
| `EXPO_PUBLIC_FIREBASE_*`         | Configuration Firebase | ✅          |
| `EXPO_PUBLIC_GOOGLE_*_CLIENT_ID` | Clés OAuth Google      | ✅          |

## 🚀 Déploiement

### Avec EAS Build (Recommandé)

1. **Installation EAS CLI**

   ```bash
   npm install -g eas-cli
   ```

2. **Configuration EAS**

   ```bash
   eas build:configure
   ```

3. **Build de production**

   ```bash
   eas build --platform android
   eas build --platform ios
   ```

4. **Soumission aux stores**
   ```bash
   eas submit --platform android
   eas submit --platform ios
   ```

### Avec Expo Application Services

1. **Build**

   ```bash
   expo build:android
   expo build:ios
   ```

2. **Publication**
   ```bash
   expo publish
   ```

## 🔧 Développement

### Architecture des Écrans

- **Auth Flow** : Connexion, inscription, réinitialisation mot de passe
- **Onboarding** : Introduction à l'application (4 étapes)
- **Client Flow** : Accueil, recherche, réservation, profil
- **Barber Flow** : Dashboard, planning, clients, revenus
- **Admin Panel** : Gestion utilisateurs, statistiques

### Gestion d'État

- **Context API** pour l'authentification et les préférences
- **AsyncStorage** pour la persistance locale
- **Firebase Firestore** pour les données distantes
- **React Query** pour la gestion des requêtes (optionnel)

### Thème et Design

- **Mode sombre/clair** avec persistance
- **Material Design** via React Native Paper
- **Animations fluides** avec Reanimated
- **Responsive design** pour différentes tailles d'écran

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

📧 **Issues et suggestions** : [GitHub Issues](https://github.com/ash7dev/hairLinkApp/issues)

### Guidelines

- Respecter les conventions de code TypeScript
- Ajouter des tests unitaires pour les nouvelles fonctionnalités
- Documenter les fonctions complexes
- Utiliser les hooks personnalisés pour la logique réutilisable

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou support :

- Email : support@hairlink.com
- Documentation : [docs.hairlink.com](https://docs.hairlink.com)
- Issues : [GitHub Issues](https://github.com/ash7dev/hairlinkapp/issues)

---

**Développé avec ❤️ par l'équipe HairLink**
