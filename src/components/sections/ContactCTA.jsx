import { motion } from 'framer-motion';
import { useAppData } from '@/hooks/useAppData';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const PRO_EASE = [0.22, 1, 0.36, 1];

export const ContactCTA = ({id}) => {
  const { contact, business, texts } = useAppData();

  if (!contact) return null;

  const whatsappUrl = `https://wa.me/${business?.whatsapp_number}?text=${encodeURIComponent(business?.whatsapp_message ?? '')}`;

  const items = [
    { icon: Mail, label: texts.contact.email_label, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: texts.contact.phone_label, value: contact.phone, href: `tel:${contact.phone}` },
    { icon: MapPin, label: texts.contact.address_label, value: contact.address, href: null },
    { icon: MessageCircle, label: 'WhatsApp', value: texts.contact.whatsapp_value, href: whatsappUrl },
  ];

  return (
    <section id={id} className="py-16 lg:py-24 px-4 md:px-6 lg:px-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
        
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: PRO_EASE }}
          className="flex-1 w-full text-center lg:text-left"
        >
          <h2 className="text-accent uppercase tracking-[0.3em] text-xs font-medium mb-4">{texts.contact.eyebrow}</h2>
          <p className="text-2xl md:text-3xl lg:text-5xl font-heading text-foreground mb-6 leading-tight">
            {contact.title}
          </p>
          <p className="text-foreground/55 font-body text-base max-w-md mb-10 mx-auto lg:mx-0 leading-relaxed">
            {contact.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center lg:items-start lg:justify-start">
            <Button variant="proSolid">{texts.contact.primary_button}</Button>
            <Button variant="proOutline">{texts.contact.secondary_button}</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: PRO_EASE, delay: 0.2 }}
          className="flex-1 w-full border border-white/5 bg-card/30 p-6 md:p-8 lg:p-12"
        >
          <div className="space-y-6 md:space-y-7">
            {items.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="group flex items-center gap-4 md:gap-6">
                <div className="p-3 md:p-4 bg-primary text-primary-foreground shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest text-accent mb-1">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="text-sm md:text-base font-body text-foreground hover:text-accent transition-colors duration-300"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm md:text-base font-body text-foreground">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};