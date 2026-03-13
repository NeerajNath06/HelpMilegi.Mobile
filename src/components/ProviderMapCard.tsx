import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Provider } from '../types/models';

export function ProviderMapCard({ providers }: { providers: Provider[] }) {
  const initialProvider = providers[0];
  if (!initialProvider) {
    return <Text>No provider locations available yet.</Text>;
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: initialProvider.latitude,
          longitude: initialProvider.longitude,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      >
        {providers.map((provider) => (
          <Marker
            key={provider.id}
            coordinate={{ latitude: provider.latitude, longitude: provider.longitude }}
            title={provider.tradeName}
            description={provider.category}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 220, borderRadius: 16, overflow: 'hidden' },
  map: { flex: 1 },
});
