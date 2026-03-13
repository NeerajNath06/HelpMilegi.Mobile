import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';
import { Booking } from '../../types/models';

export default function BookingHistoryScreen() {
  const navigation = useNavigation<any>();
  const [history, setHistory] = useState<Booking[]>([]);

  useEffect(() => {
    marketplaceApi.getBookingHistory('11111111-1111-1111-1111-111111111111').then(setHistory).catch(() => setHistory([]));
  }, []);

  return (
    <ScreenShell title="Booking History" subtitle="Customer and provider bookings are fetched from the API history endpoint.">
      {history.map((booking) => (
        <View key={booking.id}>
          <Text>{booking.category} - {booking.status} - {booking.address}</Text>
        </View>
      ))}
      <Button title="Raise Dispute" onPress={() => navigation.navigate('Dispute')} />
    </ScreenShell>
  );
}
