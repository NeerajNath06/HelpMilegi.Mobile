import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { getCurrentLocation } from '../../services/maps';

export default function LiveLocationScreen() {
  const [status, setStatus] = useState('Resolving location permission...');

  useEffect(() => {
    getCurrentLocation().then((location) => {
      setStatus(location ? `Lat ${location.coords.latitude.toFixed(4)}, Lng ${location.coords.longitude.toFixed(4)}` : 'Location permission not granted.');
    });
  }, []);

  return (
    <ScreenShell title="Live Location Sharing" subtitle="Provider location is ready to stream to customers and operations dashboards.">
      <Text>{status}</Text>
    </ScreenShell>
  );
}
