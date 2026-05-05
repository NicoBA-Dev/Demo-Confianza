import { motion } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';
import { Button } from '@/components/ui/button';

// Curva de animación premium
const PRO_EASE = [0.22, 1, 0.36, 1];

export const ProfessionalHero = ({ id }) => {
  const { hero, business } = useAppData();

  return (
    <section id={id} className="relative h-screen w-full flex flex-col lg:flex-row items-stretch bg-background overflow-hidden">

      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: PRO_EASE }}
        className="absolute inset-0 lg:relative lg:flex-1 h-full z-0 lg:order-2 lg:-ml-px"
      >
        <img
          src={hero.professional_photo}
          className="h-full w-full object-cover object-top grayscale-[20%] lg:grayscale-0"
          alt={business.name}
        />
        <div className="absolute inset-0 bg-black/70 lg:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent hidden lg:block" />
      </motion.div>

      <div className="relative z-10 flex-1 px-6 lg:px-20 flex flex-col justify-center items-center lg:items-start text-center lg:text-left h-full lg:bg-background">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: PRO_EASE, delay: 0.2 }}
          className="text-accent uppercase tracking-[0.3em] text-[10px] lg:text-sm font-medium mb-4"
        >
          {business.specialty}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: PRO_EASE, delay: 0.3 }}
          className="text-4xl lg:text-8xl font-heading text-foreground mb-6 leading-tight"
        >
          {business.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: PRO_EASE, delay: 0.5 }}
          className="text-base lg:text-xl text-foreground/80 font-body mb-8 lg:mb-12 max-w-md lg:border-l-2 lg:border-accent lg:pl-6"
        >
          {business.experience_line}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: PRO_EASE, delay: 0.6 }}
          className="flex flex-row gap-4 w-fit max-sm:flex-col max-sm:w-full max-sm:items-center"
        >
          <Button variant="proSolid">{hero.button_primary}</Button>
          <Button variant="proOutline">{hero.button_secondary}</Button>
        </motion.div>

        {hero.stats?.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: PRO_EASE, delay: 0.8 }}
            className="absolute bottom-10 lg:bottom-12 flex gap-6 lg:gap-10"
          >
            {hero.stats.map((stat, i) => (
              <div key={i} className="flex flex-col lg:flex-row items-center lg:items-baseline gap-1 lg:gap-2">
                <span className="text-xl lg:text-3xl font-heading text-foreground">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-widest text-foreground/50">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};