// src/data/mockBarbers.ts
// Aligné avec le modèle User backend (role: 'coiffeur')
import barber1 from '../../assets/images/barber/barber1.jpg';
import barber2 from '../../assets/images/barber/barber2.jpg';
import taperbarber1 from '../../assets/images/barber/taperbarber1.jpg';
import wavesbarber1 from '../../assets/images/barber/wavebarber1.jpg';
import degradebarber1 from '../../assets/images/barber/degradebarber1.jpg';
import womenhair from '../../assets/images/barber/womenhair.jpg';
import women1 from '../../assets/images/barber/womenbraids.jpg';
import cut from '../../assets/images/Hommes/cut.jpg';

//importation de produits
import huiledeRicin from '../../assets/images/product/huilericin.jpg';
import twist from '../../assets/images/product/twist.jpg';
import huilebarbe from '../../assets/images/product/huilebarbe.jpg';
import brossewave from '../../assets/images/product/brossewave.jpg';

//importation de bibliotheque
import nathomme from '../../assets/images/bibliotheques/nathomme.jpg';
import nathomme2 from '../../assets/images/bibliotheques/nathomme2.jpg';
import nathomme3 from '../../assets/images/bibliotheques/nathomme3.jpg';
import tressefemme from '../../assets/images/bibliotheques/tressefemme.jpg';
import tressefemme2 from '../../assets/images/bibliotheques/tressefemme2.jpg';
import femme3 from '../../assets/images/bibliotheques/femme3.jpg';
import femme4 from '../../assets/images/bibliotheques/femme4.jpg';
import coupefemme from '../../assets/images/bibliotheques/coupefemme.jpg';
import bride from '../../assets/images/bibliotheques/bride.jpg';
import greffage from '../../assets/images/bibliotheques/greffage.jpg';
import mouna from '../../assets/images/bibliotheques/mouna.jpeg';

export interface Coordinates {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude] format MongoDB
}

export interface Location {
  enabled: boolean;
  coordinates: Coordinates;
  address: string;
}

export interface ServiceTarif {
  photo: any; // URL de la photo du service
  prix: number; // Prix en FCFA
}

export interface Produit {
  nom: string;
  photo: any;
  prix: number;
  description?: string;
}

export interface MockBarber {
  uid: string; // ID Firebase Auth (équivalent backend)
  role: 'coiffeur'; // Toujours 'coiffeur' pour ces données
  email: string;
  name: string; // Nom du salon/coiffeur
  telephone?: string;
  logo: any; // Image locale (require) ou URL string
  description: string; // Bio courte
  services: string[]; // Services offerts (buzzcut, fade, locks, etc.)
  tarifs: Record<string, ServiceTarif>; // Map service → {photo, prix}
  produits?: Produit[]; // Produits capillaires proposés
  bibliotheque?: any[]; // Photos des meilleures coupes (portfolio)
  location: Location; // Position géographique
  avisMoyenne: number; // 1-5 étoiles
  notificationsEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Champs calculés côté client (non dans MongoDB)
  distance?: number; // Calculé en temps réel depuis position user
}

