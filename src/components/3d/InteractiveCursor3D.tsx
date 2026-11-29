import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  symbol: string;
}

export const InteractiveCursor3D: React.FC = () => {
  const [trail, setTrail] = useState<TrailParticle[]>([]);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });

  useEffect(() => {
    let count = 0;
    const colors = ['#D7B77B', '#E9D6AE', '#FFFDF9', '#B88991'];
    const symbols = ['✦', '✨', '💖', '🎀', '•'];

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Throttle particle creation
      count++;
      if (count % 4 === 0) {
        const newParticle: TrailParticle = {
          id: Date.now() + Math.random(),
          x: e.clientX + (Math.random() - 0.5) * 16,
          y: e.clientY + (Math.random() - 0.5) * 16,
          size: Math.random() * 8 + 8,
          color: colors[Math.floor(Math.random() * colors.length)],
          symbol: symbols[Math.floor(Math.random() * symbols.length)],
        };

        setTrail((prev) => [...prev.slice(-18), newParticle]);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* 3D Glowing Cursor Halo */}
      <motion.div
        animate={{
          x: mousePos.x - 14,
          y: mousePos.y - 14,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.2 }}
        className="w-7 h-7 rounded-full border border-[#D7B77B]/50 bg-[#D7B77B]/10 backdrop-blur-xs flex items-center justify-center shadow-[0_0_15px_rgba(215,183,123,0.4)]"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#E9D6AE]" />
      </motion.div>

      {/* Trailing 3D Stardust & Pookie Symbols */}
      {trail.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.9, scale: 1, y: 0 }}
          animate={{ opacity: 0, scale: 0.3, y: -24 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            fontSize: `${p.size}px`,
            color: p.color,
            textShadow: `0 0 10px ${p.color}`,
          }}
        >
          {p.symbol}
        </motion.div>
      ))}
    </div>
  );
};
