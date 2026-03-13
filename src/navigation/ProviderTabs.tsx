import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProviderDashboardScreen from '../screens/provider/ProviderDashboardScreen';
import IncomingJobRequestsScreen from '../screens/provider/IncomingJobRequestsScreen';
import WalletScreen from '../screens/provider/WalletScreen';
import JobHistoryScreen from '../screens/provider/JobHistoryScreen';

const Tab = createBottomTabNavigator();

export function ProviderTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="DashboardTab" component={ProviderDashboardScreen} options={{ title: 'Dashboard' }} />
      <Tab.Screen name="RequestsTab" component={IncomingJobRequestsScreen} options={{ title: 'Requests' }} />
      <Tab.Screen name="WalletTab" component={WalletScreen} options={{ title: 'Wallet' }} />
      <Tab.Screen name="HistoryTab" component={JobHistoryScreen} options={{ title: 'History' }} />
    </Tab.Navigator>
  );
}
