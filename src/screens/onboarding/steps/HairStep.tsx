// src/screens/onboarding/steps/HairStep.tsx
import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Text, Checkbox, Button } from 'react-native-paper';
import { useOnboarding } from '../context/OnboardingContext';
import { useAppTheme } from '../../../components/providers/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../../navigation/OnboardingNavigator';
import { Gender } from '../types/onboarding.types';

// Imports statiques des images pour hommes (seulement celles disponibles pour test)
import fadeImage from '../../../../assets/images/Hommes/Degrade.jpg';
import buzzcutImage from '../../../../assets/images/Hommes/buzzcut.jpg';
import taperImage from '../../../../assets/images/Hommes/taper.jpg';
import wavesImage from '../../../../assets/images/Hommes/waves.jpg';
import LocksImage from '../../../../assets/images/Hommes/locs.jpg';
import pompadourImage from '../../../../assets/images/Hommes/pompadour.jpg'; // Assure-toi que le fichier existe
// Imports statiques des images pour femmes (aucune pour l'instant, ajoute-les au fur et à mesure)
// import bobImg from '../../../../assets/images/femme/bob.jpg'; // Exemple, ajoute si disponible

interface HaircutOption {
  id: string;
  label: string;
  description: string;
  gender: 'homme' | 'femme' | 'both';
  imageKey?: string; // Optionnel pour mapper l'image (seulement pour les coupes avec image disponible)
}

const mensHaircuts: HaircutOption[] = [
  {
    id: 'buzzcut',
    label: 'Buzz Cut',
    description: 'Très court, style militaire',
    gender: 'homme',
    imageKey: 'buzzcut',
  },
  {
    id: 'Dégradé',
    label: 'Dégradé',
    description: 'Dégradé progressif sur les côtés',
    gender: 'homme',
    imageKey: 'fade',
  },
  {
    id: 'taper',
    label: 'Taper',
    description: 'Dégradé léger',
    gender: 'homme',
    imageKey: 'taper',
  },
  {
    id: 'waves',
    label: 'Waves',
    description: 'Coupe avec des ondes',
    gender: 'homme',
    imageKey: 'waves',
  },
  {
    id: 'locks',
    label: 'Locks',
    description: 'Volume sur le dessus',
    gender: 'homme',
    imageKey: 'locks',
  },
  {
    id: 'pompadour',
    label: 'Pompadour',
    description: 'Coupe avec un pompadour',
    gender: 'homme',
    imageKey: 'pompadour',
  },
];

const womensHaircuts: HaircutOption[] = [
  {
    id: 'bob',
    label: 'Bob',
    description: 'Carré droit ou ondulé',
    gender: 'femme',
  },
  {
    id: 'lob',
    label: 'Lob',
    description: 'Long bob, mi-long',
    gender: 'femme',
  },
  {
    id: 'pixie',
    label: 'Pixie',
    description: 'Court et structuré',
    gender: 'femme',
  },
  {
    id: 'layered',
    label: 'Dégradé',
    description: 'Mèches superposées',
    gender: 'femme',
  },
  {
    id: 'balayage',
    label: 'Balayage',
    description: 'Éclaircissement naturel',
    gender: 'femme',
  },
];

// Maps statiques des images (seulement celles disponibles pour test)
const hommeImages = {
  fade: fadeImage,
  buzzcut: buzzcutImage,
  taper: taperImage,
  waves: wavesImage,
  locks: LocksImage,
  pompadour: pompadourImage,
  // Ajoute les autres ici au fur et à mesure, ex: buzzcut: buzzcutImg,
};

const femmeImages = {
  // Ajoute les images pour femmes ici au fur et à mesure, ex: bob: bobImg,
};

