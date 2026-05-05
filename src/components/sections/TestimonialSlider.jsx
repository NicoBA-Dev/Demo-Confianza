import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const TestimonialSlider = ({id}) => {
  const { testimonials } = useAppData();
  const [index, setIndex] = useState(0);

  if (!testimonials?.length) return null;

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[index];

  return (
    <section id={id} className="py-16 lg:py-24 px-4 md:px-6 lg:px-20 bg-primary text-primary-foreground relative overflow-hidden">

      <span className="absolute top-8 left-4 lg:left-20 text-accent opacity-[0.06] font-heading text-[140px] md:text-[200px] lg:text-[280px] leading-none select-none pointer-events-none">
        "
      </span>

      <div className="max-w-3xl mx-auto relative z-10">

        <p className="text-accent uppercase tracking-[0.3em] text-xs font-medium mb-10 lg:mb-16 text-center">
          Testimonios
        </p>

        <div className="min-h-[140px] md:min-h-[180px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="text-lg md:text-xl lg:text-3xl font-heading italic leading-relaxed text-primary-foreground/90"
            >
              "{current.text}"
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-8 lg:mt-12 gap-6">

          <AnimatePresence mode="wait">
            <motion.div
              key={index + '-author'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-[1px] w-8 bg-accent mb-4" />
              <h4 className="text-accent font-body font-bold uppercase tracking-widest text-sm">
                {current.author}
              </h4>
              <p className="text-xs text-primary-foreground/50 uppercase tracking-wider mt-1">
                {current.position}
              </p>
              {current.project && (
                <p className="text-xs text-primary-foreground/30 uppercase tracking-wider mt-1">
                  {current.project}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4">
            <button onClick={prev} className="p-3 border border-white/10 hover:border-accent/50 hover:text-accent transition-all duration-300">
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs text-primary-foreground/30 font-body tabular-nums">
              {index + 1} / {testimonials.length}
            </span>
            <button onClick={next} className="p-3 border border-white/10 hover:border-accent/50 hover:text-accent transition-all duration-300">
              <ChevronRight size={18} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};