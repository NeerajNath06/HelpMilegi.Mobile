import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/authStore';
import { RootStackParamList } from './types';
import SplashScreen from '../screens/auth/SplashScreen';
import OtpLoginScreen from '../screens/auth/OtpLoginScreen';
import OtpVerificationScreen from '../screens/auth/OtpVerificationScreen';
import SearchServicesScreen from '../screens/customer/SearchServicesScreen';
import CategoryListingScreen from '../screens/customer/CategoryListingScreen';
import ProviderListScreen from '../screens/customer/ProviderListScreen';
import ProviderProfileScreen from '../screens/customer/ProviderProfileScreen';
import ChatScreen from '../screens/customer/ChatScreen';
import VideoCallScreen from '../screens/customer/VideoCallScreen';
import BookingScreen from '../screens/customer/BookingScreen';
import BookingHistoryScreen from '../screens/customer/BookingHistoryScreen';
import PaymentScreen from '../screens/customer/PaymentScreen';
import ReviewScreen from '../screens/customer/ReviewScreen';
import DisputeScreen from '../screens/customer/DisputeScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import IncomingJobRequestsScreen from '../screens/provider/IncomingJobRequestsScreen';
import JobDecisionScreen from '../screens/provider/JobDecisionScreen';
import LiveLocationScreen from '../screens/provider/LiveLocationScreen';
import WalletScreen from '../screens/provider/WalletScreen';
import SubscriptionPlansScreen from '../screens/provider/SubscriptionPlansScreen';
import JobHistoryScreen from '../screens/provider/JobHistoryScreen';
import { CustomerTabs } from './CustomerTabs';
import { ProviderTabs } from './ProviderTabs';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { isReady, token, role } = useAuthStore();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isReady ? (
          <Stack.Screen name="Splash" component={SplashScreen} />
        ) : !token ? (
          <>
            <Stack.Screen name="OtpLogin" component={OtpLoginScreen} />
            <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
          </>
        ) : role === 'Provider' ? (
          <>
            <Stack.Screen name="ProviderTabs" component={ProviderTabs} />
            <Stack.Screen name="IncomingJobRequests" component={IncomingJobRequestsScreen} />
            <Stack.Screen name="JobDecision" component={JobDecisionScreen} />
            <Stack.Screen name="LiveLocation" component={LiveLocationScreen} />
            <Stack.Screen name="Wallet" component={WalletScreen} />
            <Stack.Screen name="SubscriptionPlans" component={SubscriptionPlansScreen} />
            <Stack.Screen name="JobHistory" component={JobHistoryScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
            <Stack.Screen name="SearchServices" component={SearchServicesScreen} />
            <Stack.Screen name="CategoryListing" component={CategoryListingScreen} />
            <Stack.Screen name="ProviderList" component={ProviderListScreen} />
            <Stack.Screen name="ProviderProfile" component={ProviderProfileScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="VideoCall" component={VideoCallScreen} />
            <Stack.Screen name="Booking" component={BookingScreen} />
            <Stack.Screen name="BookingHistory" component={BookingHistoryScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
            <Stack.Screen name="Dispute" component={DisputeScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
