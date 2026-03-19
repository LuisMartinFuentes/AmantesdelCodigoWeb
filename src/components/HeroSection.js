import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

export default function HeroSection() {
  const fullText = "Desplegamos pasión, programamos soluciones";
  const [text, setText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  // Typing effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Blinking cursor
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <View className="min-h-[80vh] w-full justify-center items-center p-6">
      <View className="w-full max-w-3xl bg-[#0A0A0A] rounded-lg border border-border overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,206,209,0.15)]">

        {/* Terminal Header */}
        <View className="flex-row items-center bg-[#1E1E1E] px-4 py-3 border-b border-border">
          <View className="w-3 h-3 rounded-full bg-[#FF605C] mr-2" />
          <View className="w-3 h-3 rounded-full bg-[#FFBD44] mr-2" />
          <View className="w-3 h-3 rounded-full bg-[#00CA4E] mr-2" />
          <Text className="font-inter text-textMuted text-xs flex-1 text-center mr-9">
            bash - amantes_del_codigo
          </Text>
        </View>

        {/* Terminal Body */}
        <View className="p-6 min-h-[200px]">
          <Text className="font-fira text-lg leading-7">
            <Text className="text-cyan">user@amantes</Text>
            <Text className="text-text">:~ $ </Text>
            <Text className="text-text">{text}</Text>
            <Text className={`text-coral ${showCursor ? 'opacity-100' : 'opacity-0'}`}>_</Text>
          </Text>
        </View>

      </View>
    </View>
  );
}
