import React, { useState } from 'react';
import { Button, StyleSheet, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';

export default function SearchServicesScreen() {
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('Plumber near me');

  return (
    <ScreenShell title="Search Services" subtitle="Voice search placeholder can be connected with speech-to-text providers.">
      <TextInput value={query} onChangeText={setQuery} style={styles.input} placeholder="Search plumbers, electricians, cleaners..." />
      <Button title="Search Providers" onPress={() => navigation.navigate('ProviderList')} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({ input: { backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#cbd5e1' } });
