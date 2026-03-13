import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';
import { PaymentOrder } from '../../types/models';

export default function PaymentScreen() {
  const navigation = useNavigation<any>();
  const [order, setOrder] = useState<PaymentOrder | null>(null);
  const [externalPaymentId, setExternalPaymentId] = useState('pay_demo_001');
  const [signature, setSignature] = useState('replace-with-razorpay-signature');

  async function createOrder() {
    try {
      const result = await marketplaceApi.createPaymentOrder('11111111-1111-1111-1111-111111111111', 750);
      setOrder(result);
      Alert.alert('Order created', `Razorpay order ${result.orderId} is ready for checkout.`);
    } catch {
      Alert.alert('Payment order failed', 'Check Razorpay credentials or request payload.');
    }
  }

  async function capturePayment() {
    if (!order) {
      Alert.alert('Create an order first', 'An internal payment record is required before capture.');
      return;
    }

    try {
      await marketplaceApi.capturePayment(order.paymentId, externalPaymentId, signature);
      Alert.alert('Payment captured', 'Backend capture succeeded. Webhook updates can also reconcile status later.');
      navigation.navigate('Review');
    } catch {
      Alert.alert('Capture failed', 'Provide the real Razorpay payment id and signature returned by checkout.');
    }
  }

  return (
    <ScreenShell title="Payment" subtitle="Razorpay order creation, signature verification, capture, and webhook reconciliation.">
      <Text>Step 1: create an order in the payment module.</Text>
      <Button title="Create Razorpay Order" onPress={createOrder} />
      {order ? <Text>Order: {order.orderId} | Payment Id: {order.paymentId}</Text> : null}
      <TextInput value={externalPaymentId} onChangeText={setExternalPaymentId} style={styles.input} placeholder="Razorpay payment id" />
      <TextInput value={signature} onChangeText={setSignature} style={styles.input} placeholder="Razorpay signature" />
      <Button title="Verify and Capture Payment" onPress={capturePayment} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#cbd5e1' },
});
