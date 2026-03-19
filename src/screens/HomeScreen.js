import React from 'react';
import { View, ScrollView } from 'react-native';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerClassName="flex-grow justify-start bg-background">
      <HeroSection />
      <AboutSection />
      <View className="flex-1 justify-end mt-auto">
        <Footer />
      </View>
    </ScrollView>
  );
}
