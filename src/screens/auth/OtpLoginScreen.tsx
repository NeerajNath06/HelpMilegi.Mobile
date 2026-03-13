import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell } from '../../components/ScreenShell';
import { authApi } from '../../api/services';
import { useAuthStore } from '../../store/authStore';
import { UserRole } from '../../types/models';

export default function OtpLoginScreen() {
  const navigation = useNavigation<any>();
  const startLogin = useAuthStore((state) => state.startLogin);
  const [phoneNumber, setPhoneNumber] = useState('8888888888');
  const [role, setRole] = useState<UserRole>('Customer');

  async function requestOtp() {
    try {
      await authApi.sendOtp(phoneNumber, role);
      startLogin(phoneNumber, role);
      navigation.navigate('OtpVerification');
    } catch (error) {
      Alert.alert('OTP failed', 'Unable to send OTP. Check backend URL or server status.');
    }
  }

  return (
    <ScreenShell title="OTP Login" subtitle="Use OTP-based onboarding for customers, providers, and admins.">
      <TextInput value={phoneNumber} onChangeText={setPhoneNumber} style={styles.input} placeholder="Phone number" keyboardType="phone-pad" />
      <View style={styles.row}>
        {(['Customer', 'Provider'] as UserRole[]).map((item) => (
          <Button key={item} title={item} onPress={() => setRole(item)} color={role === item ? '#0f62fe' : '#64748b'} />
        ))}
      </View>
      <Text>Demo phones: customer `8888888888`, provider `7777777777`, admin handled in MVC.</Text>
      <Button title="Send OTP" onPress={requestOtp} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: 'white', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#cbd5e1' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
});
