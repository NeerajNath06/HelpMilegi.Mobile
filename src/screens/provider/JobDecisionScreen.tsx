import React from 'react';
import { Alert, Button, View } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';

export default function JobDecisionScreen() {
  return (
    <ScreenShell title="Accept or Reject Job" subtitle="Provider can confirm availability and start travel workflow.">
      <View style={{ gap: 12 }}>
        <Button title="Accept Job" onPress={() => Alert.alert('Accepted', 'Provider assignment and customer notification would happen here.')} />
        <Button title="Reject Job" color="#dc2626" onPress={() => Alert.alert('Rejected', 'Requeue logic and alternate provider routing would happen here.')} />
      </View>
    </ScreenShell>
  );
}
