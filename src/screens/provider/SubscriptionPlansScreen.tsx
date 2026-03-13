import React, { useEffect, useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';
import { SubscriptionPlan } from '../../types/models';

export default function SubscriptionPlansScreen() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [providerUserId, setProviderUserId] = useState('22222222-2222-2222-2222-222222222222');
  const [selectedPlanId, setSelectedPlanId] = useState('');

  useEffect(() => {
    marketplaceApi.getSubscriptionPlans().then((data) => {
      setPlans(data);
      if (data[0]) {
        setSelectedPlanId(data[0].id);
      }
    }).catch(() => setPlans([]));
  }, []);

  async function purchasePlan() {
    try {
      const result = await marketplaceApi.purchaseSubscription({ providerUserId, subscriptionPlanId: selectedPlanId });
      Alert.alert('Subscription activated', `Active until ${new Date(result.endsAtUtc).toLocaleDateString()}`);
    } catch {
      Alert.alert('Subscription failed', 'Use a valid provider user ID and an existing plan from the API.');
    }
  }

  return (
    <ScreenShell title="Subscription Plans" subtitle="Monetize providers with lead packs and boosted discovery.">
      {plans.map((plan) => (
        <View key={plan.id}>
          <Text>{plan.name} - INR {plan.price} - {plan.durationDays} days</Text>
          <Text>{plan.description}</Text>
          <Button title={`Choose ${plan.name}`} onPress={() => setSelectedPlanId(plan.id)} />
        </View>
      ))}
      <TextInput value={providerUserId} onChangeText={setProviderUserId} style={{ backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#cbd5e1' }} placeholder="Provider user ID" />
      <Button title="Purchase Selected Plan" onPress={purchasePlan} />
    </ScreenShell>
  );
}
