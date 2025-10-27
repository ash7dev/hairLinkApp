// src/screens/client/BookAppointmentScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card, Chip, Divider } from 'react-native-paper';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { mockBarbers, MockBarber } from '../../data/mockBarbers';
import { useAppTheme } from '../../components/providers/ThemeProvider';
import { SPACING, TYPOGRAPHY, RADIUS } from '../../styles/theme';

type BookAppointmentRouteProp = RouteProp<RootStackParamList, 'BookAppointment'>;
type BookAppointmentNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BookAppointment'
>;

export const BookAppointmentScreen: React.FC = () => {
  const route = useRoute<BookAppointmentRouteProp>();
  const navigation = useNavigation<BookAppointmentNavigationProp>();
  const { colors } = useAppTheme();

  const { barberId, service } = route.params;

  const barber = mockBarbers.find((b) => b.uid === barberId);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string>(service || '');

  if (!barber) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.onSurface, textAlign: 'center' }}>
          Coiffeur introuvable
        </Text>
      </View>
    );
  }

  const handleBooking = () => {
    if (selectedDate && selectedTime && selectedService) {
      // Ici, vous pouvez intégrer la logique de réservation
      console.log('Réservation:', {
        barberId,
        service: selectedService,
        date: selectedDate,
        time: selectedTime,
      });

      // Pour l'instant, on affiche juste un message de succès
      alert('Rendez-vous réservé avec succès !');
      navigation.goBack();
    } else {
      alert('Veuillez sélectionner une date, une heure et un service.');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Informations du coiffeur */}
        <Card style={[styles.card, { backgroundColor: colors.surface }]}>
          <Card.Title title={barber.name} subtitle={barber.location.address} />
          <Card.Content>
            <Text style={[TYPOGRAPHY.body, { color: colors.onSurfaceVariant }]}>
              Réservez votre rendez-vous chez {barber.name}
            </Text>
          </Card.Content>
        </Card>

        {/* Sélection du service */}
        <Card style={[styles.card, { backgroundColor: colors.surface }]}>
          <Card.Title title="Service" />
          <Card.Content>
            <View style={styles.servicesGrid}>
              {Object.entries(barber.tarifs).map(([serviceName, tarif]) => (
                <Chip
                  key={serviceName}
                  selected={selectedService === serviceName}
                  onPress={() => setSelectedService(serviceName)}
                  style={[
                    styles.serviceChip,
                    { backgroundColor: selectedService === serviceName ? colors.primary : colors.surfaceVariant }
                  ]}
                >
                  <Text style={{ color: selectedService === serviceName ? colors.onPrimary : colors.onSurfaceVariant }}>
                    {serviceName.replace(/_/g, ' ')} - {tarif.prix} FCFA
                  </Text>
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Sélection de la date */}
        <Card style={[styles.card, { backgroundColor: colors.surface }]}>
          <Card.Title title="Date" />
          <Card.Content>
            <View style={styles.dateGrid}>
              {['Aujourd\'hui', 'Demain', 'Après-demain'].map((date) => (
                <Chip
                  key={date}
                  selected={selectedDate === date}
                  onPress={() => setSelectedDate(date)}
                  style={[
                    styles.dateChip,
                    { backgroundColor: selectedDate === date ? colors.primary : colors.surfaceVariant }
                  ]}
                >
                  <Text style={{ color: selectedDate === date ? colors.onPrimary : colors.onSurfaceVariant }}>
                    {date}
                  </Text>
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Sélection de l'heure */}
        <Card style={[styles.card, { backgroundColor: colors.surface }]}>
          <Card.Title title="Heure" />
          <Card.Content>
            <View style={styles.timeGrid}>
              {['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'].map((time) => (
                <Chip
                  key={time}
                  selected={selectedTime === time}
                  onPress={() => setSelectedTime(time)}
                  style={[
                    styles.timeChip,
                    { backgroundColor: selectedTime === time ? colors.primary : colors.surfaceVariant }
                  ]}
                >
                  <Text style={{ color: selectedTime === time ? colors.onPrimary : colors.onSurfaceVariant }}>
                    {time}
                  </Text>
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Bouton de réservation fixe */}
      <View style={[styles.floatingButton, { backgroundColor: colors.surface, borderTopColor: colors.outline }]}>
        <Button
          mode="contained"
          onPress={handleBooking}
          style={[styles.bookButton, { backgroundColor: colors.primary }]}
          disabled={!selectedDate || !selectedTime || !selectedService}
        >
          Confirmer la réservation
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 120, // Espace pour le bouton fixe
  },
  card: {
    marginBottom: SPACING.md,
    borderRadius: RADIUS.lg,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  serviceChip: {
    margin: 2,
  },
  dateGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  dateChip: {
    flex: 1,
    marginHorizontal: SPACING.xs,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  timeChip: {
    margin: 2,
  },
  bottomSpacer: {
    height: SPACING.xl,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    borderTopWidth: 1,
  },
  bookButton: {
    borderRadius: RADIUS.lg,
  },
});
