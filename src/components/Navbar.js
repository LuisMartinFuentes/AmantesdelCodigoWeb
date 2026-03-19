import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import { Menu, X } from 'lucide-react-native';

const NAV_ITEMS = [
  { name: 'Inicio', route: 'Home' },
  { name: 'Equipo', route: 'Team' },
  { name: 'Proyectos', route: 'Projects' },
  { name: 'Tutoriales', route: 'Content' },
];

export default function Navbar() {
  const navigation = useNavigation();
  const index = useNavigationState(state => state?.index);
  const routeNames = useNavigationState(state => state?.routeNames);
  const currentRouteName = (routeNames && typeof index === 'number') ? routeNames[index] : 'Home';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (routeName) => {
    setMobileMenuOpen(false);
    navigation.navigate(routeName);
  };

  return (
    <View 
      className={`w-full z-50 bg-background/90 border-b border-border ${Platform.OS === 'web' ? 'sticky top-0 backdrop-blur-md' : 'relative'}`}
    >
      <View className="w-full max-w-5xl mx-auto px-6 h-20 flex-row justify-between items-center">
        
        {/* Logo */}
        <TouchableOpacity onPress={() => handleNavigate('Home')} className="flex-row items-center cursor-pointer">
          <Text className="font-firaSemi text-2xl text-coral">{'<'} </Text>
          <Text className="font-firaSemi text-2xl text-text hidden sm:flex">Amantes del Código </Text>
          <Text className="font-firaSemi text-2xl text-text sm:hidden">AdC </Text>
          <Text className="font-firaSemi text-2xl text-coral">{' />'}</Text>
        </TouchableOpacity>

        {/* Desktop Nav */}
        <View className="hidden sm:flex flex-row gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRouteName === item.route;
            return (
              <TouchableOpacity 
                key={item.route}
                onPress={() => handleNavigate(item.route)}
                className="py-2"
              >
                <Text className={`font-interSemi text-base transition-colors ${isActive ? 'text-coral' : 'text-textMuted hover:text-text'}`}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        {/* Mobile Nav Toggle */}
        <TouchableOpacity 
          className="sm:hidden p-2"
          onPress={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? 
            <X size={28} color="#FF7F50" /> : 
            <Menu size={28} color="#E0E0E0" />
          }
        </TouchableOpacity>
      </View>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <View className="sm:hidden w-full bg-[#121212]/95 border-b border-border absolute top-20 left-0 px-6 py-4 shadow-2xl">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRouteName === item.route;
            return (
              <TouchableOpacity 
                key={item.route}
                onPress={() => handleNavigate(item.route)}
                className={`py-4 border-b border-white/5 ${isActive ? 'bg-white/5 rounded-lg px-4 -mx-4' : ''}`}
              >
                <Text className={`font-interSemi text-lg ${isActive ? 'text-coral' : 'text-text'}`}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>
      )}
    </View>
  );
}
