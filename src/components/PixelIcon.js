import React from 'react';
import { View } from 'react-native';

// Simple pixel-art generator for 8x8 grids using React Native Views
export default function PixelIcon({ type, color = '#FF7F50', size = 48 }) {
  const pixelSize = size / 8;
  
  const layouts = {
    target: [
      [0,0,1,1,1,1,0,0],
      [0,1,0,0,0,0,1,0],
      [1,0,1,1,1,1,0,1],
      [1,0,1,0,0,1,0,1],
      [1,0,1,0,0,1,0,1],
      [1,0,1,1,1,1,0,1],
      [0,1,0,0,0,0,1,0],
      [0,0,1,1,1,1,0,0]
    ],
    eye: [
      [0,0,0,0,0,0,0,0],
      [0,1,1,1,1,1,1,0],
      [1,0,0,0,0,0,0,1],
      [1,0,1,1,1,1,0,1],
      [1,0,1,1,1,1,0,1],
      [1,0,0,0,0,0,0,1],
      [0,1,1,1,1,1,1,0],
      [0,0,0,0,0,0,0,0]
    ]
  };

  const grid = layouts[type] || layouts.target;

  return (
    <View style={{ width: size, height: size, flexDirection: 'column' }}>
      {grid.map((row, y) => (
        <View key={y} style={{ flexDirection: 'row', height: pixelSize }}>
          {row.map((cell, x) => (
            <View
              key={`${x}-${y}`}
              style={{
                width: pixelSize,
                height: pixelSize,
                backgroundColor: cell ? color : 'transparent'
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
