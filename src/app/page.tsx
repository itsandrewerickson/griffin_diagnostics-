import Hero from '@/components/sections/Hero';
import ServicesOverview from '@/components/sections/ServicesOverview';
import Credentials from '@/components/sections/Credentials';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Credentials />
      <Testimonials />
      <CTA />
    </>
  );
}
