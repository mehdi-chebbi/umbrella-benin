import HeroSection from '../components/sections/HeroSection';
import AboutPlatformSection from '../components/sections/AboutPlatformSection';
import HomeContent from '../components/sections/HomeContent';
import MissionSection from '../components/sections/MissionSection';
import ObjectifsSection from '../components/sections/ObjectifsSection';
import PartenairesSection from '../components/sections/PartenairesSection';

export default function Accueil() {
  return (
    <>
      <HeroSection />
      <AboutPlatformSection />
      <HomeContent />
      <MissionSection />
      <ObjectifsSection />
      <PartenairesSection />
    </>
  );
}