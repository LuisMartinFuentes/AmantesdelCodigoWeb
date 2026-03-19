import React from 'react';
import { View, Text, Image, TouchableOpacity, Linking } from 'react-native';
import { Play, Youtube } from 'lucide-react-native';
import GlassCard from './GlassCard';

const videos = [
  {
    id: 'v1',
    title: 'Automatización con Ansible desde Cero',
    thumbnail: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=400&q=80',
    duration: '15:24',
    url: 'https://youtube.com'
  },
  {
    id: 'v2',
    title: 'Arquitectura Serverless en AWS',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80',
    duration: '22:10',
    url: 'https://youtube.com'
  },
  {
    id: 'v3',
    title: 'React Native for Web: Guía Definitiva',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    duration: '18:45',
    url: 'https://youtube.com'
  }
];

export default function ContentSection() {
  const openVideo = (url) => {
    Linking.openURL(url);
  };

  return (
    <View className="w-full max-w-5xl px-6 py-12 self-center">
      <View className="flex-row items-center justify-between mb-12 flex-wrap gap-4">
        <Text className="font-firaSemi text-3xl text-text">
          <Text className="text-[#FF0000]">04. </Text>Últimos Tutoriales
        </Text>
        <TouchableOpacity 
          className="flex-row items-center bg-[#FF0000]/10 border border-[#FF0000]/30 px-4 py-2.5 rounded-lg"
          onPress={() => openVideo('https://youtube.com')}
        >
          <Youtube size={20} color="#FF0000" className="mr-2" />
          <Text className="font-interSemi text-text text-sm">Suscribirse</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row flex-wrap gap-6 justify-between">
        {videos.map((video) => (
          <TouchableOpacity 
            key={video.id} 
            className="flex-1 min-w-[280px]"
            onPress={() => openVideo(video.url)}
          >
            <GlassCard className="p-4">
              <View className="w-full aspect-video rounded-lg overflow-hidden mb-4 relative bg-[#2A2A2A]">
                <Image source={{ uri: video.thumbnail }} className="w-full h-full" />
                <View className="absolute inset-0 bg-black/30 justify-center items-center">
                  <Play size={48} color="rgba(255,255,255,0.8)" fill="rgba(255,255,255,0.8)" />
                </View>
                <View className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-1 rounded">
                  <Text className="font-fira text-white text-xs">{video.duration}</Text>
                </View>
              </View>
              <Text className="font-interSemi text-base text-text leading-6" numberOfLines={2}>
                {video.title}
              </Text>
            </GlassCard>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
