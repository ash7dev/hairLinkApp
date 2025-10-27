// src/services/locationService.ts
import * as Location from 'expo-location';

export interface LocationData {
  coordinates: {
    latitude: number;
    longitude: number;
  };
  address: string | null;
  isLocationEnabled: boolean;
  permissionStatus: 'granted' | 'denied' | 'undetermined';
}

export const locationService = {
  // Vérifier si les services de localisation sont activés
  async checkLocationServices(): Promise<boolean> {
    return await Location.hasServicesEnabledAsync();
  },

  // Récupérer la position actuelle (assume permission déjà granted via hook)
  async getCurrentPosition(
    permissionStatus: 'granted'
  ): Promise<Location.LocationObject | null> {
    try {
      return await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High, // Précision haute pour coords exactes
        // maximumAge n'est pas supporté par expo-location
      });
    } catch (error) {
      console.error('Erreur lors de la récupération de la position :', error);
      return null;
    }
  },

  // Convertir des coordonnées en adresse (géocodage inverse)
  async reverseGeocode(
    latitude: number,
    longitude: number
  ): Promise<string | null> {
    try {
      const address = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
        // useGeocoder n'est pas une option valide dans le type
      });
      return address[0]?.formattedAddress || null;
    } catch (error) {
      console.error('Erreur lors du géocodage inverse :', error);
      return null;
    }
  },

  // Convertir une adresse en coordonnées (géocodage) - pour fallback manual
  async geocode(
    address: string
  ): Promise<{ latitude: number; longitude: number } | null> {
    try {
      const coords = await Location.geocodeAsync(address);
      if (coords.length > 0) {
        return {
          latitude: coords[0].latitude,
          longitude: coords[0].longitude,
        };
      }
      return null;
    } catch (error) {
      console.error('Erreur lors du géocodage :', error);
      return null;
    }
  },

  // Fonction complète pour récupérer la localisation et l'adresse (hook permission déjà géré en appelant)
  async getLocationData(
    permissionStatus: 'granted'
  ): Promise<LocationData | null> {
    try {
      // Vérifier les services
      const isEnabled = await this.checkLocationServices();
      if (!isEnabled) {
        return {
          coordinates: { latitude: 0, longitude: 0 },
          address: null,
          isLocationEnabled: false,
          permissionStatus: 'denied',
        };
      }

      // Récupérer la position (permission déjà granted)
      const position = await this.getCurrentPosition(permissionStatus);
      if (!position) {
        return null;
      }

      // Récupérer l'adresse réelle
      const address = await this.reverseGeocode(
        position.coords.latitude,
        position.coords.longitude
      );

      const locData: LocationData = {
        coordinates: position.coords,
        address,
        isLocationEnabled: true,
        permissionStatus: 'granted',
      };

      console.log('Location Data récupérée:', locData); // Log pour debug
      return locData;
    } catch (error) {
      console.error(
        'Erreur lors de la récupération des données de localisation :',
        error
      );
      return null;
    }
  },
};
