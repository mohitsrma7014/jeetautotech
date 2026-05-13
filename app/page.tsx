import Navbar from '@/components/navbar';
import ModernHero from '@/components/modern-hero';
import OverviewSection from '@/components/overview-section';
import ModernExpertise from '@/components/modern-expertise';
import InfrastructureSection from '@/components/infrastructure-section';
import QualitySection from '@/components/quality-section';
import WhyChooseSection from '@/components/why-choose-section';
import ModernProductCarousel from '@/components/modern-product-carousel';
import ManagementSection from '@/components/management-section';
import ContactCTASection from '@/components/contact-cta-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <ModernHero />
      <OverviewSection />
      <ModernExpertise />
      <QualitySection />
      <WhyChooseSection />
      <ModernProductCarousel />
      <ManagementSection />
      <ContactCTASection />
      <Footer />
    </main>
  );
}
