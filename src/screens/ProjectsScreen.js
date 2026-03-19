import React from 'react';
import { View, ScrollView } from 'react-native';
import ProjectsSection from '../components/ProjectsSection';
import Footer from '../components/Footer';

export default function ProjectsScreen() {
  return (
    <ScrollView contentContainerClassName="flex-grow justify-start bg-background min-h-screen">
      <View className="min-h-[80vh] justify-center pt-8 pb-16">
        <ProjectsSection />
      </View>
      <View className="flex-1 justify-end mt-auto">
        <Footer />
      </View>
    </ScrollView>
  );
}
