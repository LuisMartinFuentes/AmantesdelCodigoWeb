import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react-native';

export default function Footer() {
  const openLink = (url) => {
    Linking.openURL(url);
  };

  const currentYear = new Date().getFullYear();

  return (
    <View className="w-full px-6 pb-12 items-center bg-[#0a0a0a]">
      <View className="w-full h-px bg-border mb-12" />
      
      <View className="w-full max-w-5xl flex-row flex-wrap justify-between gap-8 mb-12">
        <View className="flex-1 min-w-[250px]">
          <Text className="font-firaSemi text-xl text-text mb-2">Amantes del Código</Text>
          <Text className="font-inter text-sm text-textMuted">Desplegamos pasión, programamos soluciones.</Text>
        </View>

        <View className="flex-row gap-4 items-center">
          <TouchableOpacity onPress={() => openLink('https://github.com')} className="p-2">
            <Github size={24} color="#A0A0A0" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => openLink('https://linkedin.com')} className="p-2">
            <Linkedin size={24} color="#A0A0A0" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => openLink('https://twitter.com')} className="p-2">
            <Twitter size={24} color="#A0A0A0" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => openLink('mailto:hello@amantesdecodigo.com')} className="p-2">
            <Mail size={24} color="#A0A0A0" />
          </TouchableOpacity>
        </View>
      </View>

      <Text className="font-inter text-xs text-textMuted opacity-60">
        © {currentYear} Amantes del Código. Todos los derechos reservados.
      </Text>
    </View>
  );
}
