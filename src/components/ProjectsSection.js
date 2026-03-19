import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Linking, Platform } from 'react-native';
import { ExternalLink, Github } from 'lucide-react-native';
import GlassCard from './GlassCard';

const projects = [
  {
    id: 1,
    title: 'Cloud Auto-Scaling Engine',
    description: 'Sistema inteligente de aprovisionamiento de recursos en la nube basado en métricas de tráfico en tiempo real y análisis predictivo.',
    stack: ['Ansible', 'Python', 'AWS'],
    demo: 'https://example.com/demo1',
    repo: 'https://github.com/amantesdecodigo/project1'
  },
  {
    id: 2,
    title: 'Fintech Dashboard SPA',
    description: 'Plataforma administrativa de un solo punto con visualizaciones profundas y analíticas de mercado integradas.',
    stack: ['React', 'TypeScript', 'Node.js'],
    demo: 'https://example.com/demo2',
    repo: 'https://github.com/amantesdecodigo/project2'
  },
  {
    id: 3,
    title: 'Network Traffic Analyzer',
    description: 'Herramienta de monitoreo de paquetes de bajo nivel que detecta anomalías y patrones de seguridad con dashboard en vivo.',
    stack: ['Golang', 'Vue', 'Docker'],
    repo: 'https://github.com/amantesdecodigo/project3'
  }
];

export default function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState(null);

  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <View className="w-full max-w-5xl px-6 py-12 self-center">
      <Text className="font-firaSemi text-3xl text-text mb-12">
        <Text className="text-amber">03. </Text>Stand de Proyectos
      </Text>

      <View className="flex-row flex-wrap gap-6 justify-between">
        {projects.map((project) => (
          <GlassCard 
            key={project.id} 
            className={`flex-1 min-w-[300px] flex-col justify-between transition-all duration-300 ${Platform.OS === 'web' && hoveredId === project.id ? '-translate-y-2 border-amber' : ''}`}
          >
            <View 
              className="flex-1"
              onMouseEnter={() => Platform.OS === 'web' && setHoveredId(project.id)}
              onMouseLeave={() => Platform.OS === 'web' && setHoveredId(null)}
            >
              <Text className="font-interSemi text-2xl text-text mb-4">{project.title}</Text>
              <Text className="font-inter text-base text-textMuted leading-6 mb-6">{project.description}</Text>
              
              <View className="flex-row flex-wrap gap-3 mb-8">
                {project.stack.map((tech, index) => (
                  <Text key={index} className="font-fira text-xs text-cyan bg-cyan/10 px-3 py-1.5 rounded-full">
                    {tech}
                  </Text>
                ))}
              </View>

              <View className="flex-row items-center justify-start gap-4 mt-auto">
                {project.repo && (
                  <TouchableOpacity 
                    className="flex-row items-center px-4 py-2.5 rounded-lg border border-border bg-white/5"
                    onPress={() => openLink(project.repo)}
                  >
                    <Github size={20} color="#E0E0E0" className="mr-2" />
                    <Text className="font-interSemi text-sm text-text">Repositorio</Text>
                  </TouchableOpacity>
                )}
                {project.demo && (
                  <TouchableOpacity 
                    className="flex-row items-center px-4 py-2.5 rounded-lg border border-amber bg-amber"
                    onPress={() => openLink(project.demo)}
                  >
                    <Text className="font-interSemi text-sm text-background">Ver Demo</Text>
                    <ExternalLink size={18} color="#121212" className="ml-2" />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </GlassCard>
        ))}
      </View>
    </View>
  );
}
