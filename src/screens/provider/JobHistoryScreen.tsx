import React from 'react';
import { Text, View } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';

export default function JobHistoryScreen() {
  return (
    <ScreenShell title="Job History" subtitle="Completed jobs, reviews, and earnings archive.">
      <View><Text>Bathroom repair ?? Completed ?? INR 900</Text></View>
      <View><Text>Office cleaning ?? Completed ?? INR 1400</Text></View>
    </ScreenShell>
  );
}
