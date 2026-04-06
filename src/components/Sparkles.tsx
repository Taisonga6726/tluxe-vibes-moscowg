import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Spark {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const Sparkles = ({ count = 20 }: { count?: number }) => {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const generate = () => {
      const newSparks: Spark[] = Array.from({ length: count }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 2 + 1.5,
        delay: Math.random() * 3,
      }));
      setSparks(newSparks);
    };

    generate();
    const interval = setInterval(generate, 4000);
    return () => clearInterval(interval);
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {sparks.map((spark) => (
          <motion.div
            key={spark.id}
            className="absolute rounded-full"
            style={{
              left: `${spark.x}%`,
              top: `${spark.y}%`,
              width: spark.size,
              height: spark.size,
              background: 'radial-gradient(circle, hsla(43, 90%, 70%, 1) 0%, hsla(43, 80%, 55%, 0.6) 50%, transparent 100%)',
              boxShadow: `0 0 ${spark.size * 2}px hsla(43, 80%, 55%, 0.8), 0 0 ${spark.size * 4}px hsla(43, 80%, 55%, 0.4)`,
            }}
            initial={{ opacity: 0, scale: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1.2, 1, 0],
              y: [0, -30 - Math.random() * 40],
              x: [0, (Math.random() - 0.5) * 60],
            }}
            transition={{
              duration: spark.duration,
              delay: spark.delay,
              ease: 'easeOut',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Sparkles;
