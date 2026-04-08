import React from 'react';

export default function SpiralBinding() {
  const rings = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div 
      className="flex justify-around px-4 py-2 bg-card border-b border-border shadow-[0_4px_12px_-2px_rgba(0,0,0,0.1)] relative z-10"
      style={{
        borderTopLeftRadius: 'var(--radius)',
        borderTopRightRadius: 'var(--radius)',
      }}
    >
      {rings.map((i) => (
        <div
          key={i}
          className="w-5 h-5 md:w-6 md:h-6 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, #b8b8b8, #f0f0f0, #888, #e0e0e0, #b8b8b8)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.4)'
          }}
        />
      ))}
    </div>
  );
}
