import React, { useEffect, useState } from 'react';
import { Button, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { ProviderMapCard } from '../../components/ProviderMapCard';
import { marketplaceApi } from '../../api/services';
import { Category, Provider } from '../../types/models';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [categories, setCategories] = useState<Category[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);

  useEffect(() => {
    marketplaceApi.getCategories().then(setCategories).catch(() => setCategories([]));
    marketplaceApi.getProviders().then(setProviders).catch(() => setProviders([]));
  }, []);

  return (
    <ScreenShell title="Customer Home" subtitle="Nearby providers, search, and fast booking.">
      <Text>Categories loaded: {categories.length}</Text>
      <Button title="Search Services" onPress={() => navigation.navigate('SearchServices')} />
      <Button title="Browse Categories" onPress={() => navigation.navigate('CategoryListing')} />
      <Button title="Providers" onPress={() => navigation.navigate('ProviderList')} />
      <ProviderMapCard providers={providers} />
    </ScreenShell>
  );
}
