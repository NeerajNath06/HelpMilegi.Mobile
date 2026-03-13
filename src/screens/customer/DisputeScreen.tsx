import React, { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';

export default function DisputeScreen() {
  const [bookingId, setBookingId] = useState('11111111-1111-1111-1111-111111111111');
  const [raisedById, setRaisedById] = useState('22222222-2222-2222-2222-222222222222');
  const [reason, setReason] = useState('Provider arrived late and service quality was below expectation.');

  async function submitDispute() {
    try {
      await marketplaceApi.createDispute({ bookingId, raisedById, reason });
      Alert.alert('Dispute created', 'Operations can now review the dispute from the admin panel.');
    } catch {
      Alert.alert('Dispute failed', 'Use a valid booking/user context or wire this form to a live booking row.');
    }
  }

  return (
    <ScreenShell title="Raise Dispute" subtitle="Escalate service quality, payment, or provider behavior issues.">
      <TextInput value={bookingId} onChangeText={setBookingId} style={styles.input} placeholder="Booking ID" />
      <TextInput value={raisedById} onChangeText={setRaisedById} style={styles.input} placeholder="Raised by user ID" />
      <TextInput value={reason} onChangeText={setReason} style={[styles.input, styles.multiline]} placeholder="Describe the issue" multiline />
      <Button title="Submit Dispute" onPress={submitDispute} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#cbd5e1' },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
});
