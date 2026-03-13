import React from 'react';
import { Button, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';

export default function ProviderDashboardScreen() {
  const navigation = useNavigation<any>();
  return (
    <ScreenShell title="Provider Dashboard" subtitle="Daily jobs, earnings, approval status, and active lead funnel.">
      <Text>Track live job inflow, acceptance rates, and subscription conversion here.</Text>
      <Button title="Incoming Requests" onPress={() => navigation.navigate('IncomingJobRequests')} />
      <Button title="Live Location Sharing" onPress={() => navigation.navigate('LiveLocation')} />
      <Button title="Subscription Plans" onPress={() => navigation.navigate('SubscriptionPlans')} />
    </ScreenShell>
  );
}
