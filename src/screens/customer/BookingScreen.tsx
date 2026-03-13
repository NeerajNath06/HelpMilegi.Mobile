import React from 'react';
import { Alert, Button, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';

export default function BookingScreen() {
  const navigation = useNavigation<any>();

  async function createBooking() {
    try {
      await marketplaceApi.createBooking({
        customerId: '11111111-1111-1111-1111-111111111111',
        providerId: '22222222-2222-2222-2222-222222222222',
        categoryId: '33333333-3333-3333-3333-333333333333',
        scheduledAtUtc: new Date().toISOString(),
        address: 'Sector 21, Noida',
        notes: 'Kitchen sink leakage',
        estimatedPrice: 750,
      });
      navigation.navigate('Payment');
    } catch {
      Alert.alert('Booking not created', 'Use valid seeded IDs from the backend or wire the screen to live selections.');
    }
  }

  return (
    <ScreenShell title="Booking" subtitle="Collect address, schedule, notes, and AI-assisted price estimate.">
      <Text>Booking flow posts to the ASP.NET bookings API and then transitions into payments.</Text>
      <Button title="Create Booking" onPress={createBooking} />
    </ScreenShell>
  );
}
