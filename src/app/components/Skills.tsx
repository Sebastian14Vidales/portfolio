import { motion } from 'motion/react';
import { TechRenderer } from './TechIcons';

export function Skills() {
  const technologies = [
    { name: 'React', gradient: 'from-cyan-400 to-blue-500' },
    { name: 'Next.js', gradient: 'from-gray-700 to-gray-900' },
    { name: 'TypeScript', gradient: 'from-blue-500 to-blue-700' },
    { name: 'JavaScript', gradient: 'from-yellow-400 to-yellow-600' },
    { name: 'Node.js', gradient: 'from-green-500 to-green-700' },
    { name: 'Python', gradient: 'from-blue-400 to-yellow-400' },
    { name: 'PostgreSQL', gradient: 'from-blue-600 to-blue-800' },
    { name: 'MongoDB', gradient: 'from-green-600 to-green-800' },
    { name: 'React Native', gradient: 'from-purple-500 to-pink-500' },
    { name: 'Tailwind CSS', gradient: 'from-cyan-400 to-blue-600' },
    { name: 'Docker', gradient: 'from-blue-500 to-blue-700' },
    { name: 'AWS', gradient: 'from-orange-400 to-orange-600' },
    { name: 'Git', gradient: 'from-red-500 to-orange-600' },
    { name: 'GraphQL', gradient: 'from-pink-500 to-purple-600' },
    { name: 'Redis', gradient: 'from-red-600 to-red-800' },
    { name: 'Firebase', gradient: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden bg-transparent">
      {/* Static gradient background for better performance */}
      <div 
        className="absolute inset-0 bg-transparent"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Tecnologías & Herramientas
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 mx-auto mb-4"></div>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto text-lg">
            Mi stack tecnológico para construir aplicaciones modernas y escalables
          </p>
        </motion.div>

        {/* Tech grid with floating cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-12">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.1, 
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Glow effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${tech.gradient} rounded-2xl opacity-0 group-hover:opacity-20 transition duration-500`} />
              
              {/* Card */}
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-700/50">
                <motion.div
                  className="flex flex-col items-center justify-center space-y-3"
                  whileHover={{ y: -5 }}
                >
                  {/* Icon with gradient */}
                  <motion.div 
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center shadow-lg`}
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-8 h-8 text-white">
                      {TechRenderer[tech.name as keyof typeof TechRenderer]?.()}
                    </div>
                  </motion.div>
                  
                  {/* Tech name */}
                  <h3 className="text-gray-300 text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                    {tech.name}
                  </h3>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional info section with animated cards */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            {
              title: 'Frontend',
              description: 'Creación de interfaces modernas y responsivas',
              gradient: 'from-blue-500 to-cyan-500',
            },
            {
              title: 'Backend',
              description: 'APIs robustas y bases de datos escalables',
              gradient: 'from-purple-500 to-pink-500',
            },
            {
              title: 'DevOps',
              description: 'Deploy y optimización en la nube',
              gradient: 'from-orange-500 to-red-500',
            }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="relative group"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${item.gradient} rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition duration-500`} />
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-700/50">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 shadow-lg text-white`}>
                  {TechRenderer[item.title as keyof typeof TechRenderer]?.()}
                </div>
                <h3 className="text-xl mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated stats */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="inline-block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl p-8 shadow-2xl">
            <div className="grid grid-cols-3 gap-8 text-white">
              <div>
                <motion.div 
                  className="text-4xl mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.6 }}
                >
                  5+
                </motion.div>
                <div className="text-sm opacity-90">Años de Experiencia</div>
              </div>
              <div>
                <motion.div 
                  className="text-4xl mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.7 }}
                >
                  50+
                </motion.div>
                <div className="text-sm opacity-90">Proyectos Completados</div>
              </div>
              <div>
                <motion.div 
                  className="text-4xl mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.8 }}
                >
                  16+
                </motion.div>
                <div className="text-sm opacity-90">Tecnologías</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
