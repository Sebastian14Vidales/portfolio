import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';

export function Hero() {
  const [isExploding, setIsExploding] = useState(false);
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['Front-End', 'Back-End', 'Full-Stack'],
      typeSpeed: 50,
      backSpeed: 40,
      backDelay: 1500,
      loop: true,
      onStringTyped: (arrayPos, self) => {
        // Trigger explosion animation when Full-Stack is typed
        if (arrayPos === 2) {
          setIsExploding(true);
          setTimeout(() => setIsExploding(false), 600);
        }
      },
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden bg-transparent">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div 
          className="mb-8"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: 1
          }}
        >
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-indigo-500 via-blue-500 to-purple-500 flex items-center justify-center text-white text-5xl shadow-2xl relative border border-white/10">
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400 via-blue-400 to-purple-400"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="relative z-10">SV</span>
          </div>
        </motion.div>
        
        <motion.h1 
          className="mb-4 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Hola, soy <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Sebastian Vidales</span>
        </motion.h1>
        
        <motion.h2 
          className="text-3xl text-gray-300 mb-6 relative inline-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Desarrollador&nbsp;
          <span className="relative inline-block">
            <span 
              ref={typedRef}
              className={`bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent ${
                isExploding ? 'opacity-0' : 'opacity-100'
              } transition-opacity duration-300`}
            />
            {/* Fire explosion particles */}
            {isExploding && (
              <>
                {[...Array(25)].map((_, i) => {
                  const colors = [
                    'bg-red-500',
                    'bg-orange-500',
                    'bg-yellow-400',
                    'bg-red-600',
                    'bg-orange-600',
                  ];
                  const randomColor = colors[Math.floor(Math.random() * colors.length)];
                  const distance = 80 + Math.random() * 40;
                  const size = Math.random() * 4 + 2;
                  
                  return (
                    <motion.div
                      key={i}
                      className={`absolute rounded-full ${randomColor}`}
                      style={{
                        width: size,
                        height: size,
                        left: '50%',
                        top: '50%',
                      }}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      animate={{
                        opacity: 0,
                        x: Math.cos((i / 25) * Math.PI * 2) * distance,
                        y: Math.sin((i / 25) * Math.PI * 2) * distance * 0.8,
                        scale: 0,
                      }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  );
                })}
                {/* Inner flash explosion */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-lg blur-2xl"
                  initial={{ opacity: 0.6, scale: 0.5 }}
                  animate={{ opacity: 0, scale: 2 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  style={{
                    left: '-15px',
                    right: '-15px',
                    top: '-15px',
                    bottom: '-15px',
                  }}
                />
                {/* Text fade in after explosion */}
                <motion.span
                  className="absolute w-full text-center bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  style={{
                    left: '-50%',
                    right: '-50%',
                  }}
                >
                  Full-Stack
                </motion.span>
              </>
            )}
          </span>
        </motion.h2>
        
        <motion.p 
          className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Construyo experiencias digitales excepcionales que combinan un diseño hermoso con una funcionalidad robusta.
          Apasionado por crear aplicaciones web escalables y resolver problemas complejos.
        </motion.p>
        
        <motion.div 
          className="flex gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <Button 
            onClick={() => scrollToSection('projects')} 
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all border-none text-white"
          >
            Ver Mi Trabajo
          </Button>
          <Button 
            onClick={() => scrollToSection('contact')} 
            variant="outline" 
            size="lg"
            className="border-2 border-indigo-500 text-indigo-400 hover:bg-indigo-950/30 hover:text-indigo-300 bg-transparent"
          >
            Contáctame
          </Button>
        </motion.div>
        
        <motion.div 
          className="flex gap-6 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <motion.a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <Github className="w-6 h-6" />
          </motion.a>
          <motion.a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <Linkedin className="w-6 h-6" />
          </motion.a>
          <motion.a 
            href="mailto:jane@example.com"
            className="text-gray-400 hover:text-white transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <Mail className="w-6 h-6" />
          </motion.a>
        </motion.div>
      </div>
      
      <motion.button 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-gray-600 transition-colors"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <ArrowDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
}