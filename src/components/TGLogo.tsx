import { motion } from 'framer-motion';
import tgLogo3D from '@/assets/tg-logo-3d.png';

const TGLogo = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'h-10',
    md: 'h-24',
    lg: 'h-48 md:h-64',
  };

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <img
        src={tgLogo3D}
        alt="TG Luxury Digital"
        className={`${sizeClasses[size]} w-auto object-contain`}
        style={{ filter: 'drop-shadow(0 0 20px hsla(43, 80%, 55%, 0.5)) drop-shadow(0 0 50px hsla(43, 80%, 55%, 0.25))' }}
        width={1024}
        height={512}
      />
    </motion.div>
  );
};

export default TGLogo;
