import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Modal, Platform } from 'react-native';
import { Github, Linkedin, FileText, X } from 'lucide-react-native';
import GlassCard from './GlassCard';

const founders = [
  {
    id: 1,
    name: 'Jose Eduardo Garcia',
    role: 'CEO & FullStack / IA',
    image: 'https://ui-avatars.com/api/?name=Jose+Eduardo+Garcia&background=FF7F50&color=fff&size=128',
    cv: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 2,
    name: 'Luis Angel Aldazaba',
    role: 'CEO & FullStack',
    image: 'https://ui-avatars.com/api/?name=Luis+Angel+Aldazaba&background=FFBF00&color=fff&size=128',
    cv: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  {
    id: 3,
    name: 'Luis Martin Fuentes',
    role: 'CEO & DevOps / SysAdmin',
    image: 'https://ui-avatars.com/api/?name=Luis+Martin+Fuentes&background=00CED1&color=fff&size=128',
    cv: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  }
];

export default function TeamSection() {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentCv, setCurrentCv] = useState(null);

  const openCv = (url) => {
    setCurrentCv(url);
    setModalVisible(true);
  };

  return (
    <View className="w-full max-w-5xl px-6 py-12 self-center">
      <Text className="font-firaSemi text-3xl text-text mb-16">
        <Text className="text-coral">02. </Text>Nuestro Equipo
      </Text>

      <View className="flex-row flex-wrap gap-8 justify-center mt-12">
        {founders.map((founder) => (
          <GlassCard key={founder.id} className="w-[320px] items-center pt-16 relative mt-10">
            <Image 
              source={{ uri: founder.image }} 
              className="w-32 h-32 rounded-full border-4 border-coral absolute -top-16" 
            />
            <Text className="font-interSemi text-2xl text-text mt-4">{founder.name}</Text>
            <Text className="font-fira text-sm text-amber mt-2 mb-6 text-center">{founder.role}</Text>
            
            <View className="flex-row gap-4 mb-6">
              <TouchableOpacity className="w-10 h-10 rounded-full bg-white/5 border border-white/10 items-center justify-center">
                <Linkedin size={20} color="#E0E0E0" />
              </TouchableOpacity>
              <TouchableOpacity className="w-10 h-10 rounded-full bg-white/5 border border-white/10 items-center justify-center">
                <Github size={20} color="#E0E0E0" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              className="flex-row items-center justify-center bg-cyan px-6 py-3 rounded-lg w-full"
              onPress={() => openCv(founder.cv)}
            >
              <FileText size={18} color="#121212" className="mr-2" />
              <Text className="font-interSemi text-background text-base">Ver CV</Text>
            </TouchableOpacity>
          </GlassCard>
        ))}
      </View>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 bg-black/80 justify-center items-center p-6">
          <GlassCard className="w-full max-w-4xl h-[80%] p-0 overflow-hidden">
            <View className="flex-row justify-between items-center p-4 border-b border-white/10 bg-white/5">
              <Text className="font-firaSemi text-text text-lg">Curriculum Vitae</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)} className="p-1">
                <X size={24} color="#E0E0E0" />
              </TouchableOpacity>
            </View>
            
            <View className="flex-1 bg-white m-4 rounded-lg overflow-hidden">
              {Platform.OS === 'web' ? (
                <iframe 
                  src={currentCv} 
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  title="CV Viewer"
                />
              ) : (
                <View className="flex-1 justify-center items-center">
                  <Text className="text-text">PDF Viewer requires web platform currently.</Text>
                </View>
              )}
            </View>
          </GlassCard>
        </View>
      </Modal>
    </View>
  );
}
