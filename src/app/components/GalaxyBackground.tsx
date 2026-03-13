import { motion } from 'motion/react';

export function GalaxyBackground() {
  return (
    <div className="fixed inset-0 z-[-1] bg-slate-950 overflow-hidden">
      {/* Dark overlay for sober look */}
      <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply z-0"></div>
      
      {/* High quality galaxy background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-screen"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1627947224567-4b17c3137ad4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3BhY2UlMjBnYWxheHklMjBzdGFyc3xlbnwxfHx8fDE3NzM0MTE1MTR8MA&ixlib=rb-4.1.0&q=80&w=2000')"
        }}
      />
      
      {/* Subtle moving stars */}
      <div className="absolute inset-0 z-0">
        {[...Array(50)].map((_, i) => {
          const size = Math.random() * 2 + 1;
          return (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: size,
                height: size,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                boxShadow: `0 0 ${size * 2}px ${size}px rgba(255, 255, 255, 0.2)`
              }}
              animate={{
                opacity: [Math.random() * 0.2, Math.random() * 0.8 + 0.2, Math.random() * 0.2],
                scale: [1, Math.random() + 1, 1]
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2
              }}
            />
          );
        })}
      </div>
      
      {/* Subtle nebulas */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-900/20 blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[120px]"
        animate={{
          x: [0, -40, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}