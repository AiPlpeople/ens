import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import MobileActionBar from '@/components/feature/MobileActionBar';
import useReveal from '@/hooks/useReveal';
import useScrollToSection from '@/hooks/useScrollToSection';
import usePageTitle from '@/hooks/usePageTitle';
import Hero from './components/Hero';
import Intro from './components/Intro';
import BusinessAreas from './components/BusinessAreas';
import TechShowcase from './components/TechShowcase';
import Strength from './components/Strength';
import CtaBlock from './components/CtaBlock';

export default function Home() {
  useReveal();
  useScrollToSection();
  usePageTitle('이엔에스일렉트릭 | 전기를 안전하고 정확하게 전달하는 전력설비 제조기업');

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <BusinessAreas />
        <TechShowcase />
        <Strength />
        <CtaBlock />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}