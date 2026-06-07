import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';

/**
 * Home Page - Dubey & Dubey Co. Consultancy Website
 * Corporate Minimalism Design with Professional Animations
 * 
 * Design Philosophy:
 * - Deep Blue (#0A2540) primary color for trust and authority
 * - Clean white backgrounds with strategic accent green (#338333)
 * - Smooth fade-in-up animations on scroll
 * - Asymmetric layouts with ample whitespace
 * - Professional, minimal aesthetic inspired by Big 4 consulting firms
 */

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
