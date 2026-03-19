import React, { useEffect } from 'react';
import './global.css';
import { StatusBar } from 'expo-status-bar';
import { View, Platform } from 'react-native';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { FiraCode_400Regular, FiraCode_600SemiBold } from '@expo-google-fonts/fira-code';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Navbar from './src/components/Navbar';
import HomeScreen from './src/screens/HomeScreen';
import TeamScreen from './src/screens/TeamScreen';
import ProjectsScreen from './src/screens/ProjectsScreen';
import ContentScreen from './src/screens/ContentScreen';

const Stack = createNativeStackNavigator();

// Configuration for Web linking to keep clean URLs
const linking = {
  prefixes: ['http://localhost:8081', 'https://amantesdelcodigo.com'],
  config: {
    screens: {
      Home: '',
      Team: 'equipo',
      Projects: 'proyectos',
      Content: 'tutoriales'
    }
  }
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    FiraCode_400Regular,
    FiraCode_600SemiBold,
  });

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.body.style.backgroundColor = '#121212';
      document.body.style.margin = '0';
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />
      <NavigationContainer linking={linking}>
        <View className="flex-1">
          <Stack.Navigator 
            initialRouteName="Home"
            screenOptions={{ 
              header: () => <Navbar />,
              animation: 'fade',
              contentStyle: { backgroundColor: '#121212' }
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Team" component={TeamScreen} />
            <Stack.Screen name="Projects" component={ProjectsScreen} />
            <Stack.Screen name="Content" component={ContentScreen} />
          </Stack.Navigator>
        </View>
      </NavigationContainer>
    </View>
  );
}
