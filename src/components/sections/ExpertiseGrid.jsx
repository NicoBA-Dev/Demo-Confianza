import { motion } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';
import * as LucideIcons from "lucide-react";

const PRO_EASE = [0.22, 1, 0.36, 1];

export const ExpertiseGrid = ({id}) => {
  const { expertise, texts } = useAppData();

  return (
    <section id={id} className="py-24 px-6 lg:px-20 bg-background">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: PRO_EASE }}
          className="mb-16 text-center lg:text-left"
        >
          <h2 className="text-accent uppercase tracking-[0.3em] text-xs font-medium mb-3">
            {texts.expertise.eyebrow}
          </h2>
          <p className="text-4xl lg:text-5xl font-heading text-foreground">
            {texts.expertise.title}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertise?.map((item, index) => {
            const Icon = LucideIcons[item.icon];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: PRO_EASE }}
                whileHover={{ y: -5 }}
                className="group relative p-10 border border-white/5 bg-card/30 overflow-hidden cursor-default"
              >
                <div className="relative z-10">
                  <div className="text-accent mb-8">
                    {Icon && <Icon size={36} strokeWidth={1.5} />}
                  </div>

                  <h3 className="text-lg font-heading text-foreground mb-3 uppercase tracking-wider">
                    {item.title}
                  </h3>

                  {/* Línea animada */}
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "2rem" }} /* w-8 = 2rem */
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: (index * 0.15) + 0.3, ease: PRO_EASE }}
                    className="h-[1px] bg-accent/40 mb-4" 
                  />

                  <p className="text-foreground/60 font-body leading-relaxed text-sm">
                    {item.description}
                  </p>

                  {item.credential && (
                    <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-accent/70 font-body">
                      {item.credential}
                    </p>
                  )}
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent group-hover:w-full transition-all duration-700 ease-out" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};