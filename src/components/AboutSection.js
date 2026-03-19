import React from 'react';
import { View, Text } from 'react-native';
import GlassCard from './GlassCard';
import PixelIcon from './PixelIcon';

export default function AboutSection() {
  return (
    <View className="w-full max-w-5xl px-6 py-12 self-center">
      <Text className="font-firaSemi text-3xl text-text mb-8">
        <Text className="text-cyan">01. </Text>Quiénes Somos
      </Text>
      
      <GlassCard className="mb-8">
        <Text className="font-inter text-lg text-text leading-7">
          En <Text className="text-coral font-interSemi">Amantes del Código</Text>, fusionamos la pasión por el código con la robustez de la infraestructura. Somos una startup IT especializada en desarrollo de software moderno, Infraestructura como Servicio (IaaS) y arquitectura de red de alta disponibilidad. Transformamos retos complejos en soluciones elegantes, escalables y seguras.
        </Text>
      </GlassCard>

      <View className="flex-row flex-wrap gap-6 justify-between">
        <GlassCard className="flex-1 min-w-[300px] items-start">
          <PixelIcon type="target" color="#FFBF00" size={56} />
          <Text className="font-firaSemi text-2xl text-text mt-6 mb-3">Misión</Text>
          <Text className="font-inter text-base text-textMuted leading-6">
            Proveer soluciones tecnológicas sólidas, automatizando procesos y construyendo arquitecturas de red resilientes que empoderen a las empresas en su transformación digital.
          </Text>
        </GlassCard>
        
        <GlassCard className="flex-1 min-w-[300px] items-start">
          <PixelIcon type="eye" color="#00CED1" size={56} />
          <Text className="font-firaSemi text-2xl text-text mt-6 mb-3">Visión</Text>
          <Text className="font-inter text-base text-textMuted leading-6">
            Ser el referente global en la convergencia de Software, IaaS y Redes, donde el código limpio y la infraestructura como código (IaC) sean el estándar de la industria.
          </Text>
        </GlassCard>
      </View>
    </View>
  );
}
