import React from 'react';
import { motion } from 'framer-motion';

export default function AppIcon({ size = 28, isGenerating = false }: { size?: number, isGenerating?: boolean }) {
  return (
    <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        animate={isGenerating ? { scale: [1, 1.2, 1], opacity: [1, 0.5, 1] } : {}}
        transition={isGenerating ? { repeat: Infinity, duration: 1.5 } : {}}
        style={{
          width: size * 0.8,
          height: size * 0.8,
          backgroundColor: 'var(--accent)',
          borderRadius: '50%',
        }}
      />
    </div>
  );
}
