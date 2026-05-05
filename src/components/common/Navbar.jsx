import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';

const PRO_EASE = [0.22, 1, 0.36, 1];

export const Navbar = () => {
  const { business, nav } = useAppData();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navRef = useRef(null);
  const MENU_CLOSE_DURATION = 300;

  useEffect(() => {
    if (!nav?.links) return;

    const handleScroll = () => {
      const sections = nav.links
        .map(({ href }) => ({
          href,
          el: document.getElementById(href.replace('#', ''))
        }))
        .filter(({ el }) => el !== null);

      const active = sections.reduce((current, { href, el }) => {
        const top = el.getBoundingClientRect().top;
        return top <= 90 ? href : current;
      }, sections[0]?.href ?? '');

      setActiveSection(active);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [nav]);

  useEffect(() => {
    const close = (e) =>
      navRef.current && !navRef.current.contains(e.target) && setIsOpen(false);
    if (isOpen) document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [isOpen]);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');

    setIsOpen(false);

    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const targetPos = window.scrollY + el.getBoundingClientRect().top - 80;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }, MENU_CLOSE_DURATION);
  };

  const NavLink = ({ link, mobile = false }) => (
    <a
      href={link.href}
      onClick={(e) => scrollTo(e, link.href)}
      className={`group relative uppercase tracking-[0.25em] transition-all duration-300 ${mobile ? 'text-[11px] py-6 border-b border-white/5 w-full block' : 'text-[10px] pb-2'
        } ${activeSection === link.href ? 'text-accent' : 'text-foreground/50 hover:text-accent'}`}
    >
      {link.label}
      <div
        className={`absolute bottom-0 left-0 h-[1.5px] bg-accent transition-all duration-500 ease-out ${activeSection === link.href ? 'w-full' : 'w-0 group-hover:w-full'
          }`}
      />
    </a>
  );

  return (
    <motion.nav
      initial={{ y: "-100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: PRO_EASE }}
      ref={navRef}
      className="fixed top-0 z-50 w-full bg-background border-b border-white/5 py-4"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#inicio" onClick={(e) => scrollTo(e, '#inicio')} className="flex flex-col group">
          <span className="text-sm font-heading tracking-[0.2em] uppercase text-foreground group-hover:text-accent transition-colors">
            {business?.name}
          </span>
          <span className="text-[7px] uppercase tracking-[0.4em] text-accent/50 lg:hidden">
            {business?.tagline}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {nav?.links?.map((l) => <NavLink key={l.href} link={l} />)}
          <button
            onClick={(e) => scrollTo(e, '#contacto')}
            className="ml-4 px-6 py-2 text-[9px] uppercase tracking-[0.3em] border border-accent/30 text-accent hover:bg-accent hover:text-black transition-all"
          >
            {nav?.cta}
          </button>
        </div>

        <button className="lg:hidden text-accent p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: MENU_CLOSE_DURATION / 1000, ease: PRO_EASE }}
            className="absolute top-full left-0 w-full bg-background border-b border-white/5 lg:hidden px-8 pb-10 flex flex-col shadow-2xl overflow-hidden"
          >
            {nav?.links?.map((l) => <NavLink key={l.href} link={l} mobile />)}
            <button
              onClick={(e) => scrollTo(e, '#contacto')}
              className="mt-8 w-full py-5 text-[10px] uppercase tracking-[0.3em] border border-accent/30 text-accent font-bold hover:bg-accent hover:text-black transition-all duration-500"
            >
              {nav?.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};