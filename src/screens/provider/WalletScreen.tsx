import React from 'react';
import { Text } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';

export default function WalletScreen() {
  return (
    <ScreenShell title="Wallet" subtitle="Provider earnings, settlements, and payout lifecycle.">
      <Text>Available balance: INR 5,460</Text>
      <Text>Pending settlement: INR 1,250</Text>
    </ScreenShell>
  );
}
