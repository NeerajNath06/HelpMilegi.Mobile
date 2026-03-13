import React, { useEffect } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { useAuthStore } from '../../store/authStore';
import { registerForPushNotificationsAsync } from '../../services/notifications';

export default function SplashScreen() {
  const setReady = useAuthStore((state) => state.setReady);

  useEffect(() => {
    registerForPushNotificationsAsync().finally(() => {
      setTimeout(() => setReady(), 1000);
    });
  }, [setReady]);

  return (
    <ScreenShell title="HelpMilegi" subtitle="Connecting customers and trusted local professionals.">
      <ActivityIndicator size="large" />
      <Text>Initializing auth, notifications, and marketplace modules...</Text>
    </ScreenShell>
  );
}
