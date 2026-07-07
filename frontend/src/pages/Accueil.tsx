import HeroSection from '../components/sections/HeroSection';
import AboutPlatformSection from '../components/sections/AboutPlatformSection';
import HomeContent from '../components/sections/HomeContent';

export default function Accueil() {
  return (
    <>
      <HeroSection />
      <AboutPlatformSection />
      <HomeContent />
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="/images/home/Picture_4.png"
            alt="UMBRELLA Project Overview"
            className="w-full max-h-72 sm:max-h-80 object-contain rounded-xl"
          />
        </div>
      </section>
    </>
  );
}