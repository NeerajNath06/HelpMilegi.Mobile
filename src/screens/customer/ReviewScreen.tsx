import React, { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';

export default function ReviewScreen() {
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('Great service and fast turnaround.');

  async function submitReview() {
    try {
      await marketplaceApi.createReview({
        bookingId: '11111111-1111-1111-1111-111111111111',
        customerId: '22222222-2222-2222-2222-222222222222',
        providerId: '33333333-3333-3333-3333-333333333333',
        rating: Number(rating),
        comment,
      });
      Alert.alert('Review submitted', 'Your feedback was saved through the review module API.');
    } catch {
      Alert.alert('Review failed', 'Use real booking/customer/provider IDs or connect the screen to live selections.');
    }
  }

  return (
    <ScreenShell title="Review" subtitle="Ratings and qualitative feedback after job completion.">
      <TextInput value={rating} onChangeText={setRating} keyboardType="number-pad" style={styles.input} placeholder="Rating 1-5" />
      <TextInput value={comment} onChangeText={setComment} style={[styles.input, styles.multiline]} placeholder="Tell us about the service quality" multiline />
      <Button title="Submit Review" onPress={submitReview} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#cbd5e1' },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
});
