import { ProfessionalHero } from '@/components/sections/ProfessionalHero';
import { TrajectoryStrip } from '@/components/sections/TrajectoryStrip';
import { ExpertiseGrid } from '@/components/sections/ExpertiseGrid';
import { ProjectShowcase } from '@/components/sections/ProjectShowcase';


export const Home = () => {
  return (
    <div className="flex w-full flex-col">
      <ProfessionalHero />
      <TrajectoryStrip />
      <ExpertiseGrid />
      <ProjectShowcase/>
    </div>
  );
};