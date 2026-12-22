import React from 'react';
import { motion } from 'framer-motion';

export const EXPO_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y = 14,
}) => (
  <motion.div
    initial={{ y }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: EXPO_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface CurtainImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export const CurtainImage: React.FC<CurtainImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  delay = 0.05,
}) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.img
      src={src}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      initial={{ scale: 1.05 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: EXPO_EASE }}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04] ${imgClassName}`}
    />
  </div>
);
