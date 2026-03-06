import React, { useState, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  LayoutGrid, Briefcase, Settings, ShieldCheck, Users,
  AlertTriangle, LogOut,
} from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';

import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import UsersScreen from './src/screens/UsersScreen';
import DisputesScreen from './src/screens/DisputesScreen';
import { colors, font } from './src/styles/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ─────────────────────────────────────────────────────────────
// Bottom Tab Navigator — role-aware (mirrors web Sidebar.jsx)
// ─────────────────────────────────────────────────────────────
function MainTabs({ userRole, onLogout }) {
  // Wrap SettingsScreen to pass props via tab screen
  const SettingsWithProps = () => (
    <SettingsScreen userRole={userRole} onLogout={onLogout} />
  );
  const DashboardWithProps = () => (
    <DashboardScreen userRole={userRole} />
  );

  const tabBarStyle = {
    backgroundColor: colors.surface,
    borderTopColor: 'rgba(255,255,255,0.06)',
    borderTopWidth: 1,
    paddingBottom: 6,
    paddingTop: 6,
    height: 62,
  };

  const screenOptions = {
    tabBarStyle,
    tabBarActiveTintColor: colors.indigo,
    tabBarInactiveTintColor: colors.textMuted,
    tabBarLabelStyle: {
      fontSize: font.size.xs,
      fontWeight: font.weight.medium,
    },
    headerStyle: { backgroundColor: colors.surface },
    headerTintColor: colors.textPrimary,
    headerTitleStyle: { fontWeight: font.weight.semibold, fontSize: font.size.md },
    headerShadowVisible: false,
  };

  if (userRole === 'admin') {
    return (
      <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen
          name="Dashboard"
          component={DashboardWithProps}
          options={{
            title: 'Admin Command',
            tabBarIcon: ({ color, size }) => <ShieldCheck size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Users"
          component={UsersScreen}
          options={{
            title: 'Manage Users',
            tabBarIcon: ({ color, size }) => <Users size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Orders"
          component={OrdersScreen}
          options={{
            title: 'All Orders',
            tabBarIcon: ({ color, size }) => <Briefcase size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Disputes"
          component={DisputesScreen}
          options={{
            title: 'Disputes',
            tabBarIcon: ({ color, size }) => <AlertTriangle size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsWithProps}
          options={{
            tabBarIcon: ({ color, size }) => <Settings size={size} color={color} />,
          }}
        />
      </Tab.Navigator>
    );
  }

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen
        name="Dashboard"
        component={DashboardWithProps}
        options={{
          title: userRole === 'client' ? 'Marketplace' : 'Creator Hub',
          tabBarIcon: ({ color, size }) => <LayoutGrid size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          title: userRole === 'client' ? 'My Orders' : 'My Gigs',
          tabBarIcon: ({ color, size }) => <Briefcase size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsWithProps}
        options={{
          tabBarIcon: ({ color, size }) => <Settings size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

// ─────────────────────────────────────────────────────────────
// Root App
// ─────────────────────────────────────────────────────────────
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('creator');

  const handleLogin = useCallback((role = 'creator') => {
    setUserRole(role);
    setIsLoggedIn(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setUserRole('creator');
  }, []);

  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
          {!isLoggedIn ? (
            <Stack.Screen name="Login">
              {() => <LoginScreen onLogin={handleLogin} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="Main">
              {() => <MainTabs userRole={userRole} onLogout={handleLogout} />}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
