import { motion } from 'framer-motion';
import DiamondIcon from './DiamondIcon';

const TGLogo = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'text-3xl',
    md: 'text-6xl',
    lg: 'text-9xl',
  };

  return (
    <motion.div
      className="relative inline-flex items-center gap-1"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <span className={`font-display font-black text-3d-gold ${sizeClasses[size]} tracking-wider`}>
        TG
      </span>
      {size !== 'sm' && (
        <>
          <DiamondIcon className={size === 'lg' ? 'w-6 h-6 absolute -top-1 -right-4' : 'w-3 h-3 absolute -top-0.5 -right-2'} />
          <DiamondIcon className={size === 'lg' ? 'w-4 h-4 absolute bottom-2 -left-3' : 'w-2 h-2 absolute bottom-1 -left-1'} />
        </>
      )}
    </motion.div>
  );
};

export default TGLogo;
