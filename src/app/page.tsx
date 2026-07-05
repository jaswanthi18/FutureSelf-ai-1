import HeroSection from '@/components/home/HeroSection';
import HowItWorks from '@/components/home/HowItWorks';
import MultiAgentSection from '@/components/home/MultiAgentSection';
import FeaturesGrid from '@/components/home/FeaturesGrid';
import UseCases from '@/components/home/UseCases';
import TechStack from '@/components/home/TechStack';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <MultiAgentSection />
      <FeaturesGrid />
      <UseCases />
      <TechStack />
      <CTASection />
    </>
  );
}