export const mockBarbers: MockBarber[] = [
  {
    uid: 'barber-uid-001',
    role: 'coiffeur',
    email: 'dakar.pro@salon.sn',
    name: 'Barber Lounge',
    telephone: '221771234567',
    logo: barber1,
    description: 'La Maison des Gentlemen.',
    services: ['waves', 'Degradé', 'taper', 'buzzcut'],
    tarifs: {
      waves: {
        photo: wavesbarber1,
        prix: 3000,
      },
      Degradé: {
        photo: degradebarber1,
        prix: 3000,
      },
      taper: {
        photo: taperbarber1,
        prix: 4000,
      },
      buzzcut: {
        photo: cut,
        prix: 2000,
      },
    },
    bibliotheque: [barber1, taperbarber1, wavesbarber1, cut],
    produits: [
      {
        nom: 'Huile de ricin pure',
        photo: huiledeRicin,
        prix: 2500,
        description: 'Huile 100% naturelle pour la pousse des cheveux.',
      },
      {
        nom: 'Twist pour Homme',
        photo: twist,
        prix: 3500,
      },
    ],
    location: {
      enabled: true,
      coordinates: {
        type: 'Point',
        coordinates: [-17.455, 14.713],
      },
      address:
        "Patte d'oie, Côte Nabil Choukaire, près de la Pharmacie S.M. Fadilou Mbacké, Dakar, Sénégal",
    },
    avisMoyenne: 4.8,
    notificationsEnabled: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-10-10'),
    distance: 1.5,
  },
  {
    uid: 'barber-uid-002',
    role: 'coiffeur',
    email: 'elite.coiffure@salon.sn',
    name: 'Au Manoir des Cheveux',
    telephone: '221771234567',
    logo: barber2,
    description: "if you can't trust your barber, trust us.",
    services: ['Degradé', 'taper', 'waves', 'coloration', 'pompadour'],
    tarifs: {
      Degradé: {
        photo: 'https://via.placeholder.com/300x200?text=Bob',
        prix: 4000,
      },
      taper: {
        photo: 'https://via.placeholder.com/300x200?text=Pixie',
        prix: 4000,
      },
      waves: {
        photo: 'https://via.placeholder.com/300x200?text=Balayage',
        prix: 5000,
      },
      coloration: {
        photo: 'https://via.placeholder.com/300x200?text=Coloration',
        prix: 12000,
      },
      pompadour: {
        photo: barber2,
        prix: 4000,
      },
    },
    produits: [
      {
        nom: 'Huile pour Barbe',
        photo: huilebarbe,
        prix: 5000,
        description: 'Huile 100% naturelle pour la pousse des cheveux.',
      },
      {
        nom: 'Brosse pour Waves 360',
        photo: brossewave,
        prix: 3500,
      },
    ],
    bibliotheque: [nathomme2],
    location: {
      enabled: true,
      coordinates: {
        type: 'Point',
        coordinates: [-17.5117, 14.7558],
      },
      address: 'Ngor-Almadies, Dakar, Sénégal',
    },
    avisMoyenne: 4.5,
    notificationsEnabled: true,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-10-12'),
    distance: 2.2,
  },
  {
    uid: 'barber-uid-003',
    role: 'coiffeur',
    email: 'urban.cuts@salon.sn',
    name: 'Mamina Institute',
    telephone: '221771234567',
    logo: womenhair,
    description: 'Sur Rendez vous uniquement.',
    services: ['Braids', 'Coupe', 'bride', 'Greffages'],
    tarifs: {
      Braids: {
        photo: women1,
        prix: 25000,
      },
      Coupe: {
        photo: coupefemme,
        prix: 45000,
      },
      bride: {
        photo: bride,
        prix: 50000,
      },
      Greffages: {
        photo: greffage,
        prix: 10000,
      },
    },
    bibliotheque: [
      womenhair,
      nathomme,
      nathomme3,
      tressefemme,
      coupefemme,
      bride,
    ],
    location: {
      enabled: true,
      coordinates: {
        type: 'Point',
        coordinates: [-17.46, 14.72],
      },
      address: 'Sacré-Cœur 3, Dakar',
    },
    avisMoyenne: 4.7,
    notificationsEnabled: true,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-10-13'),
    distance: 1.0,
  },
  {
    uid: 'barber-uid-004',
    role: 'coiffeur',
    email: 'Matou Braids ',
    name: 'Matou Braids',
    telephone: '221777654321',
    logo: femme3,
    description: 'Locks, tresses et coiffures afro.',
    services: ['locks', 'tresses', 'vanilles', 'crochet_braids'],
    tarifs: {
      locks: {
        photo: femme3,
        prix: 25000,
      },
      tresses: {
        photo: 'https://via.placeholder.com/300x200?text=Tresses',
        prix: 6000,
      },
      vanilles: {
        photo: 'https://via.placeholder.com/300x200?text=Vanilles',
        prix: 7000,
      },
      crochet_braids: {
        photo: 'https://via.placeholder.com/300x200?text=Crochet',
        prix: 9000,
      },
    },
    bibliotheque: [tressefemme2, femme3, femme4, greffage, mouna],
    location: {
      enabled: true,
      coordinates: {
        type: 'Point',
        coordinates: [-17.475, 14.715],
      },
      address: 'Ouakam, Dakar',
    },
    avisMoyenne: 4.9,
    notificationsEnabled: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-10-14'),
    distance: 1.8,
  },
  {
    uid: 'barber-uid-005',
    role: 'coiffeur',
    email: 'classic.style@salon.sn',
    name: 'Classic Style Barbershop',
    telephone: '221769876543',
    logo: barber1,
    description: 'Barbier traditionnel - Coupes classiques et barbe.',
    services: ['buzzcut', 'fade', 'barbe', 'rasage'],
    tarifs: {
      buzzcut: {
        photo: 'https://via.placeholder.com/300x200?text=Buzzcut',
        prix: 2000,
      },
      fade: {
        photo: 'https://via.placeholder.com/300x200?text=Fade',
        prix: 3000,
      },
      barbe: {
        photo: 'https://via.placeholder.com/300x200?text=Barbe',
        prix: 2500,
      },
      rasage: {
        photo: 'https://via.placeholder.com/300x200?text=Rasage',
        prix: 1500,
      },
    },
    location: {
      enabled: true,
      coordinates: {
        type: 'Point',
        coordinates: [-17.465, 14.7185],
      },
      address: 'Point E, Rue PE-27, Dakar',
    },
    avisMoyenne: 4.6,
    notificationsEnabled: true,
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2024-10-11'),
    distance: 0.8,
  },
];

// Fonction utilitaire pour extraire latitude/longitude (pour MapView React Native)
export const getLatLng = (barber: MockBarber) => ({
  latitude: barber.location.coordinates.coordinates[1],
  longitude: barber.location.coordinates.coordinates[0],
});

// Fonction pour obtenir la photo principale (première du tarif ou placeholder)
export const getMainPhoto = (barber: MockBarber): string => {
  const firstService = barber.services[0];
  return (
    barber.tarifs[firstService]?.photo ||
    'https://via.placeholder.com/150x150?text=Barber'
  );
};
