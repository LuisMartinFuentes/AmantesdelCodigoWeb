import React from 'react';
import { View, Platform } from 'react-native';

export default function GlassCard({ children, style, className = '' }) {
  // We keep some platform-specific styles that can't be purely fully managed via CSS classes, like native shadow
  // but for Web, tailwind classes handles most via NativeWind.
  return (
    <View 
      className={`bg-surface rounded-2xl border border-border p-6 shadow-2xl ${className}`}
      style={[
        Platform.OS === 'web' && { 
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)'
        },
        style
      ]}
    >
      {children}
    </View>
  );
}
