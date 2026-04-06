import { motion } from 'framer-motion';

const DiamondIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <motion.svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    animate={{ opacity: [0.6, 1, 0.6] }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    <path
      d="M12 2L2 9L12 22L22 9L12 2Z"
      fill="url(#diamond-grad)"
      stroke="hsl(200, 30%, 80%)"
      strokeWidth="0.5"
    />
    <path d="M2 9H22" stroke="hsla(200, 50%, 95%, 0.6)" strokeWidth="0.5" />
    <path d="M12 2L8 9L12 22" stroke="hsla(200, 50%, 95%, 0.3)" strokeWidth="0.5" />
    <path d="M12 2L16 9L12 22" stroke="hsla(200, 50%, 95%, 0.3)" strokeWidth="0.5" />
    <defs>
      <linearGradient id="diamond-grad" x1="12" y1="2" x2="12" y2="22">
        <stop offset="0%" stopColor="hsla(200, 50%, 95%, 0.9)" />
        <stop offset="50%" stopColor="hsla(200, 30%, 80%, 0.7)" />
        <stop offset="100%" stopColor="hsla(220, 40%, 70%, 0.5)" />
      </linearGradient>
    </defs>
  </motion.svg>
);

export default DiamondIcon;
