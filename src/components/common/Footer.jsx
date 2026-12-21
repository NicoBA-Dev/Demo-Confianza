import { useAppData } from '@/hooks/useAppData';
import { motion } from 'framer-motion';

const PRO_EASE = [0.22, 1, 0.36, 1];

const Icons = {
  Instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
  )
};

export const Footer = () => {
  const { business, nav, texts } = useAppData();
  const currentYear = new Date().getFullYear();

  const scrollTo = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) {
      const targetPos = window.scrollY + el.getBoundingClientRect().top - 80;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-background border-t border-white/5 pt-16 md:pt-24 pb-8 px-6 md:px-10 lg:px-20 font-body">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 md:mb-24">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: PRO_EASE }}
            className="flex flex-col items-center sm:items-start text-center sm:text-left"
          >
            <h3 className="text-base md:text-lg font-heading uppercase tracking-[0.2em] text-foreground mb-3">{business?.name}</h3>
            <p className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-accent mb-6">{business?.tagline}</p>
            <div className="flex gap-5 text-foreground/40">
              <a href={business?.socials?.instagram} target="_blank" className="hover:text-accent transition-all duration-300 transform hover:scale-110"><Icons.Instagram /></a>
              <a href={business?.socials?.linkedin} target="_blank" className="hover:text-accent transition-all duration-300 transform hover:scale-110"><Icons.Linkedin /></a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: PRO_EASE }}
            className="flex flex-col items-center sm:items-start text-center sm:text-left"
          >
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-foreground/20 mb-8">{texts.footer.nav_title}</h4>
            <ul className="space-y-4">
              {nav?.links?.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => scrollTo(e, link.href)} className="text-[11px] uppercase tracking-widest text-foreground/60 hover:text-accent transition-colors block">{link.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: PRO_EASE }}
            className="sm:col-span-2 flex flex-col items-center sm:items-start lg:items-end text-center sm:text-left lg:text-right"
          >
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-foreground/20 mb-8">{texts.footer.office_title}</h4>
            <div className="flex items-center justify-center lg:justify-end gap-3 text-foreground/70 mb-4">
              <span className="text-accent shrink-0"><Icons.MapPin /></span>
              <span className="text-sm tracking-wide">{business?.location}</span>
            </div>
            <p className="text-xs text-foreground/40 max-w-xs leading-relaxed">{texts.footer.description}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: PRO_EASE }}
          className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-6 text-center md:text-left"
        >
          <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-foreground/20">© {currentYear} {business?.name} — {business?.tagline}</p>
          <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40">Hecho por <a href="https://aitrume.com/" target="_blank" rel="noopener" className="text-accent hover:underline">Aitrume</a></p>
        </motion.div>
      </div>
    </footer>
  );
};