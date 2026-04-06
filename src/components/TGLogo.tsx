import { motion } from 'framer-motion';
import tgLogo3D from '@/assets/tg-logo-3d.png';

const TGLogo = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'h-10',
    md: 'h-24',
    lg: 'h-48 md:h-64',
  };

  const raySize = {
    sm: 'w-32 h-32',
    md: 'w-64 h-64',
    lg: 'w-[500px] h-[500px]',
  };

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Animated light rays — masked to circle, no visible square */}
      <div className={`absolute ${raySize[size]} pointer-events-none`}>
        <div
          className="absolute inset-0 animate-spin-slow"
          style={{
            background: `conic-gradient(
              from 0deg,
              transparent 0deg,
              hsla(43, 85%, 60%, 0.15) 10deg,
              transparent 20deg,
              transparent 45deg,
              hsla(43, 85%, 60%, 0.1) 55deg,
              transparent 65deg,
              transparent 90deg,
              hsla(43, 85%, 60%, 0.12) 100deg,
              transparent 110deg,
              transparent 135deg,
              hsla(43, 85%, 60%, 0.08) 145deg,
              transparent 155deg,
              transparent 180deg,
              hsla(43, 85%, 60%, 0.15) 190deg,
              transparent 200deg,
              transparent 225deg,
              hsla(43, 85%, 60%, 0.1) 235deg,
              transparent 245deg,
              transparent 270deg,
              hsla(43, 85%, 60%, 0.12) 280deg,
              transparent 290deg,
              transparent 315deg,
              hsla(43, 85%, 60%, 0.08) 325deg,
              transparent 335deg,
              transparent 360deg
            )`,
            mask: 'radial-gradient(circle, black 20%, transparent 65%)',
            WebkitMask: 'radial-gradient(circle, black 20%, transparent 65%)',
          }}
        />
      </div>
      {/* Pulsing glow */}
      <div
        className={`absolute ${raySize[size]} pointer-events-none animate-pulse-gold`}
        style={{
          background: 'radial-gradient(circle, hsla(43, 80%, 55%, 0.2) 0%, transparent 60%)',
        }}
      />

      <img
        src={tgLogo3D}
        alt="TG Luxury Digital"
        className={`${sizeClasses[size]} w-auto object-contain relative z-10`}
        style={{
          filter: 'drop-shadow(0 0 15px hsla(43, 80%, 55%, 0.5)) drop-shadow(0 0 40px hsla(43, 80%, 55%, 0.25))',
        }}
        width={1024}
        height={512}
      />
    </motion.div>
  );
};

export default TGLogo;
