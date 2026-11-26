import React from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

interface AmbientBackdropProps {
  scrollProgress: MotionValue<number>;
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ scrollProgress }) => {
  const orb1Y = useTransform(scrollProgress, [0, 1], ['0%', '36%']);
  const orb2Y = useTransform(scrollProgress, [0, 1], ['0%', '-32%']);

  return (
    <div className="ambient-field" aria-hidden="true">
      <motion.div className="ambient-orb-1" style={{ y: orb1Y }} />
      <motion.div className="ambient-orb-2" style={{ y: orb2Y }} />
    </div>
  );
};
