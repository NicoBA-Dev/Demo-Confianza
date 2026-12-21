import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PRO_EASE = [0.22, 1, 0.36, 1];

export const TestimonialSlider = ({ id }) => {
  const { testimonials, texts } = useAppData();
  const [index, setIndex] = useState(0);

  if (!testimonials?.length) return null;

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[index];

  return (
    <section id={id} className="py-16 lg:py-24 px-4 md:px-6 lg:px-20 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Comilla decorativa con entrada sutil */}
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.06, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: PRO_EASE }}
        className="absolute top-8 left-4 lg:left-20 text-accent font-heading text-[140px] md:text-[200px] lg:text-[280px] leading-none select-none pointer-events-none"
      >
        "
      </motion.span>

      <motion.div
        className="max-w-3xl mx-auto relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: PRO_EASE }}
      >
        <p className="text-accent uppercase tracking-[0.3em] text-xs font-medium mb-10 lg:mb-16 text-center">
          {texts.testimonials_label}
        </p>

        <div className="min-h-[140px] md:min-h-[180px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: PRO_EASE }}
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
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: PRO_EASE }}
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

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: PRO_EASE }}
          >
            <button onClick={prev} className="p-3 border border-white/10 hover:border-accent/50 hover:text-accent transition-all duration-300">
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs text-primary-foreground/30 font-body tabular-nums">
              {index + 1} / {testimonials.length}
            </span>
            <button onClick={next} className="p-3 border border-white/10 hover:border-accent/50 hover:text-accent transition-all duration-300">
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};