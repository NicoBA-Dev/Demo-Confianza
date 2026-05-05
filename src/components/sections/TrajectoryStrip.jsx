import { useAppData } from '@/hooks/useAppData';
import { motion } from 'framer-motion';
import { useState } from 'react';

const PRO_EASE = [0.22, 1, 0.36, 1];

export const TrajectoryStrip = ({ id }) => {
  const { trajectory } = useAppData();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  if (!trajectory) return null;

  const items = [...trajectory, ...trajectory, ...trajectory];

  return (
    <>
      <style>{`
        @keyframes infinite-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }

        .trajectory-track {
          display: flex;
          align-items: center;
          white-space: nowrap;
          animation: infinite-scroll 48s linear infinite;
          will-change: transform;
        }

      `}</style>

      <section id={id} className="w-full bg-primary py-12 border-y border-white/10 overflow-hidden shadow-2xl relative z-20">
        {/* Envolvemos el contenido en un motion.div para la entrada inicial */}
        <motion.div
          className="relative flex max-w-full overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: PRO_EASE }}
        >
          {/* Fade masks */}
          <div
            className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, hsl(var(--primary)), transparent)' }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, hsl(var(--primary)), transparent)' }}
          />

          <div className="trajectory-track" style={{ animationPlayState: isPaused ? 'paused' : 'running' }}>
            {items.map((item, index) => (
              <div key={index} className="inline-flex items-center">
                <motion.div
                  className="flex flex-col justify-center mx-16 lg:mx-24 min-w-fit cursor-default"
                  onHoverStart={() => { setHoveredIndex(index); setIsPaused(true); }}
                  onHoverEnd={() => { setHoveredIndex(null); setIsPaused(false); }}
                  animate={{
                    y: hoveredIndex === index ? -3 : 0,
                    opacity:
                      hoveredIndex === null
                        ? 1
                        : hoveredIndex === index
                          ? 1
                          : 0.4,
                  }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <span className="text-primary-foreground font-heading text-2xl lg:text-3xl tracking-wide uppercase">
                    {item.institution}
                  </span>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="h-[1px] w-6 bg-accent" />
                    <span className="text-[11px] lg:text-xs text-accent font-bold uppercase tracking-[0.25em] font-body">
                      {item.role} · {item.year}
                    </span>
                  </div>
                </motion.div>

                <span className="text-primary-foreground/20 text-lg select-none mx-2" aria-hidden="true">/</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
};