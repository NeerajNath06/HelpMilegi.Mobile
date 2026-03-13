import React from 'react';
import { Button, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';

export default function ProviderProfileScreen() {
  const navigation = useNavigation<any>();
  return (
    <ScreenShell title="Provider Profile" subtitle="Ratings, bio, expertise, and live location readiness.">
      <Text>Ravi Plumbing Works, 7 years experience, rating 4.7/5.</Text>
      <Button title="Book Now" onPress={() => navigation.navigate('Booking')} />
      <Button title="Open Chat" onPress={() => navigation.navigate('Chat')} />
    </ScreenShell>
  );
}
