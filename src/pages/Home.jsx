import { ProfessionalHero } from '@/components/sections/ProfessionalHero';
import { TrajectoryStrip } from '@/components/sections/TrajectoryStrip';
import { ExpertiseGrid } from '@/components/sections/ExpertiseGrid';
import { ProjectShowcase } from '@/components/sections/ProjectShowcase';
import { TestimonialSlider } from '@/components/sections/TestimonialSlider';
import { ContactCTA } from '@/components/sections/ContactCTA';

export const Home = () => {
  return (
    <div className="flex w-full flex-col">
      <ProfessionalHero id="inicio" />
      <TrajectoryStrip id="trayectoria" />
      <ExpertiseGrid id="especialidades" />
      <ProjectShowcase id="obras" />
      <TestimonialSlider id="testimonios" />
      <ContactCTA id="contacto" />
    </div>
  );
};