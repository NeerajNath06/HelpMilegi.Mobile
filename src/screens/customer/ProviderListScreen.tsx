import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';
import { Provider } from '../../types/models';

export default function ProviderListScreen() {
  const navigation = useNavigation<any>();
  const [providers, setProviders] = useState<Provider[]>([]);

  useEffect(() => {
    marketplaceApi.getProviders().then(setProviders).catch(() => setProviders([]));
  }, []);

  return (
    <ScreenShell title="Providers" subtitle="Approved providers filtered by category, proximity, and availability.">
      {providers.map((provider) => (
        <View key={provider.id}>
          <Text>{provider.tradeName} ?? {provider.category} ?? {provider.rating}</Text>
        </View>
      ))}
      <Button title="Open Profile" onPress={() => navigation.navigate('ProviderProfile')} />
    </ScreenShell>
  );
}
