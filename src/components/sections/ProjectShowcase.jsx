import { motion } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';

export const ProjectShowcase = ({id}) => {
  const { projects } = useAppData();

  return (
    <section id={id} className="py-16 lg:py-24 px-4 md:px-6 lg:px-20 bg-background border-t border-white/5">      <div className="max-w-7xl mx-auto">

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 lg:mb-16 gap-4">        <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2 className="text-accent uppercase tracking-[0.3em] text-xs font-medium mb-2">Portafolio</h2>
        <p className="text-3xl md:text-4xl lg:text-5xl font-heading text-foreground">Obras Destacadas</p>        </motion.div>
        <a href="#" className="flex items-center gap-2 text-sm text-foreground/50 hover:text-accent transition-colors duration-300 uppercase tracking-widest font-body">
          Ver todos los proyectos <span>→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">        {projects?.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
          className="group cursor-pointer"
        >
          {/* Image */}
          <div className="relative aspect-[3/2] sm:aspect-[4/5] overflow-hidden bg-card mb-5">              <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[30%] group-hover:grayscale-0"
          />
            {/* Overlay with result */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
              {project.result && (
                <p className="text-white/90 font-body text-sm uppercase tracking-[0.2em] translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {project.result}
                </p>
              )}
              {project.location && (
                <p className="text-accent text-xs uppercase tracking-widest mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.location}
                </p>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="flex justify-between items-start">
            <div>
              <p className="text-accent text-[10px] uppercase tracking-widest mb-1">{project.category}</p>
              <h3 className="text-lg md:text-xl font-heading text-foreground group-hover:text-accent transition-colors duration-300">                  {project.title}
              </h3>
            </div>
            <span className="text-foreground/30 font-body text-sm">{project.year}</span>
          </div>
        </motion.div>
      ))}
      </div>

    </div>
    </section>
  );
};