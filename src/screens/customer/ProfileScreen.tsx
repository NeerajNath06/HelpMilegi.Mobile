import React from 'react';
import { Button, Text } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { useAuthStore } from '../../store/authStore';

export default function ProfileScreen() {
  const logout = useAuthStore((state) => state.logout);
  return (
    <ScreenShell title="Profile" subtitle="Customer preferences, saved addresses, notification settings, and logout.">
      <Text>Use this screen for profile editing, push preference toggles, and help center links.</Text>
      <Button title="Logout" onPress={logout} />
    </ScreenShell>
  );
}
