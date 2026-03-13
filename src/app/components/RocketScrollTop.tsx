import { motion, useScroll, useAnimationControls } from 'motion/react';
import { Rocket } from 'lucide-react';
import { useEffect, useState } from 'react';

export function RocketScrollTop() {
  const { scrollY } = useScroll();
  const controls = useAnimationControls();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      if (latest > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    });
  }, [scrollY]);

  const scrollToTop = () => {
    controls.start({
      y: -500,
      opacity: 0,
      transition: { duration: 0.5, ease: "easeIn" }
    }).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      controls.set({ y: 0, opacity: 1 });
    });
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50 pointer-events-none"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
      transition={{ duration: 0.3 }}
    >
      <motion.button
        animate={controls}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto w-12 h-12 rounded-full bg-gradient-to-t from-indigo-900 to-purple-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(79,70,229,0.5)] border border-indigo-400/30 group relative overflow-hidden"
        aria-label="Scroll to top"
      >
        <Rocket className="w-6 h-6 transform -rotate-45 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
        
        {/* Fire effect */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full blur-sm opacity-0 group-hover:opacity-100 animate-pulse transition-opacity" />
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2 h-4 bg-yellow-400 rounded-full blur-sm opacity-0 group-hover:opacity-100 animate-pulse transition-opacity delay-75" />
      </motion.button>
    </motion.div>
  );
}