export const HairStep: React.FC = () => {
  const { data, updateData, saveCurrentStep, isStepCompleted } =
    useOnboarding();
  const navigation =
    useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { theme } = useAppTheme();

  const gender = data.gender as Gender | undefined;
  const availableHaircuts =
    gender === 'homme'
      ? mensHaircuts
      : gender === 'femme'
      ? womensHaircuts
      : [...mensHaircuts, ...womensHaircuts]; // Pour 'autre', tous

  const [selectedHaircuts, setSelectedHaircuts] = React.useState<string[]>(
    data.hairPreferences || []
  );

  const handleToggleHaircut = async (id: string) => {
    const newSelected = selectedHaircuts.includes(id)
      ? selectedHaircuts.filter((item) => item !== id)
      : [...selectedHaircuts, id];

    setSelectedHaircuts(newSelected);
    await updateData({ hairPreferences: newSelected });
  };

  const handleNext = async () => {
    if (selectedHaircuts.length === 0) return;

    await saveCurrentStep('ServicesStep');
    navigation.navigate('ServicesStep');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const renderHaircutOption = (item: HaircutOption) => {
    const selected = selectedHaircuts.includes(item.id);
    // Sélectionne le map d'images basé sur le genre de l'option
    const imagesMap = item.gender === 'femme' ? femmeImages : hommeImages;
    const imageSource = item.imageKey
      ? imagesMap[item.imageKey as keyof typeof imagesMap]
      : undefined;
    return (
      <TouchableOpacity
        style={[styles.optionCard, selected && styles.selectedOptionCard]}
        onPress={() => handleToggleHaircut(item.id)}
        activeOpacity={0.7}
        key={item.id}
      >
        <View style={styles.optionContent}>
          <Checkbox
            status={selected ? 'checked' : 'unchecked'}
            color={theme.colors.primary}
            uncheckedColor={theme.colors.outline}
            onPress={() => handleToggleHaircut(item.id)}
          />
          {imageSource && (
            <Image
              source={imageSource}
              style={styles.optionImage}
              resizeMode='cover'
            />
          )}
          <View style={styles.optionTextContainer}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.optionDescription}>{item.description}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingTop: 24,
      paddingBottom: 16,
    },
    textContainer: {
      alignItems: 'center',
      maxWidth: 320,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 16,
      color: theme.colors.onSurface,
    },
    description: {
      fontSize: 14,
      textAlign: 'center',
      fontStyle: 'italic',
      lineHeight: 26,
      color: theme.colors.onSurfaceVariant,
    },
    content: {
      flex: 1,
      position: 'relative',
    },
    scrollView: {
      flex: 1,
    },
    optionsContainer: {
      paddingHorizontal: 24,
      paddingTop: 16,
      paddingBottom: 120,
      minHeight: 600, // Ajustez selon besoin pour forcer le scroll
    },
    optionCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.colors.outline,
      padding: 16,
      marginBottom: 8,
    },
    selectedOptionCard: {
      backgroundColor: theme.colors.primaryContainer,
      borderColor: theme.colors.primary,
    },
    optionContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    optionImage: {
      width: 60,
      height: 60,
      borderRadius: 8,
      marginLeft: 12,
      marginRight: 12,
    },
    optionTextContainer: {
      flex: 1,
      marginLeft: 12,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
    optionDescription: {
      fontSize: 14,
      marginTop: 4,
      color: theme.colors.onSurfaceVariant,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.colors.background,
      borderTopWidth: 1,
      borderTopColor: theme.colors.outline,
      padding: 16,
    },
    buttonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    backButton: {
      flex: 1,
      marginRight: 12,
    },
    nextButton: {
      flex: 1,
      marginLeft: 12,
    },
    buttonContent: {
      paddingVertical: 8,
      paddingHorizontal: 24,
    },
    selectionInfo: {
      fontSize: 14,
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
      marginBottom: 16,
    },
  });

  return (
    <View style={styles.container}>
      {/* Header - reste en haut */}
      <View style={styles.header}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Quelles coupes vous intéressent ?</Text>
          <Text style={styles.description}>
            Sélectionnez plusieurs options qui correspondent à vos préférences
          </Text>
        </View>
      </View>

      {/* Contenu principal avec ScrollView */}
      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.optionsContainer}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps='handled'
          bounces={true}
        >
          {availableHaircuts.map(renderHaircutOption)}
          {/* Espace en bas pour le footer */}
          <View style={{ height: 80 }} />
        </ScrollView>
      </View>

      {/* Footer fixe en bas */}
      <View style={styles.footer}>
        <View style={styles.buttonsContainer}>
          <Button
            mode='contained'
            onPress={handleNext}
            disabled={selectedHaircuts.length === 0}
            style={styles.nextButton}
            contentStyle={styles.buttonContent}
            buttonColor={theme.colors.primary}
            textColor={theme.colors.onPrimary}
          >
            Suivant
          </Button>
        </View>
      </View>
    </View>
  );
};
