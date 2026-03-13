import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { marketplaceApi } from '../../api/services';
import { Category } from '../../types/models';

export default function CategoryListingScreen() {
  const navigation = useNavigation<any>();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    marketplaceApi.getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  return (
    <ScreenShell title="Categories" subtitle="Configured from the ASP.NET versioned categories API.">
      {categories.map((category) => (
        <View key={category.id}>
          <Text>{category.name}: {category.description}</Text>
        </View>
      ))}
      <Button title="See Providers" onPress={() => navigation.navigate('ProviderList')} />
    </ScreenShell>
  );
}
