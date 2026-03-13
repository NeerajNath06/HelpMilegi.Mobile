import React from 'react';
import { Button, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';

export default function IncomingJobRequestsScreen() {
  const navigation = useNavigation<any>();
  return (
    <ScreenShell title="Incoming Job Requests" subtitle="Realtime jobs delivered through API notifications and push messages.">
      <Text>Kitchen sink leakage ?? ETA 25 mins ?? Estimated payout INR 750</Text>
      <Button title="Accept / Reject" onPress={() => navigation.navigate('JobDecision')} />
    </ScreenShell>
  );
}
