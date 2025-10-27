import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type ClientTabParamList = {
  Home: undefined;
  Bookings: undefined;
  Favorites: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type BarberModalStackParamList = {
  BarberProfile: {
    barberId: string;
  };
  BookAppointment: {
    barberId: string;
    service?: string;
  };
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<ClientTabParamList>;
  Search: undefined;
  BarberList: undefined;
  BarberProfile: {
    barberId: string;
  };
  BookAppointment: {
    barberId: string;
    service?: string;
  };
  Bookings: undefined;
  BookingDetail: {
    bookingId: string;
  };
};
