import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Tabs from './navigation/Tabs';

// This is the main entry point of the application.
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {/* The main navigation logic is handled by the Tabs component */}
        <Tabs />
        <StatusBar style="dark" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